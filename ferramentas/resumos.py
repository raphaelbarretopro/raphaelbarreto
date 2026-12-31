"""Resumos em infográfico, ligados aos assuntos do catálogo (temas.py). Uma página por resumo em /resumos/<slug>/ e uma imagem 4:5 para baixar.

Para criar um: acrescente um dict em RESUMOS com fatos conferidos na fonte, rode gerar.py e depois gera_imagens_resumos.py (que recusa texto que não cabe).
assuntos: o resumo aparece em todo tópico que cobra um deles, em qualquer concurso. topicos: expressão opcional, no texto do edital, para ligar um tópico específico.
Blocos: faixa, cards, fluxo, tabela, numeros, duo, html. Textos aceitam <b>."""
import json, re
from html import escape as e
from temas import limpo
CONFERIDO = "30/12/2026"
_i = lambda d: f'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>'
I = {k: _i(v) for k, v in {
 "balanca": '<path d="M24 6v34M14 42h20M8 13h32M8 13l-5 13a6 6 0 0 0 11 0zM40 13l-6 13a6 6 0 0 0 11 0z"/>', "escudo": '<path d="M24 4l16 6v12c0 11-7 18-16 22C15 40 8 33 8 22V10z"/><path d="M17 23l5 5 9-10"/>',
 "cadeado": '<rect x="9" y="21" width="30" height="22" rx="4"/><path d="M15 21v-6a9 9 0 0 1 18 0v6M24 30v5"/>', "dinheiro": '<circle cx="24" cy="24" r="19"/><path d="M30 17c-2-3-11-4-12 1s12 4 12 9-10 5-13 1M24 11v26"/>',
 "cofre": '<rect x="6" y="8" width="36" height="30" rx="4"/><circle cx="24" cy="23" r="7"/><path d="M24 16v3M24 27v3M31 23h-3M20 23h-3M12 38v4M36 38v4"/>', "livro": '<path d="M24 12c-5-4-12-5-19-4v29c7-1 14 0 19 4 5-4 12-5 19-4V8c-7-1-14 0-19 4zM24 12v29"/>',
 "pessoa": '<circle cx="24" cy="15" r="8"/><path d="M8 42c1-10 8-14 16-14s15 4 16 14"/>', "pessoas": '<circle cx="17" cy="17" r="7"/><path d="M4 41c1-9 6-13 13-13s12 4 13 13M31 11a7 7 0 0 1 0 13M35 29c5 1 8 5 9 12"/>',
 "predio": '<path d="M4 18L24 6l20 12zM9 18v18M19 18v18M29 18v18M39 18v18M4 42h40"/>', "empresa": '<rect x="9" y="6" width="30" height="37" rx="2"/><path d="M17 15h4M27 15h4M17 23h4M27 23h4M20 43V33h8v10"/>',
 "alerta": '<path d="M24 5l20 36H4z"/><path d="M24 18v11M24 35v.5"/>', "lampada": '<path d="M17 34c0-5-7-8-7-17a14 14 0 0 1 28 0c0 9-7 12-7 17zM18 41h12"/>', "relogio": '<circle cx="24" cy="24" r="19"/><path d="M24 13v12l8 5"/>',
 "doc": '<path d="M11 4h18l9 9v31H11zM29 4v9h9M18 23h13M18 31h13"/>', "check": '<circle cx="24" cy="24" r="19"/><path d="M15 25l6 6 12-13"/>', "banco": '<ellipse cx="24" cy="11" rx="16" ry="6"/><path d="M8 11v26c0 3 7 6 16 6s16-3 16-6V11M8 24c0 3 7 6 16 6s16-3 16-6"/>',
 "alvo": '<circle cx="24" cy="24" r="19"/><circle cx="24" cy="24" r="11"/><circle cx="24" cy="24" r="3"/>', "grafico": '<path d="M6 5v37h37M15 34V24M24 34V14M33 34V20"/>', "seta": '<path d="M5 24h36M29 12l12 12-12 12"/>', "volta": '<path d="M9 19a17 17 0 1 1-1 11M8 8v11h11"/>',
 "nao": '<circle cx="24" cy="24" r="19"/><path d="M11 11l26 26"/>', "aperto": '<path d="M4 15l9-4 11 5 11-5 9 4v17l-6 2-12 8-14-9-8-1z"/><path d="M24 16l-7 8c3 3 6 2 9-1l11 10"/>', "chave": '<circle cx="15" cy="31" r="10"/><path d="M22 24L42 5M33 13l7 7"/>', "olho": '<path d="M3 24c6-10 13-14 21-14s15 4 21 14c-6 10-13 14-21 14S9 34 3 24z"/><circle cx="24" cy="24" r="6"/>',
 "letra": '<path d="M9 42l15-34 15 34M15 30h18"/>', "nuvem": '<path d="M13 38a10 10 0 0 1-1-20 13 13 0 0 1 25-1 10 10 0 0 1-1 21z"/>'}.items()}

def faixa(ic, x): return f'<div class="p-faixa">{I[ic]}<p>{x}</p></div>'
def _lista(x): return "<ul>" + "".join(f"<li>{i}</li>" for i in x) + "</ul>" if isinstance(x, (list, tuple)) else f"<p>{x}</p>"
def card(ic, t, grande, x, pe="", art="", cor=""): return f'<article class="p-card"{f" style=--h:{cor}" if cor else ""}><header>{I[ic]}<h3 class="tt">{t}</h3>{f"<i>{art}</i>" if art else ""}</header><div class="co">{f"""<span class="tt">{grande}</span>""" if grande else ""}{_lista(x)}</div>{f"<div class='pe'>{pe}</div>" if pe else ""}</article>'
def cards(*c, n=None): return f'<div class="p-cards" style="--n:{n or len(c)}">{"".join(c)}</div>'
def _sec(t, x): return f'<section class="p-sec">{f"""<h3 class="tt">{t}</h3>""" if t else ""}{x}</section>'
def fluxo(t, *p): return _sec(t, '<ol class="p-fluxo">' + "".join(f'<li><span class="tt">{a}</span>{b}</li>' for a, b in p) + "</ol>")
def tabela(t, cab, *lin): return _sec(t, '<table class="p-tab"><thead><tr>' + "".join(f"<th>{c}</th>" for c in cab) + "</tr></thead><tbody>" + "".join("<tr>" + "".join(f'<td data-c="{e(re.sub("<[^>]+>", "", cab[i]))}">{c}</td>' for i, c in enumerate(l)) + "</tr>" for l in lin) + "</tbody></table>")
def numeros(t, n, *p): return _sec(t, f'<ol class="p-num" style="--n:{n}">' + "".join(f'<li><span class="tt">{a}</span>{b}</li>' for a, b in p) + "</ol>")
def duo(a, b, g="1fr 1fr"): return f'<div class="p-duo" style="--g:{g}">{a}{b}</div>'
def dia(rot, w, h, x): return f'<div class="p-dia{" larga" if w >= 1000 else ""}"><svg viewBox="0 0 {w} {h}" role="img" aria-label="{e(rot)}">{x}</svg></div>'
def tx(x, y, s, t, cor="#14213d", p=600, a="middle"): return f'<text x="{x}" y="{y}" font-size="{s}" fill="{cor}" font-weight="{p}" text-anchor="{a}">{t}</text>'

