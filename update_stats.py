#!/usr/bin/env python3
"""
update_stats.py - atualiza os numeros em destaque do index.html.

Le as listas em frames/ e reescreve, no proprio index.html, o conteudo dos
elementos marcados com data-stat="...". A pagina nao precisa mais baixar
as listas a cada visita (cerca de 215 KB): os numeros ja vem no HTML.

    data-stat     origem                      regra
    -----------   -------------------------   ------------------------------------
    journals      frames/pub_journals.html    maior numero de entrada (<th> 66)
    conferences   frames/pub_conferences.html itens <li> das listas <ol id="olAAAA">
    phd           frames/adv_thesis.html      soma do maior numero de cada tabela
    msc           frames/adv_master.html        (orientacoes + co-orientacoes)
    tcc           frames/adv_tcc.html

Uso (na raiz do site):
    python3 update_stats.py            # atualiza o index.html
    python3 update_stats.py --check    # so mostra; sai com 1 se algo mudaria

Rode depois de incluir um artigo, tese, dissertacao ou TCC nas paginas de
frames/. Sem dependencias externas (apenas biblioteca padrao).
"""

import argparse
import os
import re
import sys
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.abspath(__file__))
INDEX = os.path.join(ROOT, "index.html")
FRAMES = os.path.join(ROOT, "frames")

# numero de uma entrada: <th>66</th>, <th class="year-marker"> 66 <br> 2026 ...
ENTRY_RE = re.compile(r"<th[^>]*>\s*(\d+)")
TABLE_RE = re.compile(r"<table\b.*?</table>", re.IGNORECASE | re.DOTALL)
# <div class="stat-num" data-stat="journals">66</div>
STAT_RE = re.compile(r'(data-stat="(?P<key>[a-z]+)"[^>]*>)\s*(?P<val>\d+)\s*(?=<)')


def read(name):
    with open(os.path.join(FRAMES, name), encoding="utf-8", errors="replace") as f:
        return f.read()


def max_entry(html):
    """Maior numero de entrada da pagina (listas numeradas em ordem decrescente)."""
    return max((int(n) for n in ENTRY_RE.findall(html)), default=0)


def sum_tables(html):
    """Soma, tabela a tabela, o maior numero de entrada: orientacoes + co-orientacoes.
    Tabelas sem numeros (ex.: 'My Thesis', premios) contam zero."""
    return sum(max_entry(t) for t in TABLE_RE.findall(html))


class ConferenceCounter(HTMLParser):
    """Conta os <li> filhos diretos das listas <ol id="olAAAA">, como o
    seletor "ol[id^='ol'] > li" usado em pub_conferences.js."""

    def __init__(self):
        super().__init__()
        self.stack = []      # True para cada <ol> aberto que e lista de ano
        self.depth = []      # profundidade de <li> dentro do <ol> corrente
        self.count = 0

    def handle_starttag(self, tag, attrs):
        if tag == "ol":
            is_year = (dict(attrs).get("id") or "").startswith("ol")
            self.stack.append(is_year)
            self.depth.append(0)
        elif tag == "li" and self.stack:
            if self.stack[-1] and self.depth[-1] == 0:
                self.count += 1
            self.depth[-1] += 1

    def handle_endtag(self, tag):
        if tag == "ol" and self.stack:
            self.stack.pop()
            self.depth.pop()
        elif tag == "li" and self.depth and self.depth[-1] > 0:
            self.depth[-1] -= 1


def count_conferences(html):
    parser = ConferenceCounter()
    parser.feed(html)
    return parser.count


def collect():
    return {
        "journals":    max_entry(read("pub_journals.html")),
        "conferences": count_conferences(read("pub_conferences.html")),
        "phd":         sum_tables(read("adv_thesis.html")),
        "msc":         sum_tables(read("adv_master.html")),
        "tcc":         sum_tables(read("adv_tcc.html")),
    }


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[1])
    ap.add_argument("--check", action="store_true",
                    help="nao grava; sai com 1 se o index.html esta desatualizado")
    args = ap.parse_args()

    stats = collect()
    for key, val in stats.items():
        if val <= 0:
            sys.exit(f"erro: '{key}' deu {val}; a pagina de origem mudou de formato?")

    with open(INDEX, encoding="utf-8") as f:
        html = f.read()

    found, changes = set(), []

    def replace(m):
        key, old = m.group("key"), int(m.group("val"))
        if key not in stats:
            return m.group(0)
        found.add(key)
        if old != stats[key]:
            changes.append(f"  {key:12s} {old} -> {stats[key]}")
        return f"{m.group(1)}{stats[key]}"

    new_html = STAT_RE.sub(replace, html)

    missing = set(stats) - found
    if missing:
        sys.exit("erro: data-stat ausente no index.html: " + ", ".join(sorted(missing)))

    for key, val in stats.items():
        print(f"  {key:12s} {val}")
    if not changes:
        print("index.html ja esta atualizado.")
        return
    print("mudancas:\n" + "\n".join(changes))
    if args.check:
        sys.exit(1)
    with open(INDEX, "w", encoding="utf-8") as f:
        f.write(new_html)
    print("index.html atualizado.")


if __name__ == "__main__":
    main()
