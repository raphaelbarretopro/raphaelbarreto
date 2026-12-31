"""Diagramas dos infográficos. Cada função recebe os itens já separados e devolve SVG. "/" quebra a linha do rótulo; ":" separa rótulo e legenda."""
import math
from html import escape as e
PAL = ["var(--c)", "var(--c2)", "#8a5a0b", "#3d4a63", "#1c7a57", "#a3243f", "#6b3fb0", "#12798a"]
INK, CZ, OURO = "#14213d", "#3d4a63", "#e0a526"
def tx(x, y, s, t, cor=INK, p=600, a="middle"):
    ls = t.split("/"); y0 = y - (len(ls) - 1) * s * .56
    return "".join(f'<text x="{x:.0f}" y="{y0 + i * s * 1.12:.0f}" font-size="{s}" style="fill:{cor}" font-weight="{p}" text-anchor="{a}">{e(l.strip())}</text>' for i, l in enumerate(ls))
def cx(rot, w, h, x): return f'<div class="p-dia{" larga" if w >= 1000 else ""}"><svg viewBox="0 0 {w} {h}" role="img" aria-label="{e(rot)}">{x}</svg></div>'
def rt(x, y, w, h, c, r=14, extra=""): return f'<rect x="{x:.0f}" y="{y:.0f}" width="{w:.0f}" height="{h:.0f}" rx="{r}" style="fill:{c}" {extra}/>'
def par(i): a, _, b = i.partition(":"); return a.strip(), b.strip()
def cab(t, w): return max(13, min(24, int(w / max(4, max(len(l) for l in t.split("/"))) * 1.72)))

def ciclo(*it):
    n, x = len(it), '<circle cx="260" cy="205" r="140" fill="none" style="stroke:#e0a526" stroke-width="10" stroke-dasharray="22 12"/>'
    for i, t in enumerate(it):
        g = -math.pi / 2 + 2 * math.pi * i / n; a, b = 260 + 150 * math.cos(g), 205 + 145 * math.sin(g)
        x += f'<circle cx="{a:.0f}" cy="{b:.0f}" r="63" style="fill:{PAL[i % 4]}" stroke="#fff" stroke-width="5"/>' + tx(a, b + 6, max(16, cab(t, 118)), t, "#fff", 750)
    return cx("Ciclo: " + ", ".join(it), 520, 415, x)
def piramide(*it):
    n, h, x = len(it), 330 / len(it), ""
    for i, t in enumerate(it):
        a, b = par(t); y = 14 + i * h; t0, t1 = 84 + i * h * .47, 84 + (i + 1) * h * .47
        x += f'<path d="M{250 - t0:.0f} {y:.0f}H{250 + t0:.0f}L{250 + t1:.0f} {y + h - 7:.0f}H{250 - t1:.0f}z" style="fill:{PAL[i % 4]}"/>' + tx(250, y + h / 2 + (0 if b else 5), min(23, cab(a, t0 + t1 - 16)), a, "#fff", 800) + (tx(250, y + h / 2 + 20, 15, b, "#fff", 500) if b else "")
    return cx("Pirâmide, do topo à base: " + ", ".join(it), 500, 352, x)
def camadas(*it):
    h, x = 330 / len(it), ""
    for i, t in enumerate(it): a, b = par(t); x += rt(20, 12 + i * h, 460, h - 9, PAL[i % 4]) + tx(250, 12 + i * h + h / 2 + (-4 if b else 3), min(24, cab(a, 440)), a, "#fff", 800) + (tx(250, 12 + i * h + h / 2 + 19, min(17, cab(b, 440)), b, "#fff", 500) if b else "")
    return cx("Camadas: " + ", ".join(it), 500, 350, x)