# ---------- diagramas
_cid = dia("Triângulo com confidencialidade no topo, integridade à esquerda e disponibilidade à direita", 480, 412,
  '<path d="M240 40L440 330H40z" fill="#e7effb" stroke="#1d5fbf" stroke-width="6" stroke-linejoin="round"/>' + tx(240, 225, 30, "Informação", "#0b2a5b", 800) + tx(240, 258, 20, "protegida", "#3d4a63") +
  "".join(f'<circle cx="{x}" cy="{y}" r="44" fill="{c}" stroke="#fff" stroke-width="5"/>' + tx(x, y + 15, 42, l, "#fff", 800) for x, y, l, c in ((240, 54, "C", "#0b2a5b"), (62, 326, "I", "#1d5fbf"), (418, 326, "D", "#b77f0c"))) +
  tx(296, 62, 20, "Quem pode ver?", "#0b2a5b", 700, "start") + tx(12, 400, 20, "Está certo?", "#0b2a5b", 700, "start") + tx(470, 400, 20, "Está no ar?", "#0b2a5b", 700, "end"))
_NIV = (("#f8d7a0", "Médio"), ("#f0a38a", "Alto"), ("#d95a4e", "Crítico"), ("#bfe3cb", "Baixo"), ("#f8d7a0", "Médio"), ("#f0a38a", "Alto"), ("#a9d8ba", "Baixo"), ("#bfe3cb", "Baixo"), ("#f8d7a0", "Médio"))
_matriz = dia("Matriz de risco: quanto maior a probabilidade e o impacto, maior o risco", 500, 400,
  "".join(f'<rect x="{110 + (i % 3) * 125}" y="{20 + (i // 3) * 100}" width="119" height="94" rx="10" fill="{c}"/>' + tx(169 + (i % 3) * 125, 75 + (i // 3) * 100, 22, n, "#fff" if n == "Crítico" else "#14213d", 750) for i, (c, n) in enumerate(_NIV)) +
  "".join(tx(98, 75 + i * 100, 19, t, "#3d4a63", 600, "end") for i, t in enumerate(("Alta", "Média", "Baixa"))) + "".join(tx(169 + i * 125, 342, 19, t, "#3d4a63") for i, t in enumerate(("Baixo", "Médio", "Alto"))) +
  tx(297, 380, 24, "IMPACTO →", "#073b46", 800) + '<g transform="rotate(-90 24 170)">' + tx(24, 170, 24, "PROBABILIDADE →", "#073b46", 800) + "</g>")
_rpo = dia("Linha do tempo: o RPO olha para trás, do desastre até a última cópia; o RTO olha para a frente, do desastre até o serviço voltar", 1000, 250,
  '<path d="M40 140H960" stroke="#3d4a63" stroke-width="6" stroke-linecap="round"/><path d="M200 140H500" stroke="#1d5fbf" stroke-width="16"/><path d="M500 140H800" stroke="#e0a526" stroke-width="16"/>' +
  '<circle cx="200" cy="140" r="17" fill="#1d5fbf"/><circle cx="800" cy="140" r="17" fill="#1c7a57"/><path d="M500 88l14 30 32-6-17 28 17 28-32-6-14 30-14-30-32 6 17-28-17-28 32 6z" fill="#c0392b"/>' +
  tx(200, 192, 22, "Última cópia", "#14213d", 700) + tx(500, 222, 24, "DESASTRE", "#c0392b", 800) + tx(800, 192, 22, "Serviço de volta", "#14213d", 700) +
  tx(338, 62, 40, "RPO", "#1d5fbf", 850) + tx(338, 98, 21, "Quanto dado posso perder?", "#3d4a63") + tx(662, 62, 40, "RTO", "#a86f00", 850) + tx(662, 98, 21, "Quanto tempo posso parar?", "#3d4a63"))
_conf = dia("Matriz de confusão com 200 casos: 40 verdadeiros positivos, 20 falsos negativos, 10 falsos positivos e 130 verdadeiros negativos", 520, 400,
  "".join(f'<rect x="{x}" y="{y}" width="180" height="142" rx="14" fill="{c}"/>' + tx(x + 90, y + 66, 54, n, "#fff", 850) + tx(x + 90, y + 98, 21, a, "#fff", 700) + tx(x + 90, y + 124, 17, b, "#fff", 500) for x, y, c, n, a, b in (
   (140, 70, "#1c7a57", "40", "VP", "acertou o sim"), (328, 70, "#b3541e", "20", "FN", "deixou passar"), (140, 220, "#b3541e", "10", "FP", "alarme falso"), (328, 220, "#1c7a57", "130", "VN", "acertou o não"))) +
  tx(230, 58, 20, "Previu SIM", "#34185f", 750) + tx(418, 58, 20, "Previu NÃO", "#34185f", 750) + tx(128, 138, 20, "Era SIM", "#34185f", 750, "end") + tx(128, 162, 17, "60 casos", "#3d4a63", 500, "end") + tx(128, 288, 20, "Era NÃO", "#34185f", 750, "end") + tx(128, 312, 17, "140 casos", "#3d4a63", 500, "end") + tx(260, 24, 21, "Exemplo com 200 casos", "#3d4a63", 600))
def _venn(x, nome, esq, meio, dirr):
    a, b = f"M{x + 62} 30a42 42 0 1 0 0 72a42 42 0 0 1 0-72z", f"M{x + 62} 30a42 42 0 0 1 0 72a42 42 0 0 0 0-72z"
    return f'<circle cx="{x + 40}" cy="66" r="42" fill="{"#7fc4a5" if esq else "#fff"}"/><circle cx="{x + 84}" cy="66" r="42" fill="{"#7fc4a5" if dirr else "#fff"}"/><path d="{b}" fill="none"/>' + f'<path d="M{x + 62} 30.2a42 42 0 0 1 0 71.6a42 42 0 0 1 0-71.6z" fill="#1c7a57"/><circle cx="{x + 40}" cy="66" r="42" fill="none" stroke="#0f3d2e" stroke-width="3"/><circle cx="{x + 84}" cy="66" r="42" fill="none" stroke="#0f3d2e" stroke-width="3"/>' + tx(x + 62, 140, 21, nome, "#0f3d2e", 750)
_joins = dia("Junções: INNER traz só o que combina; LEFT traz toda a esquerda; RIGHT toda a direita; FULL traz tudo", 640, 158, _venn(14, "INNER", 0, 1, 0) + _venn(176, "LEFT", 1, 1, 0) + _venn(338, "RIGHT", 0, 1, 1) + _venn(500, "FULL", 1, 1, 1))
_crase = dia("A preposição a mais o artigo a formam à", 1000, 170,
  "".join(f'<rect x="{x}" y="22" width="{w}" height="126" rx="20" fill="{c}"/>' + tx(x + w / 2, 92, 64, l, "#fff", 850) + tx(x + w / 2, 128, 20, s, "#fff", 600) for x, w, c, l, s in ((60, 230, "#5a2b0c", "a", "preposição"), (380, 230, "#b3541e", "a", "artigo ou aquele(a)"), (700, 240, "#1c7a57", "à", "crase"))) + tx(335, 104, 60, "+", "#5a2b0c", 800) + tx(655, 104, 60, "=", "#5a2b0c", 800))
_agentes = dia("O titular é o dono dos dados; o controlador decide; o operador executa em nome do controlador; o encarregado faz a ponte com a ANPD", 1000, 210,
  "".join(f'<rect x="{x}" y="30" width="200" height="104" rx="16" fill="{c}"/>' + tx(x + 100, 76, 23, n, "#fff", 800) + tx(x + 100, 108, 18, s, "#fff", 500) for x, n, s, c in ((10, "TITULAR", "dono dos dados", "#12798a"), (270, "CONTROLADOR", "decide", "#073b46"), (530, "OPERADOR", "executa a ordem", "#073b46"), (790, "ANPD", "fiscaliza", "#b77f0c"))) +
  '<path d="M214 82h48M474 82h48" stroke="#b77f0c" stroke-width="6"/><path d="M262 82l-14-10v20zM522 82l-14-10v20z" fill="#b77f0c"/><path d="M110 138v42h780v-42" fill="none" stroke="#12798a" stroke-width="4" stroke-dasharray="9 8"/><rect x="310" y="156" width="380" height="46" rx="23" fill="#e2f1f3" stroke="#12798a" stroke-width="3"/>' + tx(500, 187, 21, "ENCARREGADO: faz a ponte", "#073b46", 750))
_gi = dia("Grupos de implementação em pirâmide: GI1 com 56 medidas, GI2 soma 74 e GI3 soma 23, total de 153", 440, 330,
  '<path d="M220 14L288 108H152z" fill="#b77f0c"/><path d="M146 116H294L362 210H78z" fill="#1d5fbf"/><path d="M72 218H368L430 306H10z" fill="#0b2a5b"/>' + tx(220, 78, 24, "GI3", "#fff", 850) + tx(220, 99, 17, "+23", "#fff", 700) + tx(220, 162, 30, "GI2", "#fff", 850) + tx(220, 192, 20, "+74 medidas", "#fff") + tx(220, 262, 32, "GI1", "#fff", 850) + tx(220, 291, 20, "56 medidas básicas", "#fff"))

V, S, N = "Sim", "Se houver", "Não"
RESUMOS = [
 dict(slug="improbidade-administrativa", assuntos=["Improbidade administrativa"], tema="vinho", kicker="Ética e legislação", t=("Improbidade", "administrativa"), nome="Improbidade administrativa", ic="balanca",
  sub="Lei 8.429/1992, já com as mudanças da Lei 14.230/2021", fonte="Lei 8.429/1992, arts. 1º, 9º a 12 e 23, texto do Planalto. Há trechos em discussão no STF (ADI 7236).",
  b=[faixa("alerta", "<b>Só existe com dolo.</b> É a vontade livre e consciente de alcançar o resultado ilícito. Errar por descuido não é improbidade."),
   cards(card("dinheiro", "Enriquecimento ilícito", "O agente ganha", ["Receber propina", "Usar em obra particular bens ou servidores do órgão"], "<b>Palavra-chave:</b> vantagem indevida", "art. 9º"),
    card("cofre", "Lesão ao erário", "O cofre perde", ["Causar perda patrimonial efetiva e comprovada", "Dispensar licitação indevidamente, com prejuízo real"], "<b>Palavra-chave:</b> prejuízo", "art. 10", "#a3243f"),
    card("livro", "Princípios", "O dever é violado", ["Nepotismo", "Fraudar concurso", "Revelar segredo do cargo"], "<b>Lista fechada:</b> só o que está no artigo", "art. 11", "#8a5a0b")),
   tabela("Sanções que mais caem", ("Sanção", "Art. 9º", "Art. 10", "Art. 11"), ("Perda da função pública", V, V, N), ("Suspensão dos direitos políticos", "Até 14 anos", "Até 12 anos", N), ("Multa civil", "Igual ao que ganhou", "Igual ao dano", "Até 24 vezes a remuneração"), ("Proibição de contratar", "Até 14 anos", "Até 12 anos", "Até 4 anos"), ("Perda dos bens ilícitos", V, S, N))],
  peg=[("Culpa não basta", "A forma culposa saiu da lei em 2021. Falou em negligência, desconfie."), ("Princípio não suspende", "No art. 11 não há suspensão dos direitos políticos nem perda da função."), ("Prescreve em 8 anos", "Conta do fato. Se a infração é permanente, do dia em que ela acaba.")],
  frase="9 enriquece, 10 dá prejuízo, <em>11 fere princípio.</em>"),

 dict(slug="lei-anticorrupcao", assuntos=["Lei Anticorrupção"], tema="vinho", kicker="Ética e legislação", t=("Lei", "Anticorrupção"), nome="Lei Anticorrupção", ic="empresa", sub="Lei 12.846/2013: quando a empresa responde por atos contra a Administração", fonte="Lei 12.846/2013, arts. 1º a 7º, 16, 19 e 25, texto do Planalto.",
  b=[duo(card("empresa", "A empresa", "Responsabilidade objetiva", ["Responde <b>sem precisar provar culpa</b>", "Basta o ato lesivo no interesse ou benefício dela", "Nas esferas administrativa e civil"], "", "arts. 1º e 2º"), card("pessoa", "O dirigente", "Responsabilidade subjetiva", ["Responde <b>na medida da sua culpa</b>", "A punição da empresa não livra a pessoa física", "E a da pessoa não livra a empresa"], "", "art. 3º", "#8a5a0b")),
   fluxo("O caminho", ("Ato lesivo", "Propina, fraude em licitação, laranja, atrapalhar fiscalização (art. 5º)"), ("Processo", "O órgão apura e dá defesa à empresa"), ("Punição", "Multa e publicação da decisão (art. 6º)"), ("Justiça", "Perda de bens, suspensão das atividades e até fechamento (art. 19)")),
   cards(card("dinheiro", "Multa", "0,1% a 20%", "Do <b>faturamento bruto</b> do ano anterior ao processo, sem os tributos. Nunca menor que a vantagem obtida, quando der para estimar.", "", "art. 6º"),
    card("aperto", "Leniência", "Colaborou, reduz", ["Ser a primeira a se manifestar", "Parar a infração", "Admitir e cooperar"], "Reduz a multa em <b>até 2/3</b>", "art. 16", "#a3243f"),
    card("check", "Integridade", "Compliance conta", "Ter programa de integridade de verdade <b>pesa a favor</b> da empresa na hora de definir a punição.", "Não é perdão automático", "art. 7º", "#8a5a0b"))],
  peg=[("Leniência não apaga o dano", "A empresa continua obrigada a reparar o prejuízo por inteiro."), ("Objetiva é para a empresa", "Para os dirigentes, a banca precisa falar em culpabilidade."), ("Prescreve em 5 anos", "Conta da ciência da infração. Na improbidade, são 8 anos do fato.")],
  frase="Empresa responde sem culpa. <em>Dirigente, só com culpa.</em>"),

 dict(slug="regime-disciplinar-servidor", assuntos=["Deveres e proibições do servidor", "Processo administrativo disciplinar", "Responsabilidade do servidor"], tema="vinho", kicker="Lei 8.112/1990", t=("Regime", "disciplinar"), nome="Regime disciplinar do servidor", ic="doc", sub="Deveres, proibições e penalidades do servidor federal, do art. 116 ao 142", fonte="Lei 8.112/1990, arts. 116 a 142, texto do Planalto.",
  b=[numeros("As 6 penalidades (art. 127)", 6, ("1", "Advertência"), ("2", "Suspensão"), ("3", "Demissão"), ("4", "Cassação de aposentadoria ou disponibilidade"), ("5", "Destituição de cargo em comissão"), ("6", "Destituição de função comissionada")),
   tabela("As três que mais caem", ("", "Quando", "Quem aplica", "Prescreve em", "Sai da ficha em"), ("Advertência", "Falta leve. Sempre por escrito", "Chefe da repartição", "180 dias", "3 anos"), ("Suspensão", "Reincidência e faltas médias. Até 90 dias", "Chefe, até 30 dias. Acima disso, autoridade superior", "2 anos", "5 anos"), ("Demissão", "Corrupção, abandono, improbidade e outros casos do art. 132", "No Executivo, o Presidente da República, que pode delegar", "5 anos", "Não sai")),
   cards(card("balanca", "Três esferas", "Civil, penal e administrativa", "São independentes e podem se somar. A absolvição penal só livra na esfera administrativa se <b>negar o fato ou a autoria</b>.", "", "arts. 121 a 126"),
    card("relogio", "Abandono", "Mais de 30 dias", "Falta intencional por mais de 30 dias <b>seguidos</b>.", "<b>Inassiduidade:</b> 60 dias alternados em 12 meses, sem justificativa (art. 139)", "art. 138", "#a3243f"),
    card("dinheiro", "Suspensão em multa", "50% por dia", "Se for bom para o serviço, a suspensão pode virar multa, e o servidor <b>continua trabalhando</b>.", "", "art. 130", "#8a5a0b"))],
  peg=[("Remoção não é pena", "Mudar o servidor de lugar não está entre as seis penalidades."), ("O prazo conta da ciência", "Começa quando o fato fica conhecido, não quando acontece."), ("Falta de provas não basta", "Ser absolvido por falta de provas não impede a punição administrativa.")],
  frase="Prescrição: <em>180 dias, 2 anos, 5 anos.</em>"),

 dict(slug="lgpd", assuntos=["LGPD"], tema="petroleo", kicker="Privacidade", t=("LGPD", "na prova"), nome="LGPD", ic="cadeado", sub="Lei 13.709/2018: quem é quem, quando pode tratar e o que o titular pode pedir", fonte="Lei 13.709/2018, arts. 5º, 6º, 7º, 11, 12, 18, 48, 52 e 55-A, texto do Planalto.",
  b=[_agentes,
   cards(card("pessoa", "Dado pessoal", "Identifica alguém", "Nome, CPF, e-mail, localização. Vale para pessoa natural identificada <b>ou identificável</b>.", "", "art. 5º"), card("alerta", "Sensível", "Pode discriminar", "Saúde, biometria, genética, religião, raça, opinião política, sindicato, vida sexual.", "", "arts. 5º e 11", "#12798a"), card("nao", "Anonimizado", "Não identifica", "Fica <b>fora</b> da lei, salvo se der para reverter com esforços razoáveis.", "", "art. 12", "#8a5a0b")),
   numeros("As 10 bases legais (art. 7º)", 5, ("1", "Consentimento"), ("2", "Obrigação legal ou regulatória"), ("3", "Políticas públicas"), ("4", "Pesquisa"), ("5", "Contrato"), ("6", "Processo judicial, administrativo ou arbitral"), ("7", "Proteção da vida"), ("8", "Tutela da saúde"), ("9", "Legítimo interesse"), ("10", "Proteção do crédito")),
   duo(card("check", "Princípios", "Finalidade, adequação e necessidade", "Mais: livre acesso, qualidade, transparência, segurança, prevenção, não discriminação e prestação de contas.", "", "art. 6º"), card("olho", "O titular pode pedir", "Acesso, correção, eliminação", "Mais: confirmação, portabilidade, informação sobre compartilhamento e revogação do consentimento.", "", "art. 18", "#12798a"))],
  peg=[("Consentimento não é regra", "É uma das dez bases. Nenhuma vale mais que a outra."), ("Operador não decide", "Quem decide é o controlador. O encarregado é o canal de comunicação."), ("Multa tem teto", "Até 2% do faturamento no Brasil, com limite de R$ 50 milhões por infração.")],
  frase="Controlador decide, <em>operador executa.</em>"),

 dict(slug="ppsi", assuntos=["PPSI"], tema="azul", kicker="Governança e normas", t=("PPSI", "2.0"), nome="PPSI, o programa de privacidade e segurança do governo", ic="escudo", sub="Programa de Privacidade e Segurança da Informação, do Ministério da Gestão (MGI)", fonte="Guia do Framework do PPSI 2.0, versão de 11/06/2026, e Portaria SGD/MGI 9.511/2025. O edital cita o PPSI sem dizer a versão.",
  b=[faixa("alvo", "<b>Para que serve:</b> elevar a maturidade dos órgãos federais em privacidade e segurança, com uma lista de controles e medidas para diagnosticar, planejar e melhorar."),
   cards(card("predio", "Base", "Controle 0", ["Estrutura de governança", "Instrumentos fundamentais"], "<b>17 medidas</b>"), card("escudo", "Segurança", "Controles 1 a 18", ["Inventário, acesso, backup, incidentes, testes", "Vem do <b>CIS Controls v8.1</b>"], "<b>153 medidas</b>", "", "#1d5fbf"), card("cadeado", "Privacidade", "Controles 19 a 25", ["Registro, titulares, contratos, compartilhamento", "Vem da <b>LGPD e da ANPD</b>"], "<b>7 controles</b>", "", "#8a5a0b")),
   duo(_gi, card("pessoas", "Quem faz parte", "", ["<b>Alta administração:</b> dá apoio e recursos", "<b>Gestor de segurança da informação</b>", "<b>Encarregado:</b> cuida dos dados pessoais", "<b>Gestor de TIC</b>", "<b>Responsável pela integridade</b>", "<b>ETIR:</b> equipe que trata incidentes"], "Cada grupo de implementação <b>inclui os anteriores</b>. O GI1 é a “higiene cibernética”."), "0.85fr 1fr"),
   fluxo("O ciclo de melhoria", ("Diagnosticar", "Medir o que já existe"), ("Achar lacunas", "Comparar com as medidas"), ("Planejar", "Priorizar pelo risco"), ("Implementar", "Executar as medidas"), ("Acompanhar", "Medir de novo"))],
  peg=[("Não é só segurança", "O programa junta privacidade e segurança. Não corte nenhuma das duas."), ("GI é cumulativo", "Quem está no GI2 também cumpre o GI1."), ("Encarregado não é o gestor", "Um cuida de dados pessoais. O outro, da segurança da informação.")],
  frase="Base sustenta, <em>CIS protege, LGPD respeita.</em>"),

 dict(slug="gestao-de-riscos-de-seguranca", assuntos=["Gestão de riscos de segurança"], tema="petroleo", kicker="Segurança da informação", t=("Gestão", "de riscos"), nome="Gestão de riscos de segurança", ic="alerta", sub="Do ativo ao tratamento: a lógica que resolve a maioria das questões", fonte="Conceitos de NIST SP 800-30 e da família ISO 31000 e ISO/IEC 27005. A matriz é um exemplo: cada órgão define a sua.",
  b=[fluxo("O processo", ("Contexto", "O que proteger e quanto risco aceitar"), ("Identificar", "Ativos, ameaças e vulnerabilidades"), ("Analisar", "Probabilidade e impacto"), ("Avaliar", "Comparar com o limite e priorizar"), ("Tratar", "Escolher a resposta")),
   duo(_matriz, card("livro", "Quatro palavras", "", ["<b>Ativo:</b> o que tem valor. Um banco de dados.", "<b>Ameaça:</b> o que pode causar dano. Um invasor.", "<b>Vulnerabilidade:</b> a fraqueza. Sistema sem correção.", "<b>Risco:</b> a chance de a ameaça explorar a fraqueza e causar impacto."], "<b>Risco</b> combina probabilidade e impacto")),
   cards(card("escudo", "Mitigar", "Reduzir", "Aplicar correção, MFA, backup."), card("nao", "Evitar", "Desistir", "Não fazer a atividade arriscada.", cor="#12798a"), card("aperto", "Compartilhar", "Dividir", "Seguro ou contrato com terceiro.", cor="#8a5a0b"), card("check", "Aceitar", "Assumir", "Decisão formal, dentro do limite.", cor="#3d4a63")),
   faixa("relogio", "<b>Risco inerente</b> é o que existe antes dos controles. <b>Risco residual</b> é o que sobra depois deles. <b>Apetite</b> é quanto a organização topa correr.")],
  peg=[("Ameaça não é fraqueza", "O invasor é ameaça. A senha fraca é vulnerabilidade."), ("Transferir não livra", "O seguro paga a perda, mas a responsabilidade continua sua."), ("Residual não é zero", "Controle reduz o risco. Quase nunca acaba com ele.")],
  frase="Ameaça explora, <em>vulnerabilidade permite.</em>"),

 dict(slug="backup-e-continuidade", assuntos=["Backup e continuidade"], tema="azul", kicker="Segurança da informação", t=("Backup e", "continuidade"), nome="Backup e continuidade de negócios", ic="volta", sub="BIA, RPO, RTO e os três tipos de cópia, sem confundir", fonte="Conceitos de NIST SP 800-34. A regra 3-2-1 é prática de mercado.",
  b=[_rpo,
   tabela("Tipos de backup", ("", "O que copia", "Para restaurar, precisa de", "Espaço e tempo de cópia"), ("Completo", "Tudo", "Só ele", "Maior"), ("Diferencial", "O que mudou desde o último <b>completo</b>", "Completo + último diferencial", "Cresce a cada dia"), ("Incremental", "O que mudou desde o último <b>backup de qualquer tipo</b>", "Completo + todos os incrementais, em ordem", "Menor")),
   cards(card("grafico", "BIA", "O que não pode parar", "Mede o impacto da parada e define RTO e RPO de cada processo.", "Vem <b>antes</b> dos planos"), card("doc", "PCN", "Manter o negócio", "Plano de continuidade: como seguir funcionando durante a crise.", "Foco no <b>negócio</b>", cor="#1d5fbf"), card("volta", "PRD", "Religar a TI", "Plano de recuperação de desastres: como trazer os sistemas de volta.", "Foco na <b>tecnologia</b>", cor="#8a5a0b")),
   duo(card("banco", "Regra 3-2-1", "3 cópias, 2 mídias, 1 fora", "Contra ransomware, uma cópia deve ficar isolada ou imutável."), card("predio", "Local alternativo", "Quente, morno ou frio", "Quente volta rápido e custa mais. Frio só tem o espaço e demora mais.", cor="#1d5fbf"))],
  peg=[("RPO é dado, RTO é tempo", "RPO de 1 hora: perco até 1 hora de dados. RTO de 1 hora: volto em até 1 hora."), ("Diferencial ou incremental", "O diferencial olha para o último completo. O incremental, para o último backup."), ("Sem teste, não é garantia", "Backup só vale depois de restaurado em teste.")],
  frase="RPO olha para trás. <em>RTO olha para a frente.</em>"),

 dict(slug="triade-cid-e-autenticacao", assuntos=["Confidencialidade, integridade e disponibilidade", "Autenticação"], tema="azul", kicker="Segurança da informação", t=("Tríade CID", "e autenticação"), nome="Tríade CID e autenticação", ic="cadeado", sub="Os três pilares da segurança e as formas de provar quem você é", fonte="Conceitos de NIST SP 800-12, NIST SP 800-63-4 e Cartilha do CERT.br.",
  b=[duo(_cid, "<div class=p-col>" + tabela("Quem quebra, quem protege", ("Pilar", "Ataque típico", "Proteção"), ("Confidencialidade", "Vazamento, espionagem", "Criptografia, controle de acesso"), ("Integridade", "Alteração indevida", "Hash, assinatura digital"), ("Disponibilidade", "DDoS, ransomware", "Backup, redundância")) + cards(card("check", "Autenticidade", "Foi ele mesmo", "Garante a origem da informação."), card("doc", "Não repúdio", "Não dá para negar", "O autor não consegue negar o que fez. A <b>assinatura digital</b> garante.", cor="#1d5fbf")) + "</div>", "0.72fr 1fr"),
   fluxo("Do login ao registro", ("Identificação", "Quem é você? O usuário"), ("Autenticação", "Prove. Senha, biometria"), ("Autorização", "O que você pode fazer"), ("Auditoria", "O que você fez")),
   cards(card("lampada", "Algo que sabe", "Senha, PIN", "O mais fácil de roubar."), card("chave", "Algo que tem", "Celular, token", "Código, aplicativo ou chave física.", cor="#1d5fbf"), card("pessoa", "Algo que é", "Biometria", "Digital, rosto, íris.", cor="#8a5a0b"))],
  peg=[("Duas senhas não são MFA", "Multifator exige fatores de tipos diferentes."), ("Autenticar não é autorizar", "Primeiro provo quem sou. Depois vejo o que posso."), ("Hash não esconde", "Hash confere integridade. Quem dá sigilo é a criptografia.")],
  frase="Ver, <em>confiar</em> e acessar: C, I e D."),

 dict(slug="sql", assuntos=["SQL"], tema="verde", kicker="Banco de dados", t=("SQL", "sem susto"), nome="SQL", ic="banco", sub="A ordem em que o banco executa a consulta explica quase todas as pegadinhas", fonte="Padrão SQL, conferido na documentação do PostgreSQL. Detalhes podem mudar conforme o banco.",
  b=[fluxo("Ordem lógica de execução", ("1. FROM", "Tabelas e junções"), ("2. WHERE", "Filtra linhas"), ("3. GROUP BY", "Forma grupos"), ("4. HAVING", "Filtra grupos"), ("5. SELECT", "Escolhe colunas"), ("6. ORDER BY", "Ordena")),
   duo(card("alvo", "WHERE", "Antes de agrupar", "Filtra <b>linhas</b>. Não aceita COUNT, SUM, AVG.", "WHERE salario &gt; 5000"), card("grafico", "HAVING", "Depois de agrupar", "Filtra <b>grupos</b>. Aceita função de agregação.", "HAVING COUNT(*) &gt; 10", cor="#1c7a57")),
   _sec("Junções", _joins),
   tabela("As famílias de comandos", ("", "Para que serve", "Comandos"), ("DDL", "Define a estrutura", "CREATE, ALTER, DROP, TRUNCATE"), ("DML", "Muda os dados", "INSERT, UPDATE, DELETE"), ("DQL", "Consulta", "SELECT"), ("DCL", "Dá e tira permissão", "GRANT, REVOKE")),
   faixa("nao", "<b>NULL não é zero nem vazio: é desconhecido.</b> Use IS NULL. A comparação “= NULL” nunca é verdadeira.")],
  peg=[("COUNT(*) conta tudo", "COUNT(coluna) ignora os nulos daquela coluna."), ("DELETE, TRUNCATE, DROP", "DELETE apaga linhas, com ou sem filtro. TRUNCATE esvazia. DROP remove a tabela."), ("UPDATE sem WHERE", "Altera todas as linhas da tabela.")],
  frase="WHERE filtra linha, <em>HAVING filtra grupo.</em>"),

 dict(slug="metricas-de-classificacao", assuntos=["Métricas de modelos"], tema="roxo", kicker="Aprendizado de máquina", t=("Matriz de", "confusão"), nome="Matriz de confusão e métricas de classificação", ic="grafico", sub="Acurácia, precisão, revocação, especificidade e F1 com um exemplo só", fonte="Definições conferidas na documentação do scikit-learn. Números de exemplo criados para este resumo.",
  b=[duo(_conf, card("lampada", "Como ler", "", ["<b>Positivo ou negativo</b> é o que o modelo previu", "<b>Verdadeiro ou falso</b> diz se ele acertou", "<b>FP</b> é o alarme falso, o erro tipo I", "<b>FN</b> é o caso que passou, o erro tipo II"], "V = verdadeiro, F = falso, P = positivo, N = negativo"), "1.1fr 1fr"),
   tabela("As contas", ("Métrica", "Pergunta", "Fórmula", "No exemplo"), ("Acurácia", "Quanto acertou no total?", "(VP + VN) / total", "170/200 = 85%"), ("Precisão", "Dos que previu sim, quantos eram?", "VP / (VP + FP)", "40/50 = 80%"), ("Revocação", "Dos que eram sim, quantos achou?", "VP / (VP + FN)", "40/60 = 66,7%"), ("Especificidade", "Dos que eram não, quantos acertou?", "VN / (VN + FP)", "130/140 = 92,9%"), ("F1", "Qual o equilíbrio das duas?", "2 × P × R / (P + R)", "72,7%")),
   duo(card("alerta", "Priorize a revocação", "Deixar passar é grave", "Fraude, doença, invasão. O problema é o <b>falso negativo</b>."), card("alvo", "Priorize a precisão", "Alarme falso é caro", "Filtro de spam que esconde e-mail importante. O problema é o <b>falso positivo</b>.", cor="#6b3fb0"))],
  peg=[("Acurácia engana", "Com 99% de casos “não”, chutar sempre “não” dá 99% e não acha nada."), ("Revocação tem apelidos", "Sensibilidade, recall e taxa de verdadeiros positivos são a mesma coisa."), ("F1 não é média simples", "É média harmônica: cai muito se uma das duas for baixa.")],
  frase="Precisão olha o previsto. <em>Revocação olha o real.</em>"),

 dict(slug="estagios-da-despesa", assuntos=["Empenho, liquidação e pagamento", "Restos a pagar"], tema="verde", kicker="Orçamento público", t=("Empenho, liquidação", "e pagamento"), nome="Empenho, liquidação e pagamento", ic="dinheiro", sub="Os estágios da despesa pública na Lei 4.320/1964", fonte="Lei 4.320/1964, arts. 36, 37 e 58 a 65, texto do Planalto.",
  b=[cards(card("doc", "1. Empenho", "Reserva", ["Cria a obrigação de pagamento", "Não pode passar do crédito disponível", "Gera a <b>nota de empenho</b>"], "Pergunta: <b>tem orçamento?</b>", "art. 58"), card("check", "2. Liquidação", "Confere", ["Verifica o direito do credor", "Confere o que, quanto e a quem pagar", "Usa contrato, empenho e prova da entrega"], "Pergunta: <b>foi entregue?</b>", "art. 63", "#1c7a57"), card("dinheiro", "3. Pagamento", "Paga", ["Só depois da liquidação", "Precisa da <b>ordem de pagamento</b> da autoridade"], "Pergunta: <b>pode pagar?</b>", "arts. 62 a 65", "#8a5a0b")),
   tabela("Tipos de empenho", ("", "Quando usar", "Exemplo"), ("Ordinário", "Valor certo, pago de uma vez", "Compra de 10 cadeiras"), ("Estimativo", "Valor que não dá para saber antes", "Conta de luz"), ("Global", "Valor certo, pago em parcelas", "Contrato de aluguel")),
   _sec("Virou o ano e não pagou? Restos a pagar", duo(card("check", "Processados", "Empenhou e liquidou", "O serviço foi entregue e conferido. Falta só pagar."), card("relogio", "Não processados", "Só empenhou", "Falta a liquidação, isto é, comprovar a entrega.", cor="#1c7a57"))),
   faixa("volta", "<b>Despesa de exercícios anteriores</b> é diferente: é dívida de ano já encerrado, não processada na época certa ou reconhecida depois. É paga com dotação específica do orçamento atual (art. 37).")],
  peg=[("Empenho prévio é obrigatório", "A lei pode dispensar a <b>nota</b> de empenho. Nunca o empenho."), ("Liquidar não é pagar", "No orçamento, liquidar é conferir o direito do credor."), ("Data-chave: 31/12", "Empenhada e não paga até essa data, vira restos a pagar.")],
  frase="Empenha, confere <em>e só então paga.</em>"),

 dict(slug="crase", assuntos=["Crase"], tema="terra", kicker="Língua portuguesa", t=("Crase", "em um minuto"), nome="Crase", ic="letra", sub="A soma de dois “as”. Se falta um deles, não tem crase", fonte="Norma-padrão, conforme o Manual de Redação da Presidência da República. Exemplos criados para este resumo.",
  b=[_crase,
   cards(card("check", "Use", "", ["<b>Palavra feminina com artigo:</b> Fui à reunião", "<b>Horas exatas:</b> A prova começa às 8h", "<b>Locuções femininas:</b> às pressas, à vista, à medida que", "<b>Àquele, àquela, àquilo:</b> Refiro-me àquele edital"], cor="#1c7a57"),
    card("nao", "Não use", "", ["<b>Antes de masculino:</b> a prazo, a pé", "<b>Antes de verbo:</b> a partir, a estudar", "<b>Antes de você e ela:</b> Entreguei a você", "<b>“A” no singular + plural:</b> a pessoas", "<b>Palavras repetidas:</b> dia a dia"], cor="#a3243f")),
   cards(card("volta", "Facultativa", "Tanto faz", ["Possessivo feminino singular: a/à minha chefe", "Nome próprio feminino: a/à Ana", "Depois de até: até a/à sala"]), card("lampada", "Truque do masculino", "Virou “ao”? Tem crase", ["Fui <b>ao</b> curso: fui <b>à</b> aula", "Li <b>o</b> edital: li <b>a</b> lei"], cor="#b3541e"), card("seta", "Truque da viagem", "Volto da? Crase no a", ["Volto <b>da</b> Bahia: vou <b>à</b> Bahia", "Volto <b>de</b> Brasília: vou <b>a</b> Brasília"], cor="#8a5a0b"))],
  peg=[("O plural entrega", "“Refiro-me a questões”, sem crase. “Refiro-me às questões”, com artigo, tem."), ("Distância", "Sem medida, sem crase: a distância. Com medida: à distância de 10 metros."), ("Tirar a crase muda", "“Pagou a prestação” e “pagou à prestação” dizem coisas diferentes.")],
  frase="Trocou pelo masculino e deu “ao”? <em>Crase.</em>"),
]

# ---------- infográficos escritos em texto (pasta infograficos/)
"""Formato, uma informação por linha e campos separados por " | ":
= slug | tema | ícone | matéria | título | título em dourado | nome completo
s subtítulo        a assunto; assunto        f fonte ("C" = conceitos da área, "P" = norma-padrão)        @ data da conferência, se não for a geral (CONFERIDO); com ~ na frente (@ ~31/12/2026) sai 'Escrito em': use quando a fonte não foi relida
! ícone | destaque                      c ícone | título | frase | item; item | rodapé   (linhas "c" seguidas formam uma fileira)
t título | coluna | coluna              > título (passo a passo)      # título | quantos por linha      as linhas "- a | b" abaixo são o conteúdo
d tipo | item | item (diagramas.py)     & junta os dois blocos seguintes lado a lado; ~ antes do bloco: só na página, fora da imagem
p título | texto (três pegadinhas)      r frase final, com a parte em dourado depois de " // " """
import glob, os
import diagramas as DG
FONTES = {"C": "Conceitos consagrados da área. Exemplos criados para este infográfico.", "P": "Norma-padrão da língua portuguesa. Exemplos criados para este infográfico."}
_COR = {"vinho": ("#a3243f", "#8a5a0b", "#3d4a63"), "azul": ("#1d5fbf", "#8a5a0b", "#3d4a63"), "verde": ("#1c7a57", "#8a5a0b", "#3d4a63"), "roxo": ("#6b3fb0", "#8a5a0b", "#3d4a63"), "petroleo": ("#12798a", "#8a5a0b", "#3d4a63"), "terra": ("#b3541e", "#8a5a0b", "#3d4a63")}
def _ler(arq):
    saida, r, blocos = [], None, []
    def fecha():
        if not r: return
        b, i, pronto, so_pag = blocos, 0, [], None
        while i < len(b):
            k, h, its = b[i]
            if k == "c":
                n = i
                while n < len(b) and b[n][0] == "c": n += 1
                fila = [x[1] for x in b[i:n]]; cs = []
                for j, x in enumerate(fila):
                    x = (x + [""] * 5)[:5]; assert x[0] in I, (arq, r["slug"], "ícone", x[0])
                    li = [q.strip() for q in x[3].split(";") if q.strip()]
                    cs.append(card(x[0], x[1], x[2], li if len(li) > 1 else x[3], x[4], "", "" if j % 4 == 0 else _COR[r["tema"]][j % 4 - 1]))
                pronto.append(cards(*cs, n=2 if len(cs) == 4 and not any(len(x) > 4 and len(x[3]) < 60 for x in fila) else None)); i = n
                if so_pag == len(pronto) - 1: pronto[-1] = f'<div class="so-pagina">{pronto[-1]}</div>'; so_pag = None
                continue
            if k == "~": so_pag = len(pronto); i += 1; continue
            if k == "&": pronto.append("&")
            elif k == "!": pronto.append(faixa(h[0], h[1]))
            elif k == "t": pronto.append(tabela(h[0], h[1:], *its)); assert all(len(x) == len(h) - 1 for x in its), (r["slug"], h, [len(x) for x in its])
            elif k == ">": pronto.append(fluxo(h[0], *[(x + [""])[:2] for x in its]))
            elif k == "#": pronto.append(numeros(h[0], h[1], *[(x + [""])[:2] for x in its]))
            elif k == "d": pronto.append(DG.TIPOS[h[0]](*h[1:]))
            i += 1
            if so_pag == len(pronto) - 1: pronto[-1] = f'<div class="so-pagina">{pronto[-1]}</div>'; so_pag = None
        fim = []
        while pronto:
            x = pronto.pop(0)
            if x == "&": y, z = pronto.pop(0), pronto.pop(0); x = duo(y, z)
            fim.append(x)
        r["b"] = fim; assert len(r["peg"]) == 3 and fim and r["assuntos"] and r["frase"], (arq, r["slug"])
        saida.append(r)
    for n, l in enumerate(open(arq, encoding="utf-8"), 1):
        l = l.rstrip("\n")
        if not l.strip(): continue
        k, v = l[0], l[2:]; h = [x.strip() for x in re.split(r"\s\|(?=\s|$)", " " + v)]
        try:
            if k == "=":
                fecha(); blocos = []; r = dict(slug=h[0], tema=h[1], ic=h[2], kicker=h[3], t=(h[4], h[5]), nome=h[6], sub="", assuntos=[], fonte="", peg=[], frase="", novo=True); assert h[1] in _COR and h[2] in I
            elif k == "s": r["sub"] = v
            elif k == "a": r["assuntos"] = [x.strip() for x in v.split(";")]
            elif k == "f": r["fonte"] = FONTES.get(v, v)
            elif k == "@": r["data"] = v
            elif k == "p": r["peg"].append((h[0], h[1]))
            elif k == "r": a, _, b = v.partition(" // "); r["frase"] = f"{a} <em>{b}</em>"
            elif k == "-": blocos[-1][2].append(h)
            else: assert k in "!ct>#d&~", k; blocos.append((k, v.split(" | ") if k == "d" and h[0] == "codigo" else h, []))
        except Exception as x: raise SystemExit(f"{arq}, linha {n}: {l}\n{x!r}")
    fecha(); return saida
for _q in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), "infograficos", "*.txt"))): RESUMOS += _ler(_q)
assert len({r["slug"] for r in RESUMOS}) == len(RESUMOS), "slug repetido"
from temas import TODOS as _TODOS
_err = [(r["slug"], a) for r in RESUMOS for a in r["assuntos"] if a not in _TODOS]; assert not _err, _err
_T = [(re.compile(r["topicos"]), r) for r in RESUMOS if r.get("topicos")]
POR = {}
for _r in RESUMOS:
    for _a in _r["assuntos"]: POR.setdefault(_a, []).append(_r)
