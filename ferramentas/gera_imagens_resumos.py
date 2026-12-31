"""Gera a imagem 4:5 (para Instagram e download) de cada resumo. Rode depois de mudar resumos.py ou resumo.css: python3 ferramentas/gera_imagens_resumos.py [slug]
Precisa do Playwright com Chromium. Para se algum texto passar do quadro."""
import os, sys
from PIL import Image
from playwright.sync_api import sync_playwright
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI)
import resumos as Z
S = os.path.join(AQUI, "..", "site"); css = open(os.path.join(S, "assets", "resumo.css"), encoding="utf-8").read().replace("/assets/", "file://" + os.path.abspath(S) + "/assets/")
ruins = []
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport=dict(width=1080, height=1350), device_scale_factor=1.8)
    for r in Z.RESUMOS:
        if len(sys.argv) > 1 and r["slug"] not in sys.argv[1:]: continue
        tmp = os.path.join(AQUI, "_tmp.html"); open(tmp, "w", encoding="utf-8").write(f"<!doctype html><meta charset=utf-8><style>body{{margin:0}}{css}</style><div style='width:1080px;container-type:inline-size'>{Z.poster(r, True)}</div>")
        g.goto("file://" + tmp); g.evaluate("document.fonts.ready"); g.wait_for_timeout(150)
        # Procura o maior tamanho de letra que cabe: k menor que 1 aumenta a letra, maior que 1 diminui
        cabe = lambda k: g.evaluate("""k=>{const a=document.querySelector('.pst'),c=document.querySelector('.p-cor');a.style.setProperty('--k',k);a.parentElement.style.width=1080*k+'px';
          const v=[...c.children].filter(x=>getComputedStyle(x).display!='none'),de=v.reduce((s,x)=>s+x.getBoundingClientRect().height,0)+15*(v.length-1)+38, tem=c.getBoundingClientRect().height, pe=document.querySelector('.p-fonte').getBoundingClientRect().bottom;return de<=tem+1&&pe<=1350*k+1}""", k)
        # Conteúdo demais: tira da imagem o último bloco sem desenho, um por vez. Na página, tudo continua
        fora = 0
        while not cabe(1.22) and fora < 4:
            if not g.evaluate("(()=>{const b=[...document.querySelectorAll('.p-cor>*')].filter(x=>!x.matches('.p-peg,.so-pagina')&&!x.querySelector('.p-dia')&&!x.matches('.p-dia'));if(b.length<2)return 0;b[b.length-1].classList.add('so-pagina');return 1})()"): break
            fora += 1
        if g.evaluate("!!document.querySelector('.so-pagina')"): g.evaluate("document.querySelector('.p-pe small').insertAdjacentHTML('beforeend','<br>Versão completa no site')")
        k = next((x / 100 for x in range(72, 126, 2) if cabe(x / 100)), None)
        print(f"{r['slug']}: " + (f"cabe, letra a {100 / k:.0f}%" + (f", {fora} bloco(s) só na página" if fora else "") if k else "NÃO CABE")); ruins += [] if k else [r["slug"]]
        if not k: os.remove(tmp); continue
        corta = g.evaluate("[...document.querySelectorAll('.p-card h3,.p-card .tt,.p-fluxo .tt,.p-num .tt,.p-tab td,.p-cab h2')].filter(x=>x.scrollWidth>x.clientWidth+1&&getComputedStyle(x).display!=='inline').map(x=>x.textContent)")
        if corta: print(f"  CORTADO em {r['slug']}: {corta}"); ruins.append(r["slug"])
        g.set_viewport_size(dict(width=round(1080 * k), height=round(1350 * k))); g.screenshot(path=os.path.join(S, "assets", "resumos", r["slug"] + ".jpg"), type="jpeg", quality=92)
        im = Image.open(os.path.join(S, "assets", "resumos", r["slug"] + ".jpg")).resize((1080, 1350), Image.LANCZOS); im.save(os.path.join(S, "assets", "resumos", r["slug"] + ".jpg"), quality=84, optimize=True)
        os.remove(tmp); g.set_viewport_size(dict(width=1080, height=1350))
    b.close()
if ruins: sys.exit("Texto não cabe em: " + ", ".join(ruins))
