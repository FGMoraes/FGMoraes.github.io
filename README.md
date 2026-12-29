# Página de Fernando Moraes

Página pessoal (clonada da PUCRS em 22/agosto/2023), publicada no GitHub Pages em
<https://fgmoraes.github.io/>. É um site estático: HTML, CSS e um pouco de JavaScript,
sem etapa de build. Os scripts Python servem só para regenerar partes da página.

## Estrutura

| Caminho | Conteúdo |
|---|---|
| `index.html` | Página principal (perfil, números em destaque, destaques, links). |
| `nsesd.js` | Ponto **único** de configuração dos caminhos: PDFs, fotos e figuras ficam no servidor nsesd e são carregados por `load_paper()`, `load_tese()`, `load_photo()`, atributos `data-*` etc. |
| `menu.js` | Menu único do site: barra de topo do `index.html`, das páginas de `frames/` e das disciplinas (itens na lista `MENU`; ao mudar, rodar `make_pucrs.py`). Insere também o ícone do site. |
| `footer.js` | Rodapé comum (contato, endereço, data da última atualização). |
| `estilo_disciplina.css` | Estilo comum das páginas de disciplinas (`microel/`, `FSD_alunos/`, `sichip/`), que também usam `menu.js` e `footer.js`. |
| `img/` | Imagens usadas no `index.html` (fotos, banners, word cloud). |
| `frames/` | Listas de produção: `pub_journals.html`, `pub_conferences.html`, `pub_reports.html`, `pub_monografias.html`, orientações (`adv_thesis.html`, `adv_master.html`, `adv_tcc.html`), `scholar.htm` (H PPGCC), `FMfotos.html` e `engcomp.html` (Eng. de Computação: links do curso e miniaturas das grades 4450, 98AK e 98AQ, em `img/curriculo_*.jpg`). Estilo comum em `pubs.css`. |
| `frames/citations.js` + `citations.json` | Mostram o número de citações em cada artigo de `pub_journals.html`. |
| `frames/pub_conferences_new.js` | Filtros (assunto, ano, conferência) e relatório de `pub_conferences.html`. |
| `pucrs/index.html` | Cópia autocontida do `index.html` para o servidor da PUCRS. **Gerada** por `make_pucrs.py`: não editar à mão. |
| `sitemap.xml` + `robots.txt` | Lista das páginas para buscadores (incluir uma linha a cada página nova); `robots.txt` deixa `pucrs/` fora da indexação. |
| `microel/` | Disciplina de Microeletrônica (slides, labs, listas). |
| `FSD_alunos/` | Disciplina Fundamentos de Sistemas Digitais (material para alunos, Logisim). |
| `sichip/` | Curso Sistemas Multiprocessados em Chip (barramento, NoC, MPSoC, OVP). |
| `hemps/` | Documentação do HeMPS (inclui Doxygen em `html_doxygen/`). |
| `diff_conferencias_lattes.txt` | Comparação entre `pub_conferences.html` e o Lattes. |
| `*.pdf`, `*.tar`, `*.zip`, `*.tar.gz` | Arquivos para download referenciados pelas páginas. |

## Scripts Python

Todos rodam com `python3`. Só `gen_wordcloud.py` tem dependências externas.

### `update_stats.py` — números em destaque do `index.html`

Conta periódicos, conferências, doutorados, mestrados e TCCs a partir das páginas de
`frames/` e reescreve os elementos `data-stat="..."` do `index.html`. Assim a página
não precisa baixar as listas a cada visita.

```sh
python3 update_stats.py           # atualiza o index.html
python3 update_stats.py --check   # só mostra; sai com 1 se estiver desatualizado
```

Rodar depois de incluir artigo, tese, dissertação ou TCC em `frames/`.

### `make_pucrs.py` — versão para o servidor da PUCRS

Gera `pucrs/index.html` a partir do `index.html`: embute `nsesd.js`, `menu.js` e `footer.js`,
troca caminhos relativos por links absolutos para o GitHub Pages e faz os links do
próprio site abrirem na mesma aba.

```sh
python3 make_pucrs.py             # rodar sempre que o index.html ou o menu.js mudar
```

### `frames/fetch_citations.py` — contagem de citações

Extrai os DOIs das páginas de publicações (`data-doi`, `DOI('...')`, links `doi.org`),
consulta o OpenAlex em lote e, para os DOIs que faltarem, o Crossref. Grava o
`citations.json` lido por `citations.js`. Valores não resolvidos são mantidos do
arquivo anterior, e o arquivo não é reescrito se menos da metade dos DOIs resolver.

```sh
cd frames
python3 fetch_citations.py pub_journals.html
python3 fetch_citations.py pub_journals.html pub_conferences.html -o citations.json
# opções: --mailto, --no-crossref, --no-merge
```

### `frames/gen_wordcloud.py` — word cloud dos títulos

Gera a nuvem de palavras (quadrada) com os títulos de periódicos e conferências de
2019 a 2026 (`pub_journals.html` e `pub_conferences.html`). Requer `wordcloud` e
`matplotlib`. O caminho de `frames/` está fixo no script (`FRAMES`).

```sh
pip install wordcloud matplotlib
python3 frames/gen_wordcloud.py [saida.png]   # padrão: wordcloud_2019-2026.png
```

A imagem usada na página é `img/wordcloud_2019-2026b.jpg`.

## Fluxo típico ao atualizar

1. Editar a página em `frames/` (novo artigo, orientação etc.).
2. `python3 update_stats.py`
3. Se for periódico: `cd frames && python3 fetch_citations.py pub_journals.html`
4. `python3 make_pucrs.py`
5. Commit e push (o GitHub Pages publica sozinho).
