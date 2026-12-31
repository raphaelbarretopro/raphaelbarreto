# raphaelbarreto.com.br: simulados + guia de certificações Microsoft

Site estático (HTML + CSS + JS). A pasta `site/` é o que vai para o ar.

## Estrutura
| Página | Endereço | O que é |
|---|---|---|
| Início (link da bio) | `/` | Concursos de TI: Radar, trilhas, Método do Zero e cadastro. Textos em `ferramentas/concursos.py` |
| Editais analisados | `/concursos/`, `/concursos/banco-central/` e uma página por cargo | Análise do edital, conteúdo oficial em checklist e painel de estudos. Textos em `ferramentas/editais_concursos.py`; conteúdo oficial em `ferramentas/editais/*.json`; painel em `site/assets/edital.js` (guarda no navegador, chave `rb_edital`). As questões entram sozinhas pelo catálogo `ferramentas/temas.py`: banca do concurso + assunto cobrado pelo tópico. “Ler na fonte” sai de `ferramentas/referencias.py` e “Infográfico”, de `ferramentas/resumos.py` |
| Datas e Google Agenda | Página do concurso e de cada cargo | Lista `datas` do concurso em `ferramentas/editais_concursos.py` (hora de Brasília). Saiu retificação? Mude a data ali, atualize `conferido` e rode `gerar.py`: texto e botão mudam juntos |
| Infográficos | `/resumos/` e uma página por assunto | Textos em `ferramentas/infograficos/*.txt` (formato explicado em `ferramentas/resumos.py`; os 12 primeiros estão no próprio `resumos.py`), desenhos em `ferramentas/diagramas.py`, estilo em `site/assets/resumo.css`. Depois de mudar um texto, rode `python3 ferramentas/gerar.py` e `python3 ferramentas/gera_imagens_resumos.py nome-do-infografico`. Tópico de edital sem infográfico para a geração e mostra o que falta |
| Certificações Microsoft | `/certificacoes/` | A página inicial antiga, inteira (cupons, simulados, quiz, depoimentos, alerta), com o guia das 49 certificações dentro dela. Texto fixo em `ferramentas/certificacoes_base.html` |
| Página de cada certificação | `/certificacoes/az-104/` etc. | O que é, resumo do exame, para quem é, o que cai na prova (pesos oficiais), como se preparar, rota, links oficiais e caixa do simulado/cupom |

Atalhos curtos para stories: `/az-104`, `/sc-200`, `/pl-300`… (todas as 50) levam à página da certificação.
`/clf-c02`, `/aif-c01`, `/saa-c03`, `/cupons`, `/quiz` levam a `/certificacoes/`. `/microsoft` leva ao guia.
Todos mantêm os `utm_` para a medição. O guia também aceita filtro pela URL: `/certificacoes/?trilha=seguranca` ou `?nivel=Expert`.

## Antes de publicar
1. Abra `site/assets/dados.js` e:
   - coloque `modoDemo: false`;
   - preencha `codigo`, `validade` (AAAA-MM-DD) e `preco` dos cupons de cada simulado;
   - preencha `instagram`, `linkedin` e, se quiser, `foto` (ex.: `assets/raphael.jpg`, quadrada).
2. O formulário "Quero receber os cupons" grava no Supabase (tabela `inscritos`), usando a mesma
   configuração de `SOCIAL` em `dados.js`. Veja "Alerta de cupons" abaixo. A planilha do
   `apps-script/Codigo.gs` (`formEndpoint`) só é usada se o Supabase não estiver configurado.
3. (Opcional) Preencha `ga4` e/ou `metaPixel` para medir cliques e cadastros.

## Ajustes rápidos em `site/assets/dados.js`
- `foto`: sua foto (hoje `/assets/raphael.webp`; o original está em `originais/`).
- `mostrarAWS`: `false` esconde tudo da AWS (seção, quiz, depoimentos). `true` mostra de novo.
- `DEPOIMENTOS` e `NUMEROS_UDEMY`: textos e números reais que passam na faixa de avaliações.
- Os selos oficiais ficam em `site/assets/selos/` (baixados do Microsoft Learn) e são ligados a cada
  certificação automaticamente pelo `ferramentas/gerar.py`.

## Dia a dia
- **Radar de concursos:** edite a lista `RADAR` e a data `RADAR_ATUALIZADO` em `ferramentas/concursos.py` e rode
  `python ferramentas/gerar.py`. A página muda sozinha para "Aberta" ou "Encerrada" conforme as datas.
  No Supabase, os interessados aparecem em `inscritos` com interesses que começam por `OUTRA: CONCURSO`.
- **Trocar cupom:** edite só `dados.js` (código + validade). Home, guia, páginas de certificação e quiz
  usam o mesmo cupom automaticamente.
