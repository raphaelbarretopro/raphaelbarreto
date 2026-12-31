"""Página inicial (concursos de TI). Edite os textos e o RADAR aqui e rode: python ferramentas/gerar.py"""
from html import escape as e

RADAR_ATUALIZADO = "2026-12-30"

# abre/fecha: data e hora de Brasília. O slide mostra sozinho a contagem e o estado e passa para a etapa seguinte quando uma termina:
# abrir inscrições > encerrar inscrições > prova > cada item de etapas > texto final, com o convite para revisar as questões.
# etapas: (nome curto, frase depois de "Falta para", data). Data com hora conta até a hora; só com o dia, até a meia-noite, e no dia mostra "É hoje".
# Etapa sem data no edital: use None. O slide avisa que não há data e aponta a página oficial. Saiu a data? Troque aqui, atualize RADAR_ATUALIZADO e publique.
RADAR = [
    dict(orgao="Banco Central", cargo="Auditor", banca="FGV", salario="R$ 20.000,00",
         abre="2027-01-04T16:00:00-03:00", fecha="2027-02-04T18:00:00-03:00", prova="11/04/2027",
         vagas="Inteligência de Dados: 38 vagas (26 em Brasília, 7 em São Paulo e 5 no Rio). Segurança Cibernética: 15 vagas em Brasília.",
         requisito="Nível superior em qualquer área", link="https://conhecimento.fgv.br/concursos/bcb26", analise="/concursos/banco-central/",
         # Editais 01 e 02/2026: só a prova tem data. O resto sai na página da FGV
         etapas=[("Prova", "a prova", "2027-04-11T08:00:00-03:00"), ("Gabarito", "o gabarito preliminar", None), ("Classificação", "a classificação final", None)]),
    dict(orgao="ANPD", cargo="Especialista em Regulação, formação em TI", banca="Cebraspe", salario="R$ 17.726,42",
         abre="2026-12-28T10:00:00-03:00", fecha="2027-01-25T18:00:00-03:00", prova="18/04/2027",
         vagas="5 vagas imediatas para TI, com lotação em Brasília.",
         requisito="Graduação na área de Computação", link="https://www.cebraspe.org.br/concursos/anpd_26", analise="/concursos/anpd/",
         # Edital nº 1, Anexo I (cronograma previsto)
         etapas=[("Prova", "a prova", "2027-04-18"), ("Gabarito", "a consulta ao gabarito preliminar", "2027-04-20T19:00:00-03:00"), ("Gabarito geral", "a divulgação geral dos gabaritos", "2027-04-23"),
                 ("Objetivas", "o resultado final das provas objetivas", "2027-05-19"), ("Discursiva", "o resultado provisório da discursiva", "2027-07-12"), ("Classificação", "a classificação final", None)]),
]

TITULO = "Concursos de TI e informática para provas: estude comigo"
DESC = "Radar de concursos de TI, método de estudo gratuito e informática para provas. Raphael Barreto, 20+ anos de TI e iniciante em concursos, estuda junto com você."

def _dia(iso): a, m, d = iso[:10].split("-"); return f"{d}/{m}/{a}"

