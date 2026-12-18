# -*- coding: utf-8 -*-
"""
Importa um bloco do banco de questões e gera o simulado grátis da certificação.

Uso:
  python ferramentas/importa_bloco.py materiais/banco-questoes/az104-bloco01.js
  python ferramentas/importa_bloco.py <arquivo> --cod AZ-104   (se o código não estiver no campo "simulado")
  python ferramentas/importa_bloco.py <arquivo> --conferir     (só confere o bloco, não grava nada)
  python ferramentas/importa_bloco.py <arquivo> --sem-gerar    (grava as questões, mas não gera o site)
  python ferramentas/importa_bloco.py <arquivo> --questoes 1-9,31,34   (usa só essas questões do bloco)

O bloco é o arquivo do banco (export const questoes = [...] ou só a lista em JSON), com os campos:
  tipo        unica | multipla | simnao | combobox | comboboxs | dragdrop
  texto       enunciado. Estudo de caso, listas com "• " e trechos de código são reconhecidos sozinhos
  dominio     um dos domínios oficiais da prova (coluna J do Roteiro). O peso entre parênteses pode ficar
  explicacao, link, simulado ("az-104-2026-bloco01": o código da prova sai daqui)
  e os campos do tipo: opcoes/resposta(s), afirmacoes/respostas, pares, itens/grupos/respostas

Se um bloco antigo usar outros nomes de domínio, crie ao lado dele <arquivo>.areas.json com
{"1": "Nome do domínio oficial", "2": ...} (número da questão -> domínio). Veja ai103-bloco01.js.areas.json.

Saída: ferramentas/simulados_banco/<codigo>.py, que o gerar.py encontra sozinho. Depois o gerar.py
cria /simulado-<codigo>/, o botão no guia, o link na página Sobre e a entrada no sitemap.
"""
import argparse, difflib, json, os, pprint, re, subprocess, sys, unicodedata

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FERR = os.path.join(RAIZ, "ferramentas")
SAIDA = os.path.join(FERR, "simulados_banco")
sys.path.insert(0, FERR)
from conteudo_pt import C

TIPOS = {"unica", "multipla", "simnao", "combobox", "comboboxs", "dragdrop"}
CODIGO = re.compile(r"^(from |import |steps:|run = |credential = |project_client = |client = |with |def |class |az |Get-|New-|Set-|\$|\{|\}|<|SELECT |CREATE |\s)")

class Erros(list):
    def __call__(self, n, msg): self.append(f"Questão {n}: {msg}" if n else msg)

# ------------------------------------------------------------------ leitura
def ler_bloco(caminho):
    """Aceita o módulo JS do banco (com comentários //) ou um JSON puro."""
    s = open(caminho, encoding="utf-8-sig").read()
    s = re.sub(r"^\s*//.*$", "", s, flags=re.M)
    s = s[s.index("["): s.rindex("]") + 1]
    s = re.sub(r",(\s*[\]}])", r"\1", s)          # vírgula sobrando no fim de lista ou objeto
    s = re.sub(r":\s*undefined\b", ": null", s)   # valor undefined do JS
    return json.loads(s)

def sem_acento(s):
    return "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn").lower()

def normaliza_dominio(s):
    s = re.sub(r"\s*\(\s*\d+\s*[–-]\s*\d+\s*%\s*\)\s*$", "", s.strip())   # tira "(25–30%)" copiado do Roteiro
    return re.sub(r"\s+", " ", sem_acento(s)).strip(" .:")

def acha_dominio(nome, oficiais):
    """Devolve (domínio oficial, aviso) ou (None, None)."""
    alvo = normaliza_dominio(nome)
    norm = {normaliza_dominio(d): d for d in oficiais}
    if alvo in norm: return norm[alvo], None
    perto = difflib.get_close_matches(alvo, norm, n=1, cutoff=0.88)
    if perto: return norm[perto[0]], f"domínio “{nome}” entendido como “{norm[perto[0]]}”"
    return None, None

# ------------------------------------------------------------------ texto
def blocos(linhas):
    """Agrupa linhas em ("titulo", t), ("p", t), ("lista", [itens]) ou ("codigo", t)."""
    out = []
    for ln in linhas:
        if ln is None:
            if out and out[-1][0] == "codigo": out[-1] = ("codigo", out[-1][1] + "\n")
            continue
        if ln.startswith("\x00"):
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
    texto = texto.replace("\r\n", "\n").replace("<p>", "\n").strip()
    linhas, em_codigo = [], False
    for par in texto.split("\n\n"):
        primeira = par.split("\n", 1)[0]
        em_codigo = bool(CODIGO.match(primeira)) or (em_codigo and primeira.startswith(" "))
        for ln in par.split("\n"):
            linhas.append("\x00" + ln if em_codigo else ln.strip())
        linhas.append(None)
    linhas = [l for l in linhas[:-1] if l != "Pergunta:"]
    texto_ = [i for i, l in enumerate(linhas) if l and not l.startswith("\x00") and not l.startswith("• ")]
    if not texto_: return [], texto, []
    com_q = [i for i in texto_ if "?" in linhas[i]]
    k = com_q[-1] if com_q else texto_[-1]
    return blocos(linhas[:k]), linhas[k], blocos(linhas[k + 1:])