def resumos_do_topico(texto, assuntos):
    r = [x for rx, x in _T if rx.search(limpo(texto))]
    for a in assuntos: r += [x for x in POR.get(a, []) if x not in r]
    return r[:3]
def titulo(r): return f"{r['t'][0]} {r['t'][1]}"
def poster(r, img=False):
    peg = "".join(f"<li><b>{a}</b>{b}</li>" for a, b in r["peg"])
    return f"""<article class="pst t-{r['tema']}{' img' if img else ''}">
      <header class="p-cab"><div><span class="p-k">{r['kicker']}</span><h2 class="tt">{r['t'][0]} <em>{r['t'][1]}</em></h2><p>{r['sub']}</p></div><div class="p-selo">{I[r['ic']]}</div></header>
      <div class="p-cor">{''.join(r['b'])}<section class="p-peg"><h3 class="tt">{I['alerta']}Pegadinhas de prova</h3><ol>{peg}</ol></section></div>
      <div class="p-pe">{I['lampada']}<p class="tt">{r['frase']}</p><small><b>@raphaelbarretopro</b>raphaelbarreto.com.br</small></div><p class="p-fonte">Fonte: {r['fonte']} {"Escrito" if r["fonte"] in FONTES.values() or r.get("data", "").startswith("~") else "Conferido"} em {r.get("data", CONFERIDO).lstrip("~")}.</p>
    </article>"""