def linha(*it):
    n = len(it); p = 900 / max(1, n - 1); x = '<path d="M50 60H950" stroke="#e0a526" stroke-width="8" stroke-linecap="round"/>'
    for i, t in enumerate(it): a, b = par(t); c = 50 + i * p; an = "start" if i == 0 else "end" if i == n - 1 else "middle"; q = 14 if i == 0 else 986 if i == n - 1 else c; x += f'<circle cx="{c:.0f}" cy="60" r="24" style="fill:{PAL[i % 4]}" stroke="#fff" stroke-width="5"/>' + tx(c, 68, 22, str(i + 1), "#fff", 800) + tx(q, 116 + (12 if "/" in a else 0), 22, a, INK, 750, an) + tx(q, 148 + (22 if "/" in a else 0) + (8 if "/" in b else 0), 17, b, CZ, 500, an)
    return cx("Linha do tempo: " + ", ".join(it), 1000, 188, x)
def hub(c, *it):
    n = len(it); m = (n + 1) // 2; x = ""; H = max(m * 78, 200)
    for lado, ls in ((0, it[:m]), (1, it[m:])):
        for i, t in enumerate(ls):
            a, b = par(t); y = (H / len(ls)) * (i + .5) + 10; X = 20 if not lado else 640
            x += f'<path d="M500 {H / 2 + 10:.0f}L{360 if not lado else 640} {y:.0f}" stroke="#e0a526" stroke-width="5"/>' + rt(X, y - 33, 340, 66, PAL[(i + lado) % 4 if lado else i % 4]) + tx(X + 170, y + (-2 if b else 7), min(22, cab(a, 320)), a, "#fff", 800) + (tx(X + 170, y + 21, min(17, cab(b, 330)), b, "#fff", 500) if b else "")
    return cx(f"{c}: " + ", ".join(it), 1000, H + 20, x + f'<circle cx="500" cy="{H / 2 + 10:.0f}" r="92" style="fill:#fff6df" stroke="#e0a526" stroke-width="7"/>' + tx(500, H / 2 + 18, min(25, cab(c, 160)), c, INK, 850))
def venn(a, m, b):
    return cx(f"{a}, {b} e, em comum, {m}", 500, 330, '<circle cx="180" cy="160" r="145" style="fill:var(--c2)" opacity=".85"/><circle cx="320" cy="160" r="145" fill="#e0a526" opacity=".85"/>' + tx(108, 165, 20, a, "#fff", 800) + tx(392, 165, 20, b, INK, 800) + tx(250, 165, 19, m, "#fff", 800))
def barras(*it):
    v = [(par(t)[0], float(par(t)[1].split("=")[0]), par(t)[1].partition("=")[2]) for t in it]; mx = max(b for _, b, _ in v); w = 460 / len(v); x = '<path d="M20 290H480" stroke="#3d4a63" stroke-width="4"/>'
    for i, (a, b, r) in enumerate(v): h = 235 * b / mx; x += rt(20 + i * w + w * .14, 288 - h, w * .72, h, PAL[i % 4], 8) + tx(20 + (i + .5) * w, 278 - h, 21, r or f"{b:g}", INK, 800) + tx(20 + (i + .5) * w, 322 + (6 if "/" in a else 0), min(19, cab(a, w)), a, CZ, 650)
    return cx("Barras: " + ", ".join(it), 500, 350, x)
def curva(f, a, b, x0, x1, base, alt, n=80): return " ".join(f"{x0 + (x1 - x0) * i / n:.1f},{base - alt * f(a + (b - a) * i / n):.1f}" for i in range(n + 1))
G = lambda z: math.exp(-z * z / 2)
def normal(*_):
    p = lambda a, b, c: f'<polygon points="{250 + a * 62},260 {curva(G, a, b, 250 + a * 62, 250 + b * 62, 260, 215)} {250 + b * 62},260" style="fill:{c}"/>'
    return cx("Curva normal: 68% dos dados a 1 desvio da média, 95% a 2 e 99,7% a 3", 500, 350, p(-3.4, 3.4, "#d9e3f5") + p(-2, 2, "#9db9e6") + p(-1, 1, "var(--c2)") + '<path d="M30 260H470" stroke="#3d4a63" stroke-width="4"/>' + tx(250, 190, 30, "68%", "#fff", 850) + "".join(tx(250 + i * 62, 284, 17, "média" if i == 0 else f"{i:+d}σ", CZ, 650) for i in range(-3, 4)) + tx(250, 320, 21, "1σ: 68%   2σ: 95%   3σ: 99,7%", INK, 750))