def limpa(s): return re.sub(r"(?<!\n)\n(?!\n)", " ", (s or "").replace("\r\n", "\n").strip())

# ------------------------------------------------------------------ conversão
def converte(n, x, erro):
    tp = x.get("tipo")
    if tp not in TIPOS: return erro(n, f"tipo “{tp}” desconhecido. Use um destes: {', '.join(sorted(TIPOS))}.")
    if not x.get("texto"): return erro(n, "falta o texto.")
    antes, pergunta, depois = separa(x["texto"])
    b = dict(pergunta=pergunta, antes=antes, depois=depois, expl=limpa(x.get("explicacao")),
             fonte=[u for u in (x.get("link") or "").split() if u.startswith("http")])
    if not b["expl"]: erro(n, "falta a explicação.")
    try:
        if tp in ("unica", "multipla"):
            ops = x["opcoes"]
            certas = x["respostas"] if tp == "multipla" else [x["resposta"]]
            if any(not isinstance(c, int) or not 0 <= c < len(ops) for c in certas): return erro(n, f"resposta fora das {len(ops)} opções.")
            if tp == "multipla" and len(certas) < 2: erro(n, "múltipla escolha com menos de duas certas: use tipo unica.")
            b.update(tipo=tp, ops=[(o, i in certas, "") for i, o in enumerate(ops)])
        elif tp == "simnao":
            if len(x["afirmacoes"]) != len(x["respostas"]): return erro(n, "o número de afirmações e de respostas não bate.")
            b.update(tipo="simnao", itens=[(a, bool(r), "") for a, r in zip(x["afirmacoes"], x["respostas"])])
        elif tp == "combobox":
            ops, certa = list(x["opcoes"]), x["resposta"]
            if not 0 <= certa < len(ops): return erro(n, "resposta fora das opções.")
            if ops and re.match(r"(?i)escolha( uma)? op", ops[0].strip()):   # "Escolha uma opção" é só o texto inicial da lista
                if certa == 0: return erro(n, "a resposta aponta para “Escolha uma opção”.")
                ops, certa = ops[1:], certa - 1
            m = re.search(r"Selecione a resposta que completa (?:corretamente a frase|a frase corretamente)\s*[:.]?\s*", b["pergunta"])
            if m and "<combobox>" in b["pergunta"]:
                b.update(pergunta=b["pergunta"][:m.start()].strip() or "Complete a frase corretamente.", frase=b["pergunta"][m.end():].replace("<combobox>", "___"))
            elif "<combobox>" in b["pergunta"]:
                b.update(frase=b["pergunta"].replace("<combobox>", "___"), pergunta="Complete a frase.")
            else: return erro(n, "combobox sem o marcador <combobox> na frase.")
            b.update(tipo="lista", ops=ops, certa=certa, porques=[""] * len(ops))
        elif tp == "comboboxs":
            for q in x["pares"]:
                if not 0 <= q["resposta"] < len(q["opcoes"]): return erro(n, f"resposta fora das opções em “{q['requisito']}”.")
            b.update(tipo="listas", itens=[(q["requisito"].rstrip(".: "), q["opcoes"], q["resposta"], "") for q in x["pares"]])
        else:
            pecas = [i["label"] if isinstance(i, dict) else i for i in x["itens"]]
            alvos = []
            for g in x["grupos"]:
                r = x["respostas"].get(g) or []
                if len(r) != 1: return erro(n, f"o grupo “{g}” precisa de exatamente uma resposta (tem {len(r)}).")
                if r[0] not in pecas: return erro(n, f"a resposta “{r[0]}” do grupo “{g}” não está entre os itens.")
                alvos.append((g.rstrip(".: "), r[0], ""))
            b.update(tipo="arrastar", alvos=alvos, pecas=pecas)
    except (KeyError, TypeError) as ex:
        return erro(n, f"falta o campo {ex} para o tipo {tp}.")
    return b

def faixas(txt, total):
    """'1-9,31,34' -> [1..9, 31, 34], na ordem do bloco."""
    nums = set()
    for parte in txt.replace(" ", "").split(","):
        if not parte: continue
        a, _, b = parte.partition("-")
        if not a.isdigit() or (b and not b.isdigit()): sys.exit(f"--questoes: não entendi “{parte}”. Use algo como 1-9,31,34.")
        a, b = int(a), int(b or a)
        if not 1 <= a <= b <= total: sys.exit(f"--questoes: “{parte}” fora do bloco, que tem {total} questões.")
        nums.update(range(a, b + 1))
    return sorted(nums)