def corpo_resumo(r, refs, onde):
    fontes = "".join(f'<a class="btn btn-ghost" href="{u}" target="_blank" rel="noopener">{e(n)} ↗</a>' for n, u, _ in refs if u)
    return f"""
  <main id="topo">
    <section class="hero hero-guide">
      <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a><span>/</span><a href="/resumos/">Infográficos</a><span>/</span><b>{e(r['nome'])}</b></nav>
      <h1>Infográfico: <span class="grad">{e(r['nome'])}</span></h1>
    </section>
    <div class="rs-w">
      <div class="rs-barra"><a class="btn btn-primary" id="rsVolta" href="/concursos/" hidden>← Voltar ao painel</a><a class="btn btn-ghost" id="rsQ" hidden href="/questoes/?temas={'%7C'.join(_u(a) for a in r['assuntos'])}">Resolver questões</a><a class="btn btn-ghost" href="/assets/resumos/{r['slug']}.jpg" download="infografico-{r['slug']}.jpg">Baixar imagem</a></div>
      {poster(r)}
      <div class="rs-barra" style="margin:18px 0 0">{fontes}</div>
      <p class="rs-nota">O infográfico ajuda a revisar, mas não substitui a fonte. Achou um erro? <a href="https://www.instagram.com/raphaelbarretopro/" target="_blank" rel="noopener">Fale comigo no Instagram</a>.</p>
    </div>
    <script>(()=>{{const q=new URLSearchParams(location.search),p=q.get("painel")||"",t=q.get("topico")||"";if(/^[a-z0-9-]+\\/[a-z0-9-]+$/.test(p)){{const ok=/^[0-9a-f]{{8}}\\d*$/.test(t),v=document.getElementById("rsVolta"),r=document.getElementById("rsQ");v.href="/concursos/"+p+"/"+(ok?"?t="+t:"");v.hidden=false;r.href+="&painel="+p+(ok?"&topico="+t:"")+(/^[A-Za-zÀ-ú ]+$/.test(q.get("banca")||"")?"&banca="+encodeURIComponent(q.get("banca")):"")}}
      // O botão de questões só aparece se já houver questão do assunto (e da banca, para quem veio do painel)
      const A={json.dumps(r["assuntos"], ensure_ascii=False)},b=q.get("painel")&&q.get("banca");addEventListener("rb:pronto",()=>window.CONTA&&CONTA.rpc("questoes_indice").then(l=>{{const n=l.filter(x=>(x.situacao||"valida")==="valida"&&(x.assuntos||[x.assunto]).some(a=>A.includes(a))&&(!b||x.banca===b)).length;if(n){{const e=document.getElementById("rsQ");e.hidden=false;e.textContent="Resolver "+n+(n>1?" questões":" questão")}}}}).catch(()=>{{}}))}})()</script>
  </main>"""
