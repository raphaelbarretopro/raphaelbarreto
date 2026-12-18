# Passa o bloco 01 da AI-103 (materiais/banco-questoes/ai103-bloco01.js, fora do GitHub) para ferramentas/simulado_ai103.py
# Diferente do PL-900, as questões da AI-103 têm estudo de caso e trechos de código, então o texto é separado em:
#   antes  = blocos que vêm antes da pergunta (parágrafos, listas, títulos e código)
#   pergunta = a frase que pede a resposta (vira o título da questão)
#   depois = blocos que vêm depois da pergunta (ex.: o código a completar)
import json, re, pprint

ENTRADA, SAIDA = "materiais/banco-questoes/ai103-bloco01.js", "ferramentas/simulado_ai103.py"

# Domínios oficiais da AI-103 (mesma ordem de C["AI-103"]["dominios"] em conteudo_pt.py).
# O lote usa outros nomes de domínio; cada questão vai para a área oficial do assunto que ela cobra.
PLANEJAR = "Planejar e gerenciar uma solução de IA no Azure"
GERATIVA = "Implementar soluções generativas e agênticas"
TEXTO = "Implementar soluções de análise de texto"          # inclui soluções de fala
EXTRACAO = "Implementar soluções de extração de informações"  # inclui Content Understanding
AREA = {1: PLANEJAR, 2: PLANEJAR, 3: PLANEJAR, 4: GERATIVA, 5: EXTRACAO, 6: GERATIVA, 7: GERATIVA, 8: PLANEJAR,
        9: GERATIVA, 10: TEXTO, 11: GERATIVA, 12: TEXTO, 13: PLANEJAR, 14: GERATIVA, 15: GERATIVA, 16: GERATIVA,
        17: PLANEJAR, 18: PLANEJAR, 19: GERATIVA, 20: GERATIVA}

CODIGO = re.compile(r"^(from |import |steps:|run = |credential = |project_client = |with |\s)")

def ler_lote(caminho):
    """O lote é um módulo JS (export const questoes = [...]) com JSON dentro e comentários //."""
    s = open(caminho, encoding="utf8").read()
    s = re.sub(r"^\s*//.*$", "", s, flags=re.M)
    s = s[s.index("["): s.rindex("]") + 1]
    return json.loads(s)

def blocos(linhas):
    """Agrupa linhas em blocos: ("titulo", t), ("p", t), ("lista", [itens]) ou ("codigo", t)."""
    out = []
    for ln in linhas:
        if ln is None:                        # linha em branco
            if out and out[-1][0] == "codigo": out[-1] = ("codigo", out[-1][1] + "\n")
            continue
        if ln.startswith("\x00"):             # linha de código
            ln = ln[1:]
            if out and out[-1][0] == "codigo": out[-1] = ("codigo", out[-1][1] + "\n" + ln)
            else: out.append(("codigo", ln))
        elif ln.startswith("• "):
            if out and out[-1][0] == "lista": out[-1][1].append(ln[2:])
            else: out.append(("lista", [ln[2:]]))
        elif ln.startswith("Estudo de Caso") or (ln.endswith(":") and len(ln) < 60):
            out.append(("titulo", ln.rstrip(":")))
        else:
            out.append(("p", ln))
    return [(k, v.strip("\n")) if k == "codigo" else (k, v) for k, v in out]

def separa(texto):
    """Marca o código, acha a pergunta e devolve (antes, pergunta, depois)."""
    linhas, em_codigo = [], False
    for par in texto.split("\n\n"):
        primeira = par.split("\n", 1)[0]
        em_codigo = bool(CODIGO.match(primeira)) or (em_codigo and primeira.startswith(" "))
        for ln in par.split("\n"):
            linhas.append("\x00" + ln if em_codigo else ln.strip())
        linhas.append(None)
    linhas = [l for l in linhas[:-1] if l != "Pergunta:"]
    texto_ = [i for i, l in enumerate(linhas) if l and not l.startswith("\x00") and not l.startswith("• ")]
    com_q = [i for i in texto_ if "?" in linhas[i]]
    k = com_q[-1] if com_q else texto_[-1]
    return blocos(linhas[:k]), linhas[k], blocos(linhas[k + 1:])

def limpa(s): return re.sub(r"(?<!\n)\n(?!\n)", " ", s.strip())   # junta quebras simples, mantém parágrafos (\n\n)

qs = []
for n, x in enumerate(ler_lote(ENTRADA), 1):
    tp = x["tipo"]
    antes, pergunta, depois = separa(x["texto"])
    b = dict(assunto=AREA[n], pergunta=pergunta, antes=antes, depois=depois, expl=limpa(x["explicacao"]),
             fonte=[u for u in x["link"].split() if u.startswith("http")])
    if tp in ("unica", "multipla"):
        c = x["respostas"] if tp == "multipla" else [x["resposta"]]
        b.update(tipo=tp, ops=[(o, i in c, "") for i, o in enumerate(x["opcoes"])])
    elif tp == "simnao":
        b.update(tipo="simnao", itens=[(a, r, "") for a, r in zip(x["afirmacoes"], x["respostas"])])
    elif tp == "comboboxs":
        b.update(tipo="listas", itens=[(q["requisito"].rstrip(".: "), q["opcoes"], q["resposta"], "") for q in x["pares"]])
    elif tp == "dragdrop":
        b.update(tipo="arrastar", alvos=[(g.rstrip(".: "), x["respostas"][g][0], "") for g in x["grupos"]], pecas=[i["label"] for i in x["itens"]])
    else:
        raise ValueError(f"Questão {n}: tipo {tp} sem conversão")
    qs.append(b)

open(SAIDA, "w", encoding="utf8").write(
    "# Simulado grátis da AI-103, gerado por importa_ai103.py a partir do banco de questões de Raphael Barreto\n"
    "AI103 = " + pprint.pformat(qs, width=180, sort_dicts=False) + "\n")
print(len(qs), "questões")