- **Oferta da semana:** mude `ofertaDaSemana` para o id do simulado (ex.: `"az-900"`).
- **Lançou um simulado novo:** em `dados.js`, troque `status: "em-breve"` por `"disponivel"` (ou crie um
  item novo com `id` igual ao código em minúsculas, ex.: `"az-104"`), preencha `cupom` e `cursos`.
  A página `/certificacoes/az-104/` passa a mostrar o simulado sozinha e o selo aparece no catálogo.
  Antes de lançar, veja no Supabase quem pediu aquele código ("Alerta de cupons" abaixo) e avise.

## Novo simulado grátis (20 questões do banco)
1. Salve o bloco em `materiais/banco-questoes/` (ex.: `az104-bloco01.js`), no mesmo formato do bloco da AI-103:
   `export const questoes = [ ... ]`, com `tipo`, `texto`, as opções e respostas, `explicacao`, `link`,
   `dominio` e `simulado` (ex.: `"az-104-2026-bloco01"`, de onde sai o código da prova).
   Essa pasta não vai para o GitHub: guarde uma cópia do bloco no seu computador.
2. No campo `dominio`, use um dos domínios oficiais da prova (estão no Roteiro dos simulados grátis e
   em `ferramentas/conteudo_pt.py`). Pode copiar com o peso entre parênteses.
3. Confira o bloco sem gravar nada:
   ```
   python ferramentas/importa_bloco.py materiais/banco-questoes/az104-bloco01.js --conferir
   ```
   Ele aponta erros (resposta fora das opções, domínio que não é da prova, peça que não existe) e mostra
   quantas questões há por domínio, comparando com o peso de cada um na prova.
4. Importe. O mesmo comando, sem `--conferir`, grava `ferramentas/simulados_banco/<codigo>.py` e roda o
   `gerar.py`, que cria `/simulado-<codigo>/`, o botão no guia, o link na página Sobre e a entrada no sitemap.
5. Teste no computador (veja "Testar no computador") e publique com commit e push.

Para usar só parte de um bloco maior, acrescente `--questoes 1-9,31,34` (números das questões no bloco).

Tipos aceitos: `unica`, `multipla`, `simnao`, `combobox`, `comboboxs` e `dragdrop`. Estudo de caso,
listas com "• " e trechos de código no `texto` viram contexto e quadro de código na página.
Se um bloco antigo usar outros nomes de domínio, crie `<arquivo>.areas.json` ao lado dele com o número da
questão e o domínio oficial (`{"1": "...", "2": "..."}`), como em `ai103-bloco01.js.areas.json`.

## Atualizar as certificações (quando a Microsoft mudar algo)
Os textos ficam em `ferramentas/conteudo_pt.py` e os dados oficiais (pesos, duração, idioma) em
`ferramentas/base_learn.json`. Depois de editar, gere as páginas de novo:
```
python ferramentas/gerar.py
```
Isso recria `site/certificacoes/`, os atalhos, `site/assets/certificacoes.json` (usado pelo quiz) e o `sitemap.xml`.

## Publicar com o domínio (grátis)
**Cloudflare Pages** ou **Netlify**: arraste a pasta `site/` em "Deploy manual", depois em
"Custom domains" adicione `raphaelbarreto.com.br` e `www` e siga as instruções de DNS que aparecem
(no Registro.br, troque os servidores DNS ou crie os registros indicados).
Depois, cadastre `https://raphaelbarreto.com.br/sitemap.xml` no Google Search Console.

## Testar no computador
```
python -m http.server 5173 --directory site
```
e abra http://localhost:5173

## Vídeo da Linha 900 (Reels)
Arquivos em `video/`. O vídeo final fica em `video/saida/linha900.mp4` (1080×1920, 30 fps, com narração).

| Arquivo | Para que serve |
|---|---|
| `roteiro.json` | texto de cada fala, voz (`pt-BR-MacerioMultilingualNeural`) e velocidade |
| `narrar.py` | gera a narração no Azure e a linha do tempo de cada fala |
| `cenas.html` + `cenas.js` | as animações (abra `cenas.html#play` para ver com áudio) |
| `gravar.mjs` | grava os quadros no Edge e monta o MP4 com o FFmpeg |
| `voz.py` | lista vozes e gera áudios avulsos |

Para refazer depois de mudar o roteiro ou as cenas:
```
python video/narrar.py
python -m http.server 5180
node video/gravar.mjs
```
(o segundo comando fica rodando em outra janela enquanto o terceiro grava).
A chave do Azure fica em `.env.local` (fora do GitHub). Para trocar a chave: `video/gravar-chave.ps1`.

## Stories na foto do site
Ao tocar na sua foto (topo da página e seção "Sobre"), abre um story em tela cheia, como no Instagram,
mas sem ligação com ele. O anel colorido pulsa enquanto houver story não visto e fica cinza depois que o
visitante viu todos (fica guardado no navegador dele).