def dispersao(*_):
    P = [(60, 250), (95, 215), (130, 236), (165, 190), (205, 200), (240, 150), (285, 168), (320, 120), (360, 132), (400, 82), (440, 92)]
    return cx("Pontos espalhados e a reta que passa mais perto de todos", 500, 340, '<path d="M40 20V290H480" fill="none" stroke="#3d4a63" stroke-width="4"/>' + "".join(f'<path d="M{a} {b}V{262 - (a - 50) * .47:.0f}" stroke="#a3243f" stroke-width="3" stroke-dasharray="5 4"/><circle cx="{a}" cy="{b}" r="9" style="fill:var(--c2)"/>' for a, b in P) + '<path d="M50 262L460 69" stroke="#e0a526" stroke-width="7"/>' + tx(120, 60, 21, "y = a + b·x", INK, 800) + tx(260, 322, 19, "tracejado = resíduo (erro)", "#a3243f", 700))
def ajuste(*_):
    x = ""
    for i, (t, d, c) in enumerate((("Subajuste", "M20 190L280 90", "#a3243f"), ("Na medida", "M20 210C90 60 190 60 280 150", "#1c7a57"), ("Sobreajuste", "M20 205C35 90 60 200 85 90S125 180 150 70S200 170 220 80S260 180 280 140", "#a3243f"))):
        o = 20 + i * 330; x += f'<g transform="translate({o} 10)"><rect width="300" height="230" rx="14" fill="#f4f6fb"/>' + "".join(f'<circle cx="{a}" cy="{b}" r="7" style="fill:var(--c2)"/>' for a, b in ((30, 190), (60, 130), (90, 105), (125, 90), (155, 82), (190, 92), (220, 100), (250, 125), (272, 146))) + f'<path d="{d}" fill="none" stroke="{c}" stroke-width="6"/></g>' + tx(o + 150, 272, 24, t, INK, 800) + tx(o + 150, 300, 18, ("simples demais", "aprende o padrão", "decora os dados")[i], CZ, 500)
    return cx("Três ajustes: simples demais, na medida e decorado", 1000, 315, x)
def kfold(*_):
    x = ""
    for i in range(5): x += tx(80, 38 + i * 44, 18, f"Rodada {i + 1}", CZ, 650) + "".join(rt(160 + j * 66, 14 + i * 44, 60, 36, "#e0a526" if i == j else "var(--c2)", 7) for j in range(5))
    return cx("Validação cruzada com 5 partes: em cada rodada, uma parte diferente testa", 500, 290, x + rt(160, 246, 24, 24, "var(--c2)", 5) + tx(192, 265, 18, "treina", INK, 700, "start") + rt(290, 246, 24, 24, "#e0a526", 5) + tx(322, 265, 18, "avalia", INK, 700, "start"))
def abc(*_):
    return cx("Curva ABC: poucos itens concentram a maior parte do valor", 500, 340, rt(50, 20, 84, 260, "#cfe0f7", 0) + rt(134, 20, 126, 260, "#e6eefb", 0) + rt(260, 20, 210, 260, "#f6f8fd", 0) + '<path d="M50 280C70 110 100 70 134 66S220 38 260 34S400 24 470 21" fill="none" stroke="#e0a526" stroke-width="8"/><path d="M50 15V280H475" fill="none" stroke="#3d4a63" stroke-width="4"/>' + tx(92, 200, 46, "A", "var(--c)", 850) + tx(197, 200, 46, "B", "var(--c)", 850) + tx(365, 200, 46, "C", "var(--c)", 850) + tx(92, 304, 16, "~20% itens", CZ) + tx(197, 304, 16, "~30%", CZ) + tx(365, 304, 16, "~50%", CZ) + tx(92, 328, 16, "~80% valor", INK, 750) + tx(197, 328, 16, "~15%", INK, 750) + tx(365, 328, 16, "~5%", INK, 750))
