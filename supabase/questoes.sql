-- Banco de questões de concurso (raphaelbarreto.com.br/questoes/)
-- 1) Supabase > SQL Editor > New query: cole tudo e clique em Run. Pode rodar de novo sem perder dados.
-- 2) Depois rode o arquivo de carga (carga-questoes.sql), que NÃO fica neste repositório, porque ele é público.
-- Se um dia rodar o social.sql de novo, rode este logo depois: ele devolve as permissões das funções.
--
-- Regras: ninguém lê as tabelas direto. O site recebe o índice (só etiquetas), abre uma questão por vez
-- (sem gabarito) e só recebe o gabarito e a explicação depois de responder. Há limite por conta ou por endereço de internet.
-- Com login (Google), cada resposta fica no histórico da pessoa. Quem diz se acertou é o banco, não o navegador.

create table if not exists public.questoes (
  id          text primary key,
  publicada   boolean not null default true,
  origem      text not null check (origem in ('prova','inedita')),
  trilhas     text[] not null check (cardinality(trilhas) > 0 and trilhas <@ array['ti','info','geral']),
  banca       text not null,
  orgao       text not null default '',                 -- só o órgão, sem o ano: junta as provas de anos e bancas diferentes
  concurso    text not null,
  ano         int  not null check (ano between 1990 and 2100),
  cargos      text[] not null default '{}',             -- a mesma questão pode ter caído para vários cargos
  nivel       text check (nivel in ('medio','superior')),
  numero      int,
  caderno     text not null default '',
  pagina      text not null default '',
  disciplina  text not null,
  assunto     text not null,                            -- o principal
  outros_assuntos text[] not null default '{}',         -- os demais que a questão cobra
  situacao    text not null default 'valida' check (situacao in ('valida','desatualizada','anulada')),
  formato     text not null default 'ae' check (formato in ('ae','ce')),
  antes       jsonb not null default '[]',
  pergunta    text not null,
  ops         jsonb not null,
  certa       int,                                      -- vazia só em questão anulada
  expl        text not null,
  atualizada  timestamptz not null default now(),
  check (jsonb_array_length(ops) = case formato when 'ce' then 2 else 5 end and certa >= 0 and certa < jsonb_array_length(ops)),
  check (origem = 'inedita' or numero is not null)
);

-- Banco criado antes de 31/12/2026: acrescenta as colunas novas e aproveita o que já existe.
alter table public.questoes add column if not exists orgao text not null default '', add column if not exists cargos text[] not null default '{}',
  add column if not exists nivel text check (nivel in ('medio','superior')), add column if not exists outros_assuntos text[] not null default '{}',
  add column if not exists situacao text not null default 'valida' check (situacao in ('valida','desatualizada','anulada'));
