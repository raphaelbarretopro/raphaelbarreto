"""Ligação tópico → assuntos por posição, para edital longo de uma área nova (hoje, a DPU). Lê editais_*_assuntos.txt e confere a contagem com o programa oficial.
Assunto novo nasce como 'Prefixo: tema' na área indicada. '=' usa um que já existe no catálogo; '+' usa um novo criado em outra matéria."""
import json, os, re
AQUI = os.path.dirname(os.path.abspath(__file__))
def ler(txt, programa):
    m, novos, usa, at = {}, {}, [], None
    for l in open(os.path.join(AQUI, txt), encoding="utf-8"):
        l = l.strip()
        if not l or l.startswith("# "): continue
        if l.startswith("## "): at, pre, area = [x.strip() for x in l[3:].split("|")]; m[at] = []; continue
        r = []
        for x in l.split(";"):
            x = x.strip()
            if x[0] in "=+": r.append(x[1:]); usa.append(x)
            else: a = f"{pre}: {x}"; novos.setdefault(area, {})[a] = at; r.append(a)
        m[at].append(r)
    d = json.load(open(os.path.join(AQUI, "editais", programa), encoding="utf-8")); topo = {x["nome"]: len(x["topicos"]) for g in d.values() for x in g}
    for n, q in topo.items(): assert len(m.get(n, [])) == q, f"{n}: {q} tópicos no edital e {len(m.get(n, []))} linhas em {txt}"
    todos = {a for v in novos.values() for a in v}
    for x in usa: assert x[0] == "=" or x[1:] in todos, f"assunto + não existe: {x}"
    return {n: {t["t"]: m[n][i] for i, t in enumerate(x["topicos"])} for g in d.values() for x in g for n in [x["nome"]]}, novos
DPU, NOVOS_DPU = ler("edital_dpu_assuntos.txt", "dpu.json")
POR_TEXTO = {(n, t): a for n, v in DPU.items() for t, a in v.items()}
MATERIA = {a: n for v in NOVOS_DPU.values() for a, n in v.items()}   # assunto novo → matéria do edital