def estoque(*_):
    return cx("Estoque cai com o uso; no ponto de pedido compra-se, e a entrega chega antes de usar o estoque de segurança", 500, 330, rt(50, 230, 430, 50, "#f6d9d9", 0) + '<path d="M50 15V280H485" fill="none" stroke="#3d4a63" stroke-width="4"/><path d="M50 50L210 230V50L370 230V50L470 162" fill="none" style="stroke:var(--c2)" stroke-width="7"/><path d="M50 150H480" stroke="#e0a526" stroke-width="5" stroke-dasharray="12 8"/>' + tx(265, 262, 18, "estoque de segurança", "#a3243f", 800) + '<path d="M60 304H110" stroke="#e0a526" stroke-width="5" stroke-dasharray="12 8"/>' + tx(120, 310, 18, "ponto de pedido", "#8a5a0b", 800, "start") + tx(480, 310, 19, "tempo →", CZ, 600, "end"))
def sacprice(*_):
    x = ""; tot = 100
    for k, o in ((0, 20), (1, 520)):
        s = 100.; pm = 100 * .1 / (1 - 1.1 ** -5)
        for i in range(5):
            j = s * .1; a = 20 if not k else pm - j; s -= a; X = o + 20 + i * 84; x += rt(X, 225 - a * 5.2, 66, a * 5.2, "var(--c2)", 5) + rt(X, 225 - (a + j) * 5.2 - 3, 66, j * 5.2, "#e0a526", 5) + tx(X + 33, 214 - (a + j) * 5.2, 16, f"{a + j:.1f}".replace(".", ","), INK, 750)
        x += tx(o + 220, 28, 26, "PRICE: parcela igual" if k else "SAC: amortização igual", INK, 850)
    return cx("SAC: parcelas caem de 30 para 22. Price: parcelas iguais de 26,4. Dívida de 100, juros de 10%, 5 parcelas", 1000, 290, '<path d="M20 227H480M520 227H980" stroke="#3d4a63" stroke-width="4"/>' + x + rt(300, 250, 22, 22, "var(--c2)", 4) + tx(332, 268, 18, "amortização", INK, 700, "start") + rt(520, 250, 22, 22, "#e0a526", 4) + tx(552, 268, 18, "juros", INK, 700, "start"))
def rede(*_):
    L = [(70, 3), (250, 4), (430, 2)]; pt = [[(x, 160 + (i - (n - 1) / 2) * 72) for i in range(n)] for x, n in L]
    return cx("Rede neural com camada de entrada, camada oculta e saída", 500, 350, "".join(f'<path d="M{a[0]} {a[1]:.0f}L{b[0]} {b[1]:.0f}" stroke="#b9c4da" stroke-width="3"/>' for i in (0, 1) for a in pt[i] for b in pt[i + 1]) + "".join(f'<circle cx="{a}" cy="{b:.0f}" r="25" style="fill:{c}"/>' for l, c in zip(pt, ("var(--c)", "var(--c2)", "#e0a526")) for a, b in l) + tx(70, 334, 19, "entrada", INK, 750) + tx(250, 334, 19, "oculta", INK, 750) + tx(430, 334, 19, "saída", INK, 750))
def caixa(*_):
    return cx("Boxplot: caixa do primeiro ao terceiro quartil, linha na mediana e ponto fora como valor extremo", 500, 230, '<path d="M60 100H410" stroke="#3d4a63" stroke-width="5"/><path d="M60 72V128M370 72V128" stroke="#3d4a63" stroke-width="5"/>' + rt(372, 90, 50, 22, "#fff", 0) + rt(150, 55, 140, 90, "var(--c2)", 6) + '<path d="M205 55V145" stroke="#e0a526" stroke-width="8"/><circle cx="450" cy="100" r="10" fill="#a3243f"/>' + tx(150, 40, 19, "Q1", INK, 750) + tx(205, 175, 19, "mediana", "#8a5a0b", 800) + tx(290, 40, 19, "Q3", INK, 750) + tx(448, 75, 18, "extremo", "#a3243f", 750) + tx(220, 212, 19, "caixa = metade central dos dados", CZ))