alter table public.questoes drop constraint if exists questoes_trilhas_check;
alter table public.questoes add constraint questoes_trilhas_check check (cardinality(trilhas) > 0 and trilhas <@ array['ti','info','geral']);
alter table public.questoes alter column certa drop not null;
alter table public.questoes drop constraint if exists questoes_gabarito;
alter table public.questoes add constraint questoes_gabarito check (situacao = 'anulada' or certa is not null);
do $$ begin
  if exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'questoes' and column_name = 'cargo') then
    execute 'update public.questoes set cargos = array[cargo] where cargos = ''{}'' and cargo <> ''''';
  end if;
end $$;

-- Contador por endereço e por hora. Guarda só um código embaralhado, nunca o endereço, e apaga depois de 2 dias.
create table if not exists public.questoes_acessos (
  quem text not null, hora timestamptz not null, n int not null default 1, primary key (quem, hora)
);
create table if not exists public.questoes_config (
  unico boolean primary key default true check (unico), sal text not null default gen_random_uuid()::text,
  por_hora int not null default 600, por_dia int not null default 2000
);
insert into public.questoes_config default values on conflict do nothing;

-- Histórico de quem entrou com a conta. Nome e e-mail ficam só em auth.users, do próprio Supabase.
-- Excluir a conta apaga o histórico junto.
create table if not exists public.respostas (
  id bigint generated always as identity primary key,
  usuario uuid not null references auth.users(id) on delete cascade,
  questao text not null references public.questoes(id) on delete cascade,
  escolha smallint not null, acertou boolean not null, em timestamptz not null default now()
);
create index if not exists respostas_usuario on public.respostas (usuario, questao, em desc);
create index if not exists respostas_questao on public.respostas (questao);
alter table public.respostas         enable row level security;
revoke all on public.respostas from public, anon, authenticated;

-- Revisão automática do Método do Zero: errou, volta em 1 dia; acertou na data, volta em 7 e depois em 30 dias.
create table if not exists public.revisoes (
  usuario uuid not null references auth.users(id) on delete cascade,
  questao text not null references public.questoes(id) on delete cascade,
  etapa smallint not null check (etapa between 1 and 3), prox date not null, primary key (usuario, questao)
);
create index if not exists revisoes_questao on public.revisoes (questao);
-- Questão do dia: sorteada na primeira visita do dia; não repete enquanto houver outra que ainda não saiu.
create table if not exists public.questoes_dia (dia date primary key, questao text not null references public.questoes(id) on delete cascade);
create index if not exists questoes_dia_questao on public.questoes_dia (questao);
alter table public.revisoes          enable row level security;
alter table public.questoes_dia      enable row level security;
revoke all on public.revisoes, public.questoes_dia from public, anon, authenticated;

alter table public.questoes          enable row level security;
alter table public.questoes_acessos  enable row level security;
alter table public.questoes_config   enable row level security;
revoke all on public.questoes, public.questoes_acessos, public.questoes_config from public, anon, authenticated;

create or replace function public._questoes_limite() returns void
language plpgsql security definer set search_path = '' as $$
declare h json := nullif(current_setting('request.headers', true), '')::json; c record; v_quem text; v_hora int; v_dia int;
begin
  select * into c from public.questoes_config;
  v_quem := md5(c.sal || coalesce(auth.uid()::text, h->>'cf-connecting-ip', split_part(h->>'x-forwarded-for', ',', 1), 'sem'));
  insert into public.questoes_acessos as a (quem, hora) values (v_quem, date_trunc('hour', now()))
    on conflict (quem, hora) do update set n = a.n + 1 returning n into v_hora;
  select sum(n) into v_dia from public.questoes_acessos where quem = v_quem and hora > now() - interval '24 hours';
  if v_hora > c.por_hora or v_dia > c.por_dia then raise exception 'limite de questoes'; end if;
  if random() < 0.01 then delete from public.questoes_acessos where hora < now() - interval '2 days'; end if;
end $$;

-- Só etiquetas, para montar os filtros. Sem enunciado, alternativas ou gabarito.
create or replace function public.questoes_indice() returns json
language sql stable security definer set search_path = '' as $$
  select coalesce(json_agg(json_build_object('id', id, 'origem', origem, 'trilhas', trilhas, 'banca', banca, 'orgao', orgao, 'concurso', concurso, 'ano', ano,
    'cargo', array_to_string(cargos, '; '), 'cargos', cargos, 'nivel', nivel, 'disciplina', disciplina, 'assunto', assunto, 'assuntos', assunto || outros_assuntos,
    'situacao', situacao, 'formato', formato) order by origem desc, ano desc, concurso, numero nulls last, id), '[]'::json)
  from public.questoes where publicada
$$;

create or replace function public.questao_abrir(p_id text) returns json
language plpgsql security definer set search_path = '' as $$
declare r json;
begin
  perform public._questoes_limite();
  select json_build_object('antes', antes, 'pergunta', pergunta, 'ops', ops, 'numero', numero, 'caderno', caderno, 'pagina', pagina)
    into r from public.questoes where id = p_id and publicada;
  if r is null then raise exception 'questao nao encontrada'; end if;
  return r;
end $$;

create or replace function public.questao_do_dia() returns json
language plpgsql security definer set search_path = '' as $$
declare h date := (now() at time zone 'America/Sao_Paulo')::date; v text;
begin
  select d.questao into v from public.questoes_dia d join public.questoes q on q.id = d.questao and q.publicada and q.situacao = 'valida' where d.dia = h;
  if v is null then
    select q.id into v from public.questoes q left join (select questao, max(dia) as saiu from public.questoes_dia group by 1) d on d.questao = q.id
      where q.publicada and q.situacao = 'valida' order by d.saiu nulls first, not (q.trilhas && array['ti','info']), (length(q.antes::text) + length(q.pergunta) + length(q.ops::text) > 900), md5(q.id || h::text) limit 1;
    if v is null then return null; end if;
    insert into public.questoes_dia as x (dia, questao) values (h, v)
      on conflict (dia) do update set questao = case when exists (select 1 from public.questoes q where q.id = x.questao and q.publicada and q.situacao = 'valida') then x.questao else excluded.questao end
      returning questao into v;
  end if;
  return json_build_object('id', v, 'dia', h);
end $$;

create or replace function public.questao_responder(p_id text, p_escolha int) returns json
language plpgsql security definer set search_path = '' as $$
declare r json; v_sit text; h date := (now() at time zone 'America/Sao_Paulo')::date;
begin
  perform public._questoes_limite();
  select json_build_object('certa', certa, 'expl', expl), situacao into r, v_sit
    from public.questoes where id = p_id and publicada and p_escolha >= 0 and p_escolha < jsonb_array_length(ops);
  if r is null then raise exception 'resposta invalida'; end if;
  -- Anulada não tem gabarito: não entra no histórico. Desatualizada entra, mas não volta para revisão.
  if auth.uid() is not null and v_sit <> 'anulada' then
    insert into public.respostas (usuario, questao, escolha, acertou) values (auth.uid(), p_id, p_escolha, p_escolha = (r->>'certa')::int);
    if v_sit <> 'valida' then
      delete from public.revisoes where usuario = auth.uid() and questao = p_id;
    elsif p_escolha <> (r->>'certa')::int then
      insert into public.revisoes (usuario, questao, etapa, prox) values (auth.uid(), p_id, 1, h + 1)
        on conflict (usuario, questao) do update set etapa = 1, prox = excluded.prox;
    else
      delete from public.revisoes where usuario = auth.uid() and questao = p_id and etapa = 3 and prox <= h;
      update public.revisoes set etapa = etapa + 1, prox = h + case etapa when 1 then 7 else 30 end
        where usuario = auth.uid() and questao = p_id and prox <= h;
    end if;
  end if;
  return r;
end $$;

-- Histórico de quem está logado: última resposta de cada questão e movimento dos últimos 30 dias.
create or replace function public.meu_historico() returns json
language plpgsql stable security definer set search_path = '' as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'entre na conta'; end if;
  return json_build_object(
    'questoes', (select coalesce(json_agg(json_build_object('id', x.questao, 'ok', x.acertou, 'em', x.em, 'vezes', x.vezes)), '[]'::json) from (
      select distinct on (questao) questao, acertou, em, count(*) over (partition by questao) as vezes
      from public.respostas where usuario = u and questao not in (select q.id from public.questoes q where q.situacao = 'anulada')
      order by questao, em desc, id desc) x),
    'revisoes', (select coalesce(json_agg(json_build_object('id', v.questao, 'etapa', v.etapa, 'prox', v.prox)), '[]'::json) from public.revisoes v
      join public.questoes q on q.id = v.questao and q.publicada and q.situacao = 'valida' where v.usuario = u),
    'dias', (select coalesce(json_agg(json_build_object('dia', d.dia, 'n', d.n, 'ok', d.ok) order by d.dia), '[]'::json) from (
      select (em at time zone 'America/Sao_Paulo')::date as dia, count(*) as n, count(*) filter (where acertou) as ok
      from public.respostas where usuario = u and em > now() - interval '30 days' group by 1) d));
end $$;

create or replace function public.apagar_meu_historico() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'entre na conta'; end if;
  delete from public.revisoes where usuario = auth.uid();
  delete from public.respostas where usuario = auth.uid();
  delete from public.paineis where usuario = auth.uid();
end $$;

-- Painel e cronograma do aluno: uma cópia por conta, no mesmo formato que o navegador guarda (rb_edital)
create table if not exists public.paineis (
  usuario    uuid primary key references auth.users(id) on delete cascade,
  dados      jsonb not null check (jsonb_typeof(dados) = 'object' and octet_length(dados::text) <= 400000),
  atualizado timestamptz not null default now()
);
alter table public.paineis enable row level security;
revoke all on public.paineis from public, anon, authenticated;
create or replace function public.painel_abrir() returns jsonb
language sql stable security definer set search_path = '' as $$ select dados from public.paineis where usuario = auth.uid() $$;
create or replace function public.painel_salvar(p_dados jsonb) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'entre na conta'; end if;
  insert into public.paineis as p (usuario, dados) values (auth.uid(), p_dados) on conflict (usuario) do update set dados = excluded.dados, atualizado = now();
end $$;
revoke execute on function public.painel_abrir(), public.painel_salvar(jsonb) from public, anon, authenticated;
grant execute on function public.painel_abrir(), public.painel_salvar(jsonb) to authenticated;

create or replace function public.excluir_minha_conta() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'entre na conta'; end if;
  delete from auth.users where id = auth.uid();
end $$;

-- Só para você, no SQL Editor: select * from alunos_resumo;
create or replace view public.alunos_resumo as
  select u.email, u.raw_user_meta_data->>'full_name' as nome, u.created_at as entrou_em, count(r.id) as respostas,
    round(100.0 * count(*) filter (where r.acertou) / nullif(count(r.id), 0)) as acertos_pct, max(r.em) as ultima_resposta
  from auth.users u left join public.respostas r on r.usuario = u.id group by u.id order by max(r.em) desc nulls last;
revoke all on public.alunos_resumo from public, anon, authenticated;

revoke execute on function public.questao_do_dia(), public._questoes_limite(), public.questoes_indice(), public.questao_abrir(text), public.questao_responder(text, int),
  public.meu_historico(), public.apagar_meu_historico(), public.excluir_minha_conta() from public, anon, authenticated;
grant execute on function public.questao_do_dia(), public.questoes_indice(), public.questao_abrir(text), public.questao_responder(text, int) to anon, authenticated;
grant execute on function public.meu_historico(), public.apagar_meu_historico(), public.excluir_minha_conta() to authenticated;

-- =====================================================================
-- AVISOS DE CONCURSOS: @ do Instagram, WhatsApp e e-mail, todos opcionais e só com aceite.
-- Lista para enviar avisos:  select * from lista_radar;
-- Conferir quem segue: script conferir_seguidores.py (pasta privada).
-- =====================================================================
create table if not exists public.contatos_concursos (
  codigo        uuid primary key,                 -- sorteado no navegador da pessoa; é com ele que ela apaga os dados
  usuario       uuid references auth.users(id) on delete cascade,
  instagram     text, whatsapp text, email text,
  email_google  boolean not null default false,   -- true: é o e-mail da conta Google com que a pessoa entrou
  ig_situacao   text not null default 'informado' check (ig_situacao in ('informado','segue','nao_encontrado')),
  ig_conferido  timestamptz,
  aceite        timestamptz not null default now(), aceite_texto text not null,   -- prova do consentimento (LGPD, art. 8º)
  descadastrado boolean not null default false,
  criado        timestamptz not null default now(), atualizado timestamptz not null default now(),
  check (coalesce(instagram, whatsapp, email) is not null)
);
create index if not exists contatos_ig on public.contatos_concursos (instagram);
create index if not exists contatos_usuario on public.contatos_concursos (usuario);
alter table public.contatos_concursos enable row level security;
revoke all on public.contatos_concursos from public, anon, authenticated;

create or replace function public.salvar_contato(p_codigo uuid, p_instagram text, p_whatsapp text, p_email text, p_aceite boolean, p_texto text) returns void
language plpgsql security definer set search_path = '' as $$
declare i text; w text; e text; v_google boolean;
begin
  perform public._questoes_limite();
  if p_codigo is null then raise exception 'codigo invalido'; end if;
  if p_aceite is not true or char_length(btrim(coalesce(p_texto, ''))) < 20 then raise exception 'falta aceite'; end if;
  i := nullif(lower(btrim(regexp_replace(coalesce(p_instagram, ''), '^\s*(https?://)?(www\.)?instagram\.com/|^\s*@|[/?].*$', '', 'gi'))), '');
  w := nullif(regexp_replace(coalesce(p_whatsapp, ''), '\D', '', 'g'), '');
  if char_length(w) = 13 and left(w, 2) = '55' then w := substr(w, 3); end if;
  e := nullif(lower(btrim(coalesce(p_email, ''))), '');
  if i is not null and (i !~ '^[a-z0-9_]([a-z0-9._]{0,28}[a-z0-9_])?$' or i like '%..%' or i = 'raphaelbarretopro') then raise exception 'instagram invalido'; end if;
  if w is not null and w !~ '^(1[1-9]|2[12478]|3[1-578]|4[1-9]|5[1345]|6[1-9]|7[134579]|8[1-9]|9[1-9])9[0-9]{8}$' then raise exception 'whatsapp invalido'; end if;
  if e is not null and (e !~ '^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$' or char_length(e) > 120) then raise exception 'email invalido'; end if;
  if coalesce(i, w, e) is null then raise exception 'informe um contato'; end if;
  v_google := e is not null and exists (select 1 from auth.users u where u.id = auth.uid() and lower(u.email) = e);
  insert into public.contatos_concursos as c (codigo, usuario, instagram, whatsapp, email, email_google, aceite_texto)
  values (p_codigo, auth.uid(), i, w, e, v_google, left(p_texto, 400))
  on conflict (codigo) do update set usuario = coalesce(excluded.usuario, c.usuario), whatsapp = excluded.whatsapp, email = excluded.email, email_google = excluded.email_google,
    ig_situacao = case when excluded.instagram is distinct from c.instagram then 'informado' else c.ig_situacao end,
    instagram = excluded.instagram, aceite = now(), aceite_texto = excluded.aceite_texto, descadastrado = false, atualizado = now();
end $$;

-- O site só recebe a situação do convite, nunca os contatos.
create or replace function public.convite_situacao(p_codigo uuid) returns text
language sql stable security definer set search_path = '' as $$ select ig_situacao from public.contatos_concursos where codigo = p_codigo $$;

create or replace function public.apagar_contato(p_codigo uuid) returns void
language sql security definer set search_path = '' as $$ delete from public.contatos_concursos where codigo = p_codigo $$;

-- Só no SQL Editor. Recebe a sua lista de seguidores, marca quem está nela e não guarda a lista.
create or replace function public.conferir_seguidores(p_lista text[]) returns table (situacao text, pessoas bigint)
language plpgsql set search_path = '' as $$
begin
  if coalesce(cardinality(p_lista), 0) = 0 then raise exception 'lista vazia'; end if;
  update public.contatos_concursos c set ig_conferido = now(),
    ig_situacao = case when exists (select 1 from unnest(p_lista) x where lower(x) = c.instagram) then 'segue' else 'nao_encontrado' end
  where c.instagram is not null;
  return query select c.ig_situacao, count(*) from public.contatos_concursos c where c.instagram is not null group by 1;
end $$;

-- Junta quem veio pelo formulário da página inicial e pelas questões, sem repetir contato.
create or replace view public.lista_radar as
  select canal, contato, max(aceite) as aceite, bool_or(verificado) as email_do_google from (
    select 'email' as canal, email as contato, aceite, email_google as verificado from public.contatos_concursos where email is not null and not descadastrado
    union all select 'whatsapp', whatsapp, aceite, false from public.contatos_concursos where whatsapp is not null and not descadastrado
    union all select tipo, case when tipo = 'whatsapp' and char_length(chave) = 13 and left(chave, 2) = '55' then substr(chave, 3) else chave end, aceite, false
      from public.inscritos where not descadastrado and exists (select 1 from unnest(interesses) x where x like 'OUTRA: CONCURSO%')
  ) t group by canal, contato order by canal, contato;
revoke all on public.lista_radar from public, anon, authenticated;

revoke execute on function public.salvar_contato(uuid, text, text, text, boolean, text), public.convite_situacao(uuid), public.apagar_contato(uuid), public.conferir_seguidores(text[]) from public, anon, authenticated;
grant execute on function public.salvar_contato(uuid, text, text, text, boolean, text), public.convite_situacao(uuid), public.apagar_contato(uuid) to anon, authenticated;