def _json(d):
    import json
    return json.dumps(d, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")

def slide(c, i, n):
    """Um slide do Radar, no mesmo formato dos cupons (classes offers-track e offer). O radar.js cuida da contagem e da troca."""
    etapas = [("Inscrições", "", c["fecha"])] + c["etapas"]
    passos = "".join(f'<li data-n="{e(a)}" data-q="{_dia(d)[:5] if d else "a divulgar"}"><span>{e(a)}: {_dia(d) if d else "data a divulgar"}</span></li>' for j, (a, _, d) in enumerate(etapas))
    return f"""<article class="offer" aria-label="{i} de {n}: {e(c['orgao'])}" data-abre="{c['abre']}" data-fecha="{c['fecha']}" data-etapas="{e(_json([[a, b, d] for a, b, d in c['etapas']]))}">
          <div>
            <span class="badge-hot" data-estado><i></i><span>Inscrições de {_dia(c['abre'])} a {_dia(c['fecha'])}</span></span>
            <h3 class="code-big rd-orgao">{e(c['orgao'])}</h3>
            <p class="rd-cargo">{e(c['cargo'])}</p>
            <p class="rd-vagas">{e(c['vagas'])}</p>
            <div class="price"><strong>{e(c['salario'])}</strong><small>salário inicial</small></div>
          </div>
          <div class="offer-side">
            <p class="rd-falta" data-falta hidden></p>
            <div class="countdown" role="timer" hidden><div><b data-u="d">0</b><small>dias</small></div><div><b data-u="h">0</b><small>horas</small></div><div><b data-u="m">0</b><small>min</small></div><div><b data-u="s">0</b><small>seg</small></div></div>
            <p class="rd-aviso" data-aviso hidden></p>
            <ol class="rd-etapas" aria-label="Etapas do concurso">{passos}</ol><p class="rd-passo" data-passo></p>
            <dl class="cc-dados">
              <div><dt>Inscrições</dt><dd>{_dia(c['abre'])} a {_dia(c['fecha'])}</dd></div>
              <div><dt>Prova (data provável)</dt><dd>{e(c['prova'])}</dd></div>
              <div><dt>Banca</dt><dd>{e(c['banca'])}</dd></div>
              <div><dt>Exige</dt><dd>{e(c['requisito'])}</dd></div>
            </dl>
            <a class="btn btn-primary btn-block" data-revisar href="{c.get('analise') or '/questoes/'}" hidden>Revisar as questões →</a>
            {f'<a class="btn btn-primary btn-block" data-normal href="{c["analise"]}">Escolher o cargo e estudar →</a><a class="rd-of" href="{c["link"]}" target="_blank" rel="noopener">Página oficial ↗</a>' if c.get('analise') else f'<a class="btn btn-primary btn-block" data-normal href="{c["link"]}" target="_blank" rel="noopener">Ver página oficial ↗</a>'}
          </div>
        </article>"""

ESTILO = """<style>
.cc-dados{margin:4px 0 0;display:grid;gap:8px}
.cc-dados div{display:flex;justify-content:space-between;gap:16px;border-top:1px solid var(--line);padding-top:8px;font-size:14.5px}
.cc-dados dt{color:var(--ink2);flex:none}.cc-dados dd{margin:0;text-align:right;font-weight:600}
.cc-2{grid-template-columns:repeat(2,1fr)}
.offer .rd-orgao{font-size:clamp(42px,6.4vw,72px);line-height:1.05;margin:18px 0 10px;padding-bottom:.06em}
.rd-cargo{font:600 clamp(20px,2.6vw,27px)/1.25 var(--display);margin:0 0 10px}.rd-vagas{color:var(--ink2);margin:0 0 14px}
.offer .price small{color:var(--ink2);font-size:14px}.offer .price{flex-wrap:wrap}
.offer .cc-dados{margin:0 0 18px}.rd-of{display:block;margin-top:10px;text-align:center;font-size:14px;color:var(--ink2);text-decoration:underline;text-underline-offset:3px}.rd-falta{margin:0 0 10px;text-align:center;color:var(--ink2);font-size:14.5px}.countdown[hidden],.rd-falta[hidden],.rd-aviso[hidden],.offer .btn[hidden]{display:none}
.rd-aviso{margin:0 0 14px;padding:16px;border-radius:16px;text-align:center;line-height:1.5;background:rgba(79,140,255,.14);border:1px solid rgba(79,140,255,.5)}.rd-aviso b{display:block;font:600 20px/1.3 var(--display);margin-bottom:4px}
.rd-etapas{list-style:none;margin:14px 0 8px;padding:0;display:flex;gap:4px}.rd-etapas li{flex:1 1 0;height:7px;border-radius:4px;background:rgba(255,255,255,.14)}.rd-etapas span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.rd-etapas .foi{background:#34d399}.rd-etapas .agora{background:linear-gradient(90deg,#4f8cff,#a78bfa)}.rd-passo{display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 14px;margin:0 0 16px;font-size:14px;color:var(--ink2)}.rd-passo b{color:var(--ink)}
.badge-hot.rd-aberta{color:#6ee7b7;background:rgba(52,211,153,.14);border-color:rgba(52,211,153,.45)}.badge-hot.rd-aberta i{background:#34d399;animation-name:rdv}
.badge-hot.rd-breve{color:#a9c5ff;background:rgba(79,140,255,.14);border-color:rgba(79,140,255,.45)}.badge-hot.rd-breve i{background:#4f8cff;animation-name:rda}
.badge-hot.rd-fim{color:var(--ink3);background:none;border-color:var(--line)}.badge-hot.rd-fim i{background:var(--ink3);animation:none}
@keyframes rdv{0%{box-shadow:0 0 0 0 rgba(52,211,153,.7)}100%{box-shadow:0 0 0 10px rgba(52,211,153,0)}}@keyframes rda{0%{box-shadow:0 0 0 0 rgba(79,140,255,.7)}100%{box-shadow:0 0 0 10px rgba(79,140,255,0)}}
.cc-etapas{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.cc-etapas li{padding:22px;border-radius:20px;background:var(--glass);border:1px solid var(--line)}
.cc-etapas b{display:block;font:600 19px var(--display);margin:0 0 6px}
.cc-etapas p,.cc-nota{color:var(--ink2);font-size:15px}
.cc-etapas i{font:700 14px var(--display);color:#9dbcff;font-style:normal}
.cc-cert{margin-bottom:18px}.cc-2 .card{display:flex;flex-direction:column}.cc-2 .card h3{margin-bottom:8px}.cc-2 .card .btn{margin-top:auto}
.cc-links{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.cc-links .olink{display:flex;flex-direction:column;gap:4px;padding:16px;border-radius:16px;background:rgba(0,0,0,.22);border:1px solid var(--line)}.cc-links.cc-4{grid-template-columns:repeat(4,1fr)}.cc-links .cc-dia{background:rgba(79,140,255,.18);border-color:rgba(79,140,255,.6)}.cc-links .olink span{font-size:13px;color:var(--ink3)}
.cc-nota{margin-top:18px}.cc-nota a{text-decoration:underline;text-underline-offset:3px}
.tag.cc-aberta{color:#6ee7b7;border-color:rgba(52,211,153,.4)}.tag.cc-fim{color:var(--ink3)}
.cc-trilha ul{margin:0;padding-left:20px;color:var(--ink2);display:grid;gap:6px;font-size:15px}
.hm-num{list-style:none;margin:34px auto 0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:12px;width:min(860px,100%)}.hm-num li{padding:18px 12px;border-radius:20px;background:linear-gradient(135deg,rgba(79,140,255,.2),rgba(124,92,255,.14));border:1px solid rgba(124,92,255,.45)}
.hm-num b{display:block;font:700 clamp(32px,5vw,48px)/1 var(--display);font-variant-numeric:tabular-nums}.hm-num span{display:block;margin-top:8px;color:var(--ink2);font-size:14.5px;line-height:1.35}
.hm-cont{display:flex;flex-wrap:wrap;gap:16px 24px;align-items:center;justify-content:space-between;width:min(860px,100%);margin:6px auto 26px;padding:22px;text-align:left;border-radius:22px;background:rgba(52,211,153,.12);border:1px solid rgba(52,211,153,.55)}.hm-cont[hidden]{display:none}
.hm-cont>div:first-child{flex:1 1 300px}.hm-cont small{color:#6ee7b7;font-weight:600;font-size:14px}.hm-cont .hm-fraco{color:var(--ink2);font-weight:500}.hm-cont b{display:block;font:600 21px/1.3 var(--display);margin:3px 0}.hm-cont p{margin:0;color:var(--ink2)}.hm-acoes{display:flex;flex-wrap:wrap;gap:10px}
.hm-barra{display:block;height:8px;margin:12px 0 6px;border-radius:6px;background:rgba(255,255,255,.14);overflow:hidden}.hm-barra i{display:block;height:100%;background:#34d399}
.hm-cg{grid-template-columns:repeat(3,1fr)}.hm-cg .card{display:flex;flex-direction:column;gap:14px}.hm-cg .card h3{margin:0}.hm-cg .cc-dados{margin:0}.hm-cg .hm-pe{margin-top:auto;display:grid;gap:10px}.hm-q{margin:0;padding:14px 16px;border-radius:16px;background:rgba(124,92,255,.18);border:1px solid rgba(124,92,255,.5);line-height:1.35}.hm-q b{display:block;font:700 44px/1 var(--display);font-variant-numeric:tabular-nums;margin-bottom:4px}
.hm-pronto{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:24px;align-items:start}.hm-rec{list-style:none;margin:0;padding:0;display:grid;gap:4px}.hm-rec li{display:grid;grid-template-columns:34px 1fr;gap:14px;padding:14px 0;border-top:1px solid var(--line)}.hm-rec li:first-child{border-top:0;padding-top:0}
.hm-rec i{display:grid;place-items:center;width:34px;height:34px;border-radius:11px;font:700 16px var(--display);color:#07080f;background:linear-gradient(135deg,#4f8cff,#a78bfa)}.hm-rec b{display:block;font:600 18px/1.3 var(--display)}.hm-rec p{margin:4px 0 0;color:var(--ink2);font-size:15px}
.hm-ex{padding:22px;border-radius:24px;background:#10142b;border:1px solid rgba(79,140,255,.55);box-shadow:0 24px 70px rgba(0,0,0,.45)}.hm-ex header{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;justify-content:space-between;margin:0 0 14px}.hm-ex h3{margin:0;font-size:21px}.hm-ex .tag{font-size:12.5px}
.hm-ex ol{list-style:none;margin:0;padding:0;display:grid;gap:10px}.hm-ex li{padding:14px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid var(--line)}.hm-ex li small{display:block;color:#a9c5ff;font-weight:600;font-size:13.5px}.hm-ex li.ok{opacity:.7}.hm-ex li.ok small{color:#6ee7b7}.hm-ex li b{display:block;margin:3px 0 10px;font-weight:500;line-height:1.45}
.hm-ex li p{display:flex;flex-wrap:wrap;gap:7px;margin:0}.hm-ex li p span{padding:6px 11px;border-radius:9px;border:1px solid var(--line);font-size:13px;font-weight:600}.hm-ex li p span:first-child{border-color:rgba(79,140,255,.6);background:rgba(79,140,255,.18)}.hm-ex>p{margin:14px 0 0;color:var(--ink2);font-size:14px}
@media(max-width:980px){.hm-cg,.hm-pronto{grid-template-columns:1fr}}@media(max-width:640px){.hm-num{grid-template-columns:1fr 1fr}}
@media(max-width:860px){.cc-2,.cc-etapas,.cc-links,.cc-links.cc-4{grid-template-columns:1fr}}
</style>"""

# Links antigos (/#sc-900, /#cupons, /#quiz) continuam valendo: seguem para /certificacoes/
ANTIGOS = """<script>(function(){var h=location.hash.slice(1).toLowerCase(),v=(new URLSearchParams(location.search).get("ver")||"").toLowerCase();
if(/^([a-z]{2,3}-[a-z]?\\d{2,3}|cupons|quiz|microsoft|aws|guia50|depoimentos|obrigado)$/.test(h||v))location.replace("/certificacoes/"+location.search+location.hash)})()</script>"""

CORPO = f"""
  <main id="topo">
    <section class="hero">
      <div class="avatar reveal"><img src="/assets/raphael-300.webp" srcset="/assets/raphael-130.webp 130w, /assets/raphael-180.webp 180w, /assets/raphael-300.webp 300w" sizes="(max-width:640px) 102px, 122px" width="300" height="300" alt="Foto de Raphael Barreto" fetchpriority="high"></div>
      <h1>Estude comigo para concursos de <span class="grad">TI</span></h1>
      <p class="lead reveal">Tenho 20+ anos de TI e sou iniciante em concursos. Fui aprovado no DATAPREV sem estudar, só com a experiência de mercado. Agora vou estudar de verdade e mostrar tudo: cronograma, questões, erros e notas.</p>
      <aside class="hm-cont" id="continue" aria-label="Continue de onde parou" hidden></aside>
      <div class="cta-row reveal">
        <a class="btn btn-primary magnetic" href="#cargos">Escolher meu cargo</a>
        <a class="btn btn-ghost magnetic" href="/questoes/">Resolver questões</a>
      </div>
      <!--numeros-->
    </section>

    <!--cargos-->

    <section class="section" id="radar">
      <header class="section-head reveal">
        <h2>Radar de concursos de TI</h2>
        <p>Concursos com vagas ligadas a TI. Os dados vêm dos editais.</p>
      </header>
      <div class="offers" id="radarSlides"><div class="offers-track" tabindex="0" role="region" aria-label="Concursos no Radar">
        {"".join(slide(c, i, len(RADAR)) for i, c in enumerate(RADAR, 1))}
      </div></div>
      <p class="cc-nota">Conferido em {_dia(RADAR_ATUALIZADO)}. Editais podem ser retificados: confirme na página oficial antes de se inscrever.</p>
    </section>

    <section class="section" id="questoes">
      <header class="section-head reveal">
        <h2>Questões de concurso de TI, grátis</h2>
        <p>Provas reais de três bancas e questões inéditas, todas com explicação. Filtre por banca, órgão, ano, disciplina e assunto.</p>
      </header>
      <div class="cc-links">
        <a class="olink cc-dia" href="/questoes/?dia=hoje"><b>Questão do dia</b><span>Uma por dia, com explicação →</span></a>
        <a class="olink" href="/questoes/?orgao=Banco+Central&amp;origem=prova"><b>Provas do Banco Central</b><span>2024, 2013 e 2009, Cebraspe e Cesgranrio →</span></a>
        <a class="olink" href="/questoes/?concurso=DATAPREV+2026"><b>DATAPREV 2026</b><span>Análise de Negócio de TI, FGV →</span></a>
        <a class="olink" href="/questoes/?origem=inedita"><b>Questões inéditas</b><span>No padrão da FGV, para o Banco Central 2027 →</span></a>
        <a class="olink" href="/questoes/?trilha=info"><b>Informática para concursos</b><span>Segurança, bancos de dados e IA →</span></a>
        <a class="olink" href="/questoes/?trilha=geral"><b>Outras matérias</b><span>Português, lógica, direito e gestão →</span></a>
      </div>
      <p class="cc-nota"><a href="/questoes/">Ver todas as questões</a></p>
    </section>

    <section class="section" id="trilhas">
      <header class="section-head reveal">
        <h2>Duas trilhas, um método</h2>
        <p>Escolha pela sua prova, não pelo seu nível.</p>
      </header>
      <div class="cards cc-2">
        <article class="card cc-trilha">
          <div><h3>Cargo de TI</h3><p class="desc">Para quem quer ser analista ou técnico. Aqui eu estudo junto e conto como cada tema funciona no trabalho.</p></div>
          <ul><li>Redes, bancos de dados e engenharia de software</li><li>Segurança, nuvem e governança</li><li>Dados e inteligência artificial</li></ul>
          <a class="btn btn-ghost btn-block" href="#alerta" data-trilha="ti">Quero esta trilha</a>
        </article>
        <article class="card cc-trilha">
          <div><h3>Informática na prova</h3><p class="desc">Para quem quer outro cargo, mas a prova cobra informática. Aqui eu ensino como instrutor.</p></div>
          <ul><li>Windows, Word, Excel e PowerPoint</li><li>Navegadores, e-mail e nuvem</li><li>Segurança básica</li></ul>
          <a class="btn btn-ghost btn-block" href="#alerta" data-trilha="info">Quero esta trilha</a>
        </article>
      </div>
    </section>

    <section class="section" id="metodo">
      <header class="section-head reveal">
        <h2>Método do Zero</h2>
        <p>Quatro etapas para quem trabalha e tem pouco tempo. É um método em teste: vou usar em mim e publicar os resultados, bons ou ruins.</p>
      </header>
      <ol class="cc-etapas reveal">
        <li><i>1</i><b>Radar</b><p>Separe o edital por tema e veja o que mais cai.</p></li>
        <li><i>2</i><b>Questões primeiro</b><p>Comece por questões. O erro mostra o que estudar.</p></li>
        <li><i>3</i><b>Treino espaçado</b><p>Revise em 1, 7 e 30 dias, só o que você errou.</p></li>
        <li><i>4</i><b>Ajuste com IA</b><p>A IA pergunta e dá pistas. Ela não entrega a resposta.</p></li>
      </ol>
      <p class="cc-nota">Não prometo aprovação. O método e o conteúdo desta página são gratuitos.</p>
    </section>

    <section class="section" id="alerta">
      <div class="lead-box glass reveal">
        <div class="lead-copy">
          <h2>Receba o Radar de concursos</h2>
          <p>Um aviso por semana com inscrições abertas, prazos e o que estou estudando.</p>
          <ul class="ticks"><li>Concursos de TI com link oficial</li><li>Resumos das duas trilhas</li><li>Convite para o teste do método</li></ul>
        </div>
        <form class="lead-form" data-lead data-ok="Você vai receber o próximo Radar de concursos." data-aceite="Marque a autorização para receber o Radar." novalidate>
          <label>Seu nome<input name="nome" autocomplete="given-name" required placeholder="Como posso te chamar?"></label>
          <label>WhatsApp ou e-mail<input name="contato" required placeholder="(21) 99999-9999 ou voce@email.com"></label>
          <label>O que você estuda?<select name="interesses">
            <option value="Outra: concurso cargo de TI">Quero um cargo de TI</option>
            <option value="Outra: concurso informática na prova">Informática para outro concurso</option>
            <option value="Outra: concurso ainda decidindo">Ainda estou decidindo</option>
          </select></label>
          <label class="consent"><input type="checkbox" name="consent" required><span>Aceito receber o Radar de concursos e novidades de Raphael Barreto. Veja a <a href="/privacidade/" target="_blank">política de privacidade</a>.</span></label>
          <input type="text" name="site" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
          <button class="btn btn-primary btn-block" type="submit">Receber o Radar</button>
          <p class="form-msg" role="status"></p>
        </form>
      </div>
    </section>

    <section class="section" id="certificacoes">
      <div class="block reveal">
        <div>
          <h2>Veio pelas certificações Microsoft?</h2>
          <p class="cc-cert">Os guias, os simulados grátis e os cupons continuam aqui, em uma área própria.</p>
          <div class="cc-links">
            <a class="olink" href="/certificacoes/#microsoft"><b>Simulados Microsoft e cupons</b><span>Cursos na Udemy e quiz →</span></a>
            <a class="olink" href="/certificacoes/"><b>Guia das certificações Microsoft</b><span>49 provas explicadas em português →</span></a>
            <!--gratis-->
            <a class="olink" href="/artigos/"><b>Artigos</b><span>Dicas de prova e carreira →</span></a>
          </div>
        </div>
      </div>
    </section>
  </main>
"""

RODAPE = """
  <footer class="footer">
    <div class="social" id="social"></div>
    <p>Site independente, sem vínculo com órgãos públicos ou bancas. O edital oficial sempre vale mais que o resumo desta página.</p>
    <p><a href="/concursos/">Editais</a> · <a href="/questoes/">Questões</a> · <a href="/certificacoes/">Certificações</a> · <a href="/certificacoes/#microsoft">Simulados</a> · <a href="/sobre/">Sobre</a> · <a href="/privacidade/">Privacidade</a></p>
    <p>© <span id="ano"></span> Raphael Barreto</p>
  </footer>
  <div class="dock" id="dock"><a class="btn btn-primary btn-block" href="#alerta">Receber o Radar de concursos</a></div>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <script src="/assets/dados.js"></script>
  <script src="/assets/comum.js"></script>
  <script src="/assets/conta.js"></script>
  <script src="/assets/avisos.js"></script>
  <script src="/assets/radar.js"></script>
  <script src="/assets/contagem.js"></script>
  <script src="/assets/home.js"></script>

<script>document.querySelectorAll("[data-trilha]").forEach(function(a){a.addEventListener("click",function(){document.querySelector('select[name="interesses"]').selectedIndex=a.dataset.trilha==="ti"?0:1})})</script>
</body>
</html>
"""

# ---------------------------------------------------------------- partes montadas com os dados dos editais
# Concurso novo em editais_concursos.CONCURSOS aparece aqui sozinho, com os cargos, os números e os botões.
def partes(X, n_infograficos):
    """Números do topo, cargos e recursos, para os marcadores <!--numeros--> e <!--cargos-->."""
    n = X.CONTAGEM; topicos = ncargos = 0; cards = ""; dados = {}
    casa = [c for c in X.CONCURSOS if c.get("destaque", True)]   # a página inicial é focada em TI
    for c in casa:
        for k in c["cargos"]:
            nt = sum(len(d["topicos"]) for d in X.disciplinas(c, k)); topicos += nt; ncargos += 1; u = X.url(c, k); ch = f"{c['slug']}--{k['slug']}"
            dados[k["id"]] = dict(n=f"{c['nome']}: {k['curto']}", u=u)
            cards += f"""<article class="card"><div class="card-top"><span class="tag">{e(c['nome'])} · {c['banca']}</span></div>
          <h3>{e(k['nome'])}</h3>
          <p class="hm-q" data-cargo="{ch}" data-banca="{c['banca']}"><b data-v>{n['cargos'].get(ch, 0)}</b> questões grátis para este cargo</p>
          <dl class="cc-dados"><div><dt>Salário inicial</dt><dd>{k['salario']}</dd></div><div><dt>Vagas</dt><dd>{sum(v[1] for v in k['vagas'])}</dd></div><div><dt>Exige</dt><dd>{e(k['escolaridade'])}</dd></div><div><dt>Tópicos do edital</dt><dd>{nt}</dd></div><div><dt>Até a prova*</dt><dd data-prova="{c['prova']}">{_dia(c['prova'])}</dd></div></dl>
          <div class="hm-pe"><a class="btn btn-primary btn-block" href="{u}#cronograma">Criar meu cronograma</a><a class="btn btn-ghost btn-block" href="{u}">Ver edital e painel</a></div></article>"""
    numeros = "".join(f'<li {a}><b data-v>{v}</b><span>{r}</span></li>' for v, r, a in ((n["total"], "questões com explicação", "data-total"), (topicos, "tópicos de edital analisados", "data-conta"), (n_infograficos, "infográficos de estudo", "data-conta"), (ncargos, "cargos com painel próprio", "data-conta")))
    provas = " e ".join(f"{c['nome']}, {_dia(c['prova'])}" for c in casa)
    recursos = [("Cronograma do seu tamanho", "Diga quantas horas e quais dias você tem. O site distribui os tópicos até a prova e avisa se não couber."),
                ("Missão de hoje", "Você abre a página e já sabe o que estudar. Atrasou? Um toque reorganiza o resto."),
                ("Questões em cada tópico do edital", "Resolva no estilo da banca, veja a explicação e siga direto para o próximo tópico."),
                (f"{n_infograficos} infográficos", "O assunto em uma tela, com as pegadinhas que a prova costuma usar. Ao lado, a lei ou o documento oficial, quando existe."),
                ("Revisão que se agenda sozinha", "O que você errou volta em 1, 7 e 30 dias."),
                ("Painel com nota estimada", "Acertos, erros, ritmo e a comparação com a nota mínima de cada parte da prova."),
                ("Tudo guardado na sua conta", "Entre com o Google e continue no celular ou no computador.")]
    cargos = f"""<section class="section" id="cargos">
      <header class="section-head reveal">
        <h2>Escolha seu cargo e comece hoje</h2>
        <p>Cada cargo tem uma página só dele: edital explicado, questões, infográficos, cronograma e painel. Tudo grátis.</p>
      </header>
      <div class="cards hm-cg">{cards}</div>
      <p class="cc-nota">*Data provável da prova: {provas}. As questões somam provas reais e inéditas criadas para este site.</p>
      <script type="application/json" id="cargosDados">{_json(dados)}</script>
    </section>

    <section class="section" id="recursos">
      <header class="section-head reveal">
        <h2>Chega de perder tempo decidindo o que estudar</h2>
        <p>Veja o que espera por você na página do seu cargo.</p>
      </header>
      <div class="hm-pronto">
        <ol class="hm-rec">{"".join(f'<li><i>{i}</i><div><b>{e(a)}</b><p>{e(b)}</p></div></li>' for i, (a, b) in enumerate(recursos, 1))}</ol>
        <aside class="hm-ex" aria-label="Exemplo de missão do dia"><header><h3>Missão de hoje</h3><span class="tag">Exemplo</span></header>
          <ol><li class="ok"><small>✓ Feito · Língua Portuguesa</small><b>Interpretação de textos</b><p><span>Rever questões</span><span>Infográfico</span></p></li>
            <li><small>Estudar · 35 min · Segurança de redes</small><b>Segmentação de redes e Zero Trust</b><p><span>Resolver questões</span><span>Infográfico</span><span>Ler na fonte</span></p></li>
            <li><small>Revisar · Legislação e Ética</small><b>Conflito de interesses</b><p><span>Resolver questões</span><span>Infográfico</span><span>Ler na fonte</span></p></li></ol>
          <p>A sua sai das horas que você tem e do peso de cada matéria na prova.</p>
          <a class="btn btn-primary btn-block" href="#cargos" style="margin-top:16px">Montar a minha</a></aside>
      </div>
    </section>
"""
    return f'<ul class="hm-num reveal">{numeros}</ul>', cargos
