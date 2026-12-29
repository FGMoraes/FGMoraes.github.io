#!/usr/bin/env python3
"""Gera pucrs/index.html: copia autocontida do index.html para o servidor da PUCRS.

- nsesd.js, menu.js e footer.js sao embutidos no proprio HTML;
- todo caminho relativo (img/, frames/, microel/, ...) vira link absoluto para
  o GitHub Pages (GH_BASE); PDFs, fotos e figuras continuam no nsesd (nsesd.js);
- links para o GitHub abrem na mesma aba (como no site original).

Uso: python3 make_pucrs.py      (rodar de novo sempre que o index.html ou o menu.js mudar)
"""
import re
from pathlib import Path

GH_BASE = "https://fgmoraes.github.io/"
ROOT = Path(__file__).resolve().parent
OUT = ROOT / "pucrs" / "index.html"


def absolutize(m):
    attr, q, url = m.group(1), m.group(2), m.group(3)
    if re.match(r"^([a-z][a-z0-9+.-]*:|#|//)", url, re.I):  # http:, javascript:, mailto:, #...
        return m.group(0)
    return f"{attr}={q}{GH_BASE}{url.removeprefix('./')}{q}"


def inline_js(name, fix=None):
    code = (ROOT / name).read_text(encoding="utf-8")
    if fix:
        old, new = fix
        assert old in code, f"{name}: trecho nao encontrado: {old}"
        code = code.replace(old, new)
    code = code.replace("</", "<\\/")  # um "</script>" dentro do JS fecharia o <script> embutido
    return f"<script>\n/* ---- {name} (embutido por make_pucrs.py) ---- */\n{code}\n</script>"


html = (ROOT / "index.html").read_text(encoding="utf-8")

# 1) caminhos relativos -> GitHub Pages
html = re.sub(r'\b(src|href)=(["\'])([^"\']*)\2', absolutize, html)

# 2) scripts externos -> embutidos
html = html.replace(f'<script src="{GH_BASE}nsesd.js"></script>', inline_js("nsesd.js"), 1)
for name in ("menu.js", "footer.js"):
    tag = f'<script src="{GH_BASE}{name}"></script>'
    assert tag in html, f"{name} nao encontrado no index.html"
    html = html.replace(
        tag,
        inline_js(name, ('var base = script ? script.src : document.baseURI;',
                         f'var base = "{GH_BASE}{name}";')),
        1,
    )
assert f'src="{GH_BASE}nsesd.js"' not in html

# 3) links para o proprio site (GitHub) nao abrem em outra aba
old_sel = """document.querySelectorAll('a[href^="http"]')"""
assert old_sel in html, "seletor de links externos nao encontrado no index.html"
html = html.replace(old_sel, f"""document.querySelectorAll('a[href^="http"]:not([href^="{GH_BASE}"])')""", 1)

html = html.replace(
    "<head>",
    "<head>\n<!-- GERADO por make_pucrs.py a partir do index.html do repositorio. Nao editar a mao. -->",
    1,
)

OUT.parent.mkdir(exist_ok=True)
OUT.write_text(html, encoding="utf-8")
print(f"gerado {OUT.relative_to(ROOT)} ({len(html)} bytes)")