**Publicar um story novo:**
1. Coloque o arquivo em `site/stories/`: vídeo `.mp4` vertical (1080×1920) ou imagem `.jpg`/`.png`/`.webp`.
   Para vídeos grandes, reduza o tamanho antes:
   ```
   ffmpeg -i original.mp4 -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -c:a aac -b:a 112k -movflags +faststart site/stories/novo.mp4
   ```
2. Em `site/assets/dados.js`, na lista `window.STORIES`, adicione um item **no topo** (o mais novo primeiro):
   ```js
   { id: "dicas-sc900", tipo: "video", arquivo: "/stories/novo.mp4", capa: "/stories/novo-capa.jpg",
     data: "2026-12-01T19:00", botao: { texto: "Simulado SC-900", simulado: "sc-900" } },
   ```
   - `tipo: "imagem"` aceita `segundos: 6` (tempo na tela).
   - `ate: "2026-12-24"` faz o story sumir sozinho nessa data.
   - `botao` pode abrir um simulado com o cupom ativo (`simulado: "ai-901"`) ou um endereço (`link: "/certificacoes/az-900/"`).
3. Envie para o GitHub: o site é publicado sozinho.

Gestos no story: tocar à direita avança, à esquerda volta, segurar pausa, arrastar para baixo fecha.
No computador: setas, espaço (pausa) e Esc (fecha).

## Curtidas, comentários e compartilhamentos

Cada página de certificação tem uma barra no estilo do Instagram: ♡ curtir, 💬 comentar, 🔁 recomendar no LinkedIn, ↗ compartilhar e 🔖 salvar em "Minhas metas".

- **Compartilhar, recomendar e salvar** funcionam sem configuração. Os links levam `utm_source=<canal>` para você ver de onde veio cada visita no Analytics.
- **Curtidas e comentários** usam o Supabase (gratuito). Até configurar, esses dois botões ficam escondidos.

### Ativar o Supabase (uma vez)
1. Crie uma conta em https://supabase.com e um projeto novo (região São Paulo).
2. Abra **SQL Editor → New query**, cole o conteúdo de `supabase/social.sql` e clique em **Run**.
3. Em **Project Settings → API**, copie a **Project URL** e a chave **publishable** (ou **anon**). Não use a chave *secret* / *service_role*.
4. Cole as duas em `site/assets/dados.js`, em `window.SOCIAL`, e publique.

A chave publishable é pública de propósito: pelas regras do `social.sql`, ela só permite curtir, comentar e compartilhar.

### Moderar comentários
Os comentários chegam como pendentes. No Supabase, abra **Table Editor → comentarios**:
- marque **aprovado** para publicar;
- escreva na coluna **resposta** para responder (aparece com o selo "Instrutor");
- apague a linha para remover.

### Ver os números
No Supabase, abra **SQL Editor** e rode `select * from resumo;`. Aparece, por certificação: curtidas, **salvos em Minhas metas**, comentários aprovados e pendentes, e compartilhamentos (LinkedIn, WhatsApp e outros). A lista vem ordenada pelas mais salvas, um bom termômetro para escolher o próximo simulado. Esse resumo só você vê; o site não tem acesso a ele.

### Alerta de cupons (inscritos)
Quem preenche "Quero receber os cupons" vai para **Table Editor → inscritos**: nome, contato, tipo
(`email` ou `whatsapp`), provas de interesse, origem e data do aceite. O mesmo e-mail ou WhatsApp não
duplica: as provas novas são somadas ao cadastro. O site só consegue inscrever; ninguém lê a lista por ele.

    select * from inscritos_por_prova;                      -- quantos querem cada prova
    select nome, contato, tipo from inscritos
    where 'SC-900' = any(interesses) and not descadastrado; -- lista para avisar sobre a SC-900

Para exportar, use **Export → CSV** no resultado. Se alguém pedir para sair, marque `descadastrado = true`.

### Manter o projeto ativo
O plano gratuito pausa o projeto depois de 7 dias sem uso. A tarefa `.github/workflows/supabase-ativo.yml` consulta o banco duas vezes por semana para evitar isso.

### Imagens de prévia
Quando alguém compartilha uma página, aparece a imagem de `site/assets/og/<código>.jpg`. Para gerar de novo, depois de `python ferramentas/gerar.py`:

    node ferramentas/og.mjs          # todas
    node ferramentas/og.mjs az-104   # só uma

