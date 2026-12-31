"""Página inicial (concursos de TI). Edite os textos e o RADAR aqui e rode: python ferramentas/gerar.py"""
from html import escape as e

RADAR_ATUALIZADO = "2026-12-30"

# abre/fecha: data e hora de Brasília. O slide mostra sozinho a contagem e o estado; os encerrados vão para o fim.
RADAR = [
    dict(orgao="Banco Central", cargo="Auditor", banca="FGV", salario="R$ 20.000,00",
         abre="2027-01-04T16:00:00-03:00", fecha="2027-02-04T18:00:00-03:00", prova="11/04/2027",
         vagas="Inteligência de Dados: 38 vagas (26 em Brasília, 7 em São Paulo e 5 no Rio). Segurança Cibernética: 15 vagas em Brasília.",
         requisito="Nível superior em qualquer área", link="https://conhecimento.fgv.br/concursos/bcb26", analise="/concursos/banco-central/"),
    dict(orgao="ANPD", cargo="Especialista em Regulação, formação em TI", banca="Cebraspe", salario="R$ 17.726,42",
         abre="2026-12-28T10:00:00-03:00", fecha="2027-01-25T18:00:00-03:00", prova="18/04/2027",
         vagas="5 vagas imediatas para TI, com lotação em Brasília.",
         requisito="Graduação na área de Computação", link="https://www.cebraspe.org.br/concursos/anpd_26"),
]

TITULO = "Concursos de TI e informática para provas: estude comigo"
DESC = "Radar de concursos de TI, método de estudo gratuito e informática para provas. Raphael Barreto, 20+ anos de TI e iniciante em concursos, estuda junto com você."

def _dia(iso): a, m, d = iso[:10].split("-"); return f"{d}/{m}/{a}"

def slide(c, i, n):
    """Um slide do Radar, no mesmo formato dos cupons (classes offers-track e offer). O radar.js cuida da contagem e da troca."""
    return f"""<article class="offer" aria-label="{i} de {n}: {e(c['orgao'])}" data-abre="{c['abre']}" data-fecha="{c['fecha']}">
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
            <dl class="cc-dados">
              <div><dt>Inscrições</dt><dd>{_dia(c['abre'])} a {_dia(c['fecha'])}</dd></div>
              <div><dt>Prova (data provável)</dt><dd>{e(c['prova'])}</dd></div>
              <div><dt>Banca</dt><dd>{e(c['banca'])}</dd></div>
              <div><dt>Exige</dt><dd>{e(c['requisito'])}</dd></div>
            </dl>
            {f'<a class="btn btn-primary btn-block" href="{c["analise"]}">Ver o edital analisado →</a><a class="rd-of" href="{c["link"]}" target="_blank" rel="noopener">Página oficial ↗</a>' if c.get('analise') else f'<a class="btn btn-primary btn-block" href="{c["link"]}" target="_blank" rel="noopener">Ver página oficial ↗</a>'}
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
.offer .cc-dados{margin:0 0 18px}.rd-of{display:block;margin-top:10px;text-align:center;font-size:14px;color:var(--ink2);text-decoration:underline;text-underline-offset:3px}.rd-falta{margin:0 0 10px;text-align:center;color:var(--ink2);font-size:14.5px}.countdown[hidden],.rd-falta[hidden]{display:none}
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
      <div class="cta-row reveal">
        <a class="btn btn-primary magnetic" href="#alerta">Receber o Radar de concursos</a>
        <a class="btn btn-ghost magnetic" href="/questoes/">Resolver questões</a>
      </div>
    </section>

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
        <p>Provas reais da FGV e questões inéditas, todas com explicação. Filtre por banca, concurso, ano e assunto.</p>
      </header>
      <div class="cc-links cc-4">
        <a class="olink cc-dia" href="/questoes/?dia=hoje"><b>Questão do dia</b><span>Uma por dia, com explicação →</span></a>
        <a class="olink" href="/questoes/?concurso=DATAPREV+2026"><b>DATAPREV 2026</b><span>Análise de Negócio de TI, FGV →</span></a>
        <a class="olink" href="/questoes/?trilha=info"><b>Informática para concursos</b><span>Segurança, bancos de dados e IA →</span></a>
        <a class="olink" href="/questoes/?origem=inedita"><b>Questões inéditas</b><span>Com base no edital do Banco Central →</span></a>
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
  <script src="/assets/radar.js"></script>

<script>document.querySelectorAll("[data-trilha]").forEach(function(a){a.addEventListener("click",function(){document.querySelector('select[name="interesses"]').selectedIndex=a.dataset.trilha==="ti"?0:1})})</script>
</body>
</html>
"""