def serie(*_):
    f = lambda t: .22 + .05 * t + .13 * math.sin(t * 2.1)
    return cx("Série temporal com tendência de alta e sazonalidade", 500, 320, '<path d="M40 15V270H485" fill="none" stroke="#3d4a63" stroke-width="4"/><path d="M50 215L470 62" stroke="#e0a526" stroke-width="6" stroke-dasharray="14 8"/>' + f'<polyline points="{curva(f, 0, 10, 50, 470, 270, 260)}" fill="none" style="stroke:var(--c2)" stroke-width="7"/>' + tx(330, 40, 20, "tendência", "#8a5a0b", 800) + tx(370, 235, 20, "sazonalidade", "var(--c2)", 800) + tx(260, 302, 19, "tempo →", CZ))
def sobrevida(*_):
    return cx("Curva de Kaplan-Meier: a chance de continuar cai em degraus a cada evento", 500, 320, '<path d="M45 15V270H485" fill="none" stroke="#3d4a63" stroke-width="4"/><path d="M45 30H120V70H190V115H270V165H350V205H470" fill="none" style="stroke:var(--c2)" stroke-width="8"/>' + "".join(f'<path d="M{a} {b - 13}V{b + 13}" stroke="#a3243f" stroke-width="5"/>' for a, b in ((155, 70), (310, 165), (420, 205))) + tx(330, 60, 20, "degrau = evento", "var(--c2)", 800) + tx(330, 90, 20, "traço = censura", "#a3243f", 800) + tx(260, 302, 19, "tempo →", CZ))
def rejeicao(*_):
    p = f'<polygon points="{250 + 1.75 * 62},250 {curva(G, 1.75, 3.4, 250 + 1.75 * 62, 250 + 3.4 * 62, 250, 200)} {250 + 3.4 * 62},250" fill="#a3243f"/>'
    return cx("Curva com a região de rejeição na ponta direita", 500, 320, f'<polygon points="39,250 {curva(G, -3.4, 3.4, 39, 461, 250, 200)} 461,250" style="fill:#cfdcf3"/>' + p + '<path d="M30 250H470" stroke="#3d4a63" stroke-width="4"/>' + tx(240, 190, 22, "não rejeita H0", INK, 800) + tx(415, 185, 21, "rejeita/H0", "#a3243f", 850) + tx(415, 280, 20, "área = α", "#a3243f", 750) + tx(200, 280, 20, "1 − α: confiança", CZ, 650))
def arvore(r, *it):
    n = len(it); w = 980 / n; x = rt(340, 10, 320, 60, OURO) + tx(500, 47, min(24, cab(r, 300)), r, INK, 850)
    for i, t in enumerate(it): a, b = par(t); c = 10 + (i + .5) * w; x = f'<path d="M500 70V95H{c:.0f}V122" fill="none" stroke="#b77f0c" stroke-width="4"/>' + x + rt(c - w / 2 + 7, 122, w - 14, 92, PAL[i % 4]) + tx(c, 160 if b else 175, min(22, cab(a, w - 24)), a, "#fff", 800) + (tx(c, 192 - (4 if "/" in b else 0), min(16, cab(b, w - 20)), b, "#fff", 500) if b else "")
    return cx(f"{r}: " + ", ".join(it), 1000, 226, x)
def formula(t, *leg): return f'<div class="p-for"><b>{t}</b>' + (f"<span>{' · '.join(leg)}</span>" if leg else "") + "</div>"
def codigo(*ls): return '<pre class="p-cod">' + "\n".join(l.rstrip() for l in ls) + "</pre>"
TIPOS = {k: v for k, v in globals().items() if k in "ciclo piramide camadas linha hub venn barras normal dispersao ajuste kfold abc estoque sacprice rede caixa serie sobrevida rejeicao arvore formula codigo".split()}