## Banco de questões de concurso (/questoes/)
- As questões ficam no Supabase, na tabela `questoes`. Este repositório é público: **nunca** coloque aqui enunciados, gabaritos ou a carga.
- Estrutura e regras de acesso: `supabase/questoes.sql`. Rode uma vez no SQL Editor. Se rodar o `social.sql` de novo, rode este depois.
- Conteúdo: pasta privada `banco-questoes-privado`. Rode `python gera_carga.py` e cole `carga-questoes.sql` no SQL Editor.
- Limite por endereço de internet: tabela `questoes_config` (`por_hora`, `por_dia`).
- Organização: disciplina > assunto principal, mais as etiquetas `outros_assuntos`, `banca`, `orgao`, `ano`, `cargos`, `nivel` (medio, superior) e `situacao` (valida, desatualizada, anulada). Só as válidas aparecem por padrão, entram no painel dos concursos e na questão do dia.
- Anulada: `certa` vazia e o motivo na explicação. Desatualizada: a explicação diz o que mudou.
- Os filtros ficam no endereço. Exemplo para a bio: `/questoes/?banca=FGV&trilha=info`.

### Login com Google
Ligado em 31/12/2026. Projeto `raphael-barreto-site` no Google Cloud (conta Gmail do Raphael), em produção, só com nome e e-mail.
- **Client ID** (público): em `googleClientId`, em `site/assets/dados.js`, e em Supabase > Authentication > Sign In / Providers > Google. O *Client secret* não é usado.
- Mudou o endereço do site? Inclua o novo em Google Auth Platform > Clientes > Origens JavaScript autorizadas.
- Ver alunos: no SQL Editor, `select * from alunos_resumo;`.
- O que fica na conta: respostas, revisões, painel e cronograma (tabela `paineis`, em `supabase/questoes.sql`).

### Janelas, próximo tópico e cronograma
| Arquivo | Para que serve |
|---|---|
| `site/assets/avisos.js` e `avisos.css` | Janelas de login e de Instagram com contatos. Login: depois da 1ª resposta, uma vez por dia. Instagram: na 5ª resposta e depois a cada 15 |
| `site/assets/cronograma.js` | Cálculo e tela do cronograma. A Missão de hoje (`edital.js`) segue o que ele marca para o dia |
| `site/assets/editais/*.json` | Tópicos na ordem do edital, gerados por `gerar.py`. É o que leva de um tópico ao próximo em `/questoes/` |
| `site/assets/contagem.js` | Contador de questões na página inicial e nos cartões da página do concurso |
| `site/assets/radar.js` | Contador do Radar: abertura, fim das inscrições, prova, gabarito, resultados e texto final. As datas ficam em `RADAR` > `etapas`, em `ferramentas/concursos.py`; etapa sem data usa `None` |
| `ferramentas/contagem.json` | Totais escritos na página, só números. `gera_carga.py` (pasta privada) atualiza; depois rode `gerar.py` e publique |
| `site/assets/home.js` | "Continue de onde parou" e dias até a prova na página inicial |

Concurso novo entra sozinho na página inicial (cartões, números e botões). Ele precisa de `orgao` e `bancas_antes`, e cada cargo, de `antes` (nome do cargo nas provas antigas), em `ferramentas/editais_concursos.py`.

### Convite do Instagram e avisos de concursos
- O convite aparece a cada 15 respostas (`CADA`, em `site/assets/questoes.js`) e ao concluir um bloco. Nunca bloqueia questões.
- Lista para enviar avisos: no SQL Editor, `select * from lista_radar;`. Se alguém pedir para sair, marque `descadastrado`.
- Conferir quem segue: `conferir_seguidores.py`, na pasta privada. Rode, por exemplo, uma vez por mês.

## Buscadores
- `sitemap.xml` é gerado sozinho. O Google o lê pelo Search Console.
- A cada publicação, o GitHub avisa o Bing pelo IndexNow. A chave fica em um arquivo `.txt` na raiz do site e é pública por natureza.
- `msvalidate.01`, na página inicial, comprova o site no Bing Webmaster Tools. Não apague.

## Segundo concurso em diante (ANPD)
- Cada concurso tem os próprios campos (inscrições, plano, cargos que combinam, textos de fonte). Nada mais fica preso ao Banco Central.
- `pronto=False` esconde o concurso do site. Prévia: copie a pasta e rode `RASCUNHO=1 python3 ferramentas/gerar.py` **na cópia**. A prévia não para nos tópicos sem infográfico.
- Prova de certo ou errado: `ce=True`. A nota estimada desconta erros, e a matéria sem questões conta zero. `corte` aceita `s`, o mínimo da soma.
- Edital que não divide os itens por disciplina: `itens=dict(g=50, e=70)`, `partes`, `onde` e `nota_pontos`. A divisão usada no cronograma é estimativa nossa e a página avisa.
- `artigo="o"` para banca masculina (o Cebraspe). `analise` no concurso vale antes da análise geral.
- `ferramentas/ligacoes.py`: ligação de tópicos sob medida por disciplina, sem mexer nas regras dos concursos já publicados.
- O `id` do cargo usa só letras minúsculas e não pode repetir entre concursos.