def codigo_do_bloco(qs, caminho):
    for x in qs:
        m = re.match(r"([a-z]{2})-?(\d{3})", str(x.get("simulado", "")).lower())
        if m: return f"{m.group(1)}-{m.group(2)}".upper()
    m = re.match(r"([a-z]{2})-?(\d{3})", os.path.basename(caminho).lower())
    return f"{m.group(1)}-{m.group(2)}".upper() if m else None

# ------------------------------------------------------------------ principal
def main():
    ap = argparse.ArgumentParser(description="Importa um bloco do banco de questões para o simulado grátis.")
    ap.add_argument("arquivo"); ap.add_argument("--cod")
    ap.add_argument("--conferir", action="store_true"); ap.add_argument("--sem-gerar", action="store_true")
    ap.add_argument("--questoes", help="quais questões do bloco usar, por exemplo 1-9,31,34 (padrão: todas)")
    a = ap.parse_args()

    qs = ler_bloco(a.arquivo)
    cod = (a.cod or codigo_do_bloco(qs, a.arquivo) or "").upper()
    if cod not in C: sys.exit(f"Não achei a certificação “{cod}”. Use --cod, por exemplo --cod AZ-104.")
    oficiais = [d[0] for d in C[cod]["dominios"]]
    mapa = {}
    lado = a.arquivo + ".areas.json"
    if os.path.exists(lado): mapa = {int(k): v for k, v in json.load(open(lado, encoding="utf-8")).items()}

    usar = faixas(a.questoes, len(qs)) if a.questoes else list(range(1, len(qs) + 1))
    erro, avisos, saida = Erros(), [], []
    for n in usar:
        x = qs[n - 1]
        b = converte(n, x, erro)
        nome = mapa.get(n) or x.get("dominio") or ""
        dom, aviso = acha_dominio(nome, oficiais)
        if not dom: erro(n, f"o domínio “{nome}” não é um domínio oficial da {cod}.")
        elif aviso: avisos.append(f"Questão {n}: {aviso}.")
        if b and dom: saida.append(dict(assunto=dom, **b))

    print(f"{cod}: {len(qs)} questões no bloco" + (f", {len(usar)} escolhidas (--questoes {a.questoes})" if a.questoes else ""))
    if len(usar) != 20: avisos.append(f"{'foram escolhidas' if a.questoes else 'o bloco tem'} {len(usar)} questões; os simulados grátis têm 20.")
    if erro:
        print("\nO bloco tem problemas. Nada foi gravado:")
        print("\n".join("  • " + x for x in erro))
        print("\nDomínios oficiais da " + cod + ":\n" + "\n".join("  - " + d for d in oficiais))
        sys.exit(1)

    pesos = json.load(open(os.path.join(FERR, "base_learn.json"), encoding="utf-8")).get(cod, {}).get("pesos", [])
    print("\nQuestões por domínio:")
    for i, d in enumerate(oficiais):
        k = sum(q["assunto"] == d for q in saida)
        print(f"  {k:>2}  {d}" + (f"  (vale {pesos[i]})" if i < len(pesos) else ""))
        if k == 0: avisos.append(f"nenhuma questão de “{d}”.")
    from collections import Counter
    print("Formatos: " + ", ".join(f"{k} {t}" for t, k in Counter(q["tipo"] for q in saida).items()))
    if avisos: print("\nAvisos (não impedem a importação):\n" + "\n".join("  • " + x for x in avisos))
    if a.conferir: return print("\nConferência terminada. Nada foi gravado (--conferir).")

    os.makedirs(SAIDA, exist_ok=True)
    destino = os.path.join(SAIDA, cod.lower().replace("-", "_") + ".py")
    open(destino, "w", encoding="utf-8").write(
        f"# Simulado grátis da {cod}, gerado por ferramentas/importa_bloco.py a partir de {os.path.basename(a.arquivo)}"
        + (f" (questões {a.questoes})" if a.questoes else "") + "\n"
        f"# Não edite à mão: corrija o bloco e importe de novo.\n"
        f"CODIGO = {cod!r}\nQUESTOES = " + pprint.pformat(saida, width=180, sort_dicts=False) + "\n")
    print(f"\nGravado: {os.path.relpath(destino, RAIZ)}")
    if a.sem_gerar: return print("Para gerar o site: python ferramentas/gerar.py")
    subprocess.run([sys.executable, os.path.join(FERR, "gerar.py")], check=True, cwd=RAIZ)
    print(f"Pronto: site/simulado-{cod.lower()}/ (teste com: python -m http.server 5173 --directory site)")

if __name__ == "__main__":
    main()