def _u(s):
    from urllib.parse import quote
    return quote(s)
def corpo_lista():
    grupos = {}
    for r in sorted(RESUMOS, key=lambda r: limpo(r["nome"])): grupos.setdefault(r["kicker"], []).append(r)
    c = "".join(f'<section class="ed-sec"><h2>{e(g)} <small>({len(l)})</small></h2><div class="ed-links">' + "".join(f'<a class="olink" href="/resumos/{r["slug"]}/"><b>{e(r["nome"])}</b><span>Ver →</span></a>' for r in l) + "</div></section>" for g, l in sorted(grupos.items(), key=lambda x: limpo(x[0])))
    return f"""
  <main id="topo">
    <section class="hero hero-guide"><nav class="crumbs" aria-label="Você está em"><a href="/">Início</a><span>/</span><b>Infográficos</b></nav>
      <h1>Infográficos <span class="grad">para concursos</span></h1><p class="lead">São {len(RESUMOS)} assuntos, cada um com exemplos e pegadinhas de prova. Leia aqui ou baixe a imagem. Eles também estão em cada tópico dos editais analisados.</p>
      <div class="cta-row"><a class="btn btn-primary" href="/concursos/">Ver os editais</a></div></section>
    <div class="ed-w">{c}</div>
  </main>"""
