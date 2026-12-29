/* menu.js - menu unico do site: barra de topo do index.html, das paginas de
 * frames/ e das disciplinas.
 *
 * Uso: primeira coisa dentro do <body>, com o titulo da pagina:
 *     <script src="../menu.js" data-title="Published Papers in Conferences"></script>
 * Sem data-title (caso do index.html), aparece so a barra, sem a faixa de titulo.
 *
 * O script insere a barra no lugar onde esta (sem "piscar"), com o proprio
 * estilo (classes gm-head*), sem depender do pubs.css. A barra e' "sticky":
 * ocupa o seu espaco no fluxo e gruda no topo ao rolar. A altura real dela
 * fica em --menu-h (usada pelo pubs.css nas ancoras e pela barra de filtros
 * do pub_conferences.html).
 *
 * Para mudar os itens do menu, edite so a lista MENU abaixo (e rode
 * make_pucrs.py, que embute este arquivo em pucrs/index.html). O script tambem
 * insere o icone do site (favicon) nas paginas que nao o definem.
 * Caminhos relativos sao relativos a raiz do site (onde esta este arquivo).
 */
(function () {
  "use strict";

  var MENU = [
    ["Teaching", [
      ["Microeletrônica",  "microel/index.html"],
      ["FSD",              "FSD_alunos/index.html"],
      ["Sist. Int. Chip",  "sichip/index.html"],
      ["Eng. Computação",  "frames/engcomp.html"]
    ]],
    ["Publications", [
      ["Journals",         "frames/pub_journals.html"],
      ["Conferences",      "frames/pub_conferences.html"]
    ]],
    ["Advised", [
      ["Thesis (Ph.D.)",       "frames/adv_thesis.html"],
      ["Dissertations (M.Sc.)", "frames/adv_master.html"],
      ["TCC (B.Sc.)",          "frames/adv_tcc.html"]
    ]],
    ["Research", [
      ["GAPH group",    "http://dgp.cnpq.br/dgp/espelhogrupo/763059"],
      ["RS5 processor", "https://github.com/gaph-pucrs/RS5"],
      ["Memphis-V",     "https://github.com/gaph-pucrs/Memphis-V"],
      ["Memphis",       "hemps/memphis.html"]
    ]],
    ["My citations", [
      ["ORCID",          "https://orcid.org/0000-0001-6126-6847"],
      ["Google Scholar", "https://scholar.google.com/citations?user=XNjum_8AAAAJ"],
      ["DBLP",           "https://dblp.org/pid/m/FernandoGehmMoraes.html"],
      ["ACM Digital Library", "https://dl.acm.org/profile/81100359054"],
      ["Scopus",         "https://www.scopus.com/authid/detail.uri?authorId=7005891217"]
    ]],
    ["Administrative", [
      ["MOODLE", "https://moodle.pucrs.br/"],
      ["SARC", "https://sarc.pucrs.br/Default/"],
      ["Notas Grad", "https://webapp.pucrs.br/atas"],
      ["Notas Pós", "https://webapp.pucrs.br/ataspos"],
      ["PUC Carreiras", "https://portalvalorizza.pucrs.br/loginprofessor.aspx"],
      ["SIPESQ", "https://webapp.pucrs.br/sipesq/"],
      ["IC PUCRS", "https://webapp.pucrs.br/sibic/"],
      ["Imp. 3213", "http://impressora.pucrs.br/SafePrint/Home/Login"],
      ["Biblioteca", "https://biblioteca.pucrs.br/"]
    ]],
    ["General", [
      ["Infra GAPH", "https://docs.google.com/spreadsheets/d/1nPdgHWzknhz_4Oo4QhBfJJk0Ty92fQj1oMrysL7bfqw/edit?gid=2082081337#gid=2082081337"],
      ["GAPH‑L", "https://groups.google.com/g/gaph"],
      ["H PPGCC", "frames/scholar.htm"],
      ["Photos", "frames/FMfotos.html"],
      ["Research Reports", "frames/pub_reports.html"],
      ["Monografias", "frames/pub_monografias.html"]
    ]]
  ];

  var script = document.currentScript;
  var base = script ? script.src : document.baseURI;
  var title = script ? script.getAttribute("data-title") || "" : "";
  var here = location.href.split("#")[0].split("?")[0];

  /* fontes do index (Inter + Space Grotesk); o rodape tambem aproveita */
  var fonts = document.createElement("link");
  fonts.rel = "stylesheet";
  fonts.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Space+Grotesk:wght@700&display=swap";
  document.head.appendChild(fonts);

  /* icone do site, se a pagina nao tiver o seu */
  if (!document.querySelector('link[rel~="icon"]')) {
    var icon = document.createElement("link");
    icon.rel = "icon";
    icon.type = "image/jpeg";
    icon.href = "https://nsesd.pucrs.br/moraes/figs/fer_icon.jpg";
    document.head.appendChild(icon);
  }

  var CSS =
    ".gm-head{position:sticky;top:0;z-index:30;background:#0B2545;color:#fff;" +
      "font-family:Inter,system-ui,-apple-system,'Segoe UI',sans-serif;font-size:15px;line-height:1.4;" +
      "box-shadow:0 2px 6px rgba(0,0,0,.25)}" +
    ".gm-head *{box-sizing:border-box}" +
    ".gm-head-bar{width:95%;margin:0 auto;display:flex;align-items:center;gap:8px 24px;min-height:52px}" +
    ".gm-head .gm-brand,.gm-head .gm-brand:hover{display:flex;align-items:center;background:none;margin-right:auto}" +
    ".gm-head .gm-brand img{display:block;width:28px;height:auto;border-radius:4px}" +
    ".gm-head ul{list-style:none;margin:0;padding:0}" +
    ".gm-head li{margin:0;font-size:inherit}" +
    ".gm-nav>ul{display:flex;gap:4px}" +
    ".gm-dd{position:relative}" +
    ".gm-dd>button{font:inherit;font-weight:600;color:#CBD5E1;background:none;border:0;cursor:pointer;" +
      "padding:14px 12px;border-radius:6px;white-space:nowrap}" +
    ".gm-dd>button::after{content:' \\25BE';font-size:12px}" +
    ".gm-dd>button:hover,.gm-dd.gm-open>button,.gm-dd.gm-here>button{color:#fff}" +
    ".gm-dd.gm-here>button{box-shadow:inset 0 -3px 0 #4a90e2}" +
    ".gm-dd>button:focus-visible{outline:3px solid #4a90e2;outline-offset:-3px}" +
    ".gm-menu{display:none;position:absolute;right:0;top:100%;min-width:220px;background:#fff;" +
      "border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.2);padding:6px 0}" +
    ".gm-dd.gm-open>.gm-menu{display:block}" +
    "@media (hover:hover) and (min-width:961px){.gm-dd:hover>.gm-menu{display:block}}" +
    ".gm-head .gm-menu a,.gm-head .gm-menu a:visited{display:block;padding:8px 16px;color:#1E293B;" +
      "background:none;text-decoration:none;font-weight:400;font-size:15px}" +
    ".gm-head .gm-menu a:hover{background:#EEF4FB;color:#003366;text-decoration:none}" +
    ".gm-head .gm-menu a[aria-current]{font-weight:600;color:#003366}" +
    ".gm-toggle{display:none;font:inherit;font-size:22px;line-height:1;color:#fff;background:none;" +
      "border:0;cursor:pointer;padding:10px 4px}" +
    ".gm-title{background:#fff;color:#0B2545;border-bottom:1px solid #E2E8F0;" +
      "font-family:'Space Grotesk',Inter,sans-serif;font-weight:700;font-size:20px;line-height:1.25;" +
      "padding:12px 2.5%;text-align:left}" +
    "@media (max-width:960px){" +
      ".gm-head-bar{flex-wrap:wrap}" +
      ".gm-toggle{display:block}" +
      ".gm-nav{display:none;flex-basis:100%;padding-bottom:8px}" +
      ".gm-head.gm-nav-open .gm-nav{display:block}" +
      ".gm-nav>ul{flex-direction:column;gap:0}" +
      ".gm-dd>button{width:100%;text-align:left;padding:10px 4px}" +
      ".gm-menu{position:static;box-shadow:none;border-radius:6px;margin:0 0 6px}" +
      ".gm-title{font-size:17px;padding:10px 4%}" +
    "}";

  function build() {
    var head = document.createElement("header");
    head.className = "gm-head";

    var bar = document.createElement("div");
    bar.className = "gm-head-bar";

    var brand = document.createElement("a");
    brand.className = "gm-brand";
    brand.href = new URL("index.html", base).href;
    brand.title = "Home";
    var home = document.createElement("img");
    /* mesma casinha do menu antigo; DIR_FIGS vem do ../nsesd.js, quando carregado */
    home.src = (typeof DIR_FIGS === "string" ? DIR_FIGS : "https://nsesd.pucrs.br/moraes/figs/") + "home.png";
    home.alt = "Home";
    home.width = 28;
    home.height = 28;
    brand.appendChild(home);
    bar.appendChild(brand);

    var toggle = document.createElement("button");
    toggle.className = "gm-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Menu");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "☰";
    bar.appendChild(toggle);

    var nav = document.createElement("nav");
    nav.className = "gm-nav";
    nav.setAttribute("aria-label", "Site");
    var ul = document.createElement("ul");

    MENU.forEach(function (group) {
      var li = document.createElement("li");
      li.className = "gm-dd";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = group[0];
      btn.setAttribute("aria-expanded", "false");
      li.appendChild(btn);

      var sub = document.createElement("ul");
      sub.className = "gm-menu";
      group[1].forEach(function (item) {
        var url = new URL(item[1], base);
        var a = document.createElement("a");
        a.href = url.href;
        a.textContent = item[0];
        if (url.origin !== new URL(base).origin) {
          a.target = "_blank";
          a.rel = "noopener";
        }
        if (url.href === here) {
          a.setAttribute("aria-current", "page");
          li.classList.add("gm-here");
        }
        var sli = document.createElement("li");
        sli.appendChild(a);
        sub.appendChild(sli);
      });
      li.appendChild(sub);
      ul.appendChild(li);
    });
    nav.appendChild(ul);
    bar.appendChild(nav);
    head.appendChild(bar);

    if (title) {
      var t = document.createElement("div");
      t.className = "gm-title";
      t.textContent = title;
      head.appendChild(t);
    }
    return head;
  }

  function closeAll(except) {
    head.querySelectorAll(".gm-dd.gm-open").forEach(function (d) {
      if (d !== except) {
        d.classList.remove("gm-open");
        d.firstChild.setAttribute("aria-expanded", "false");
      }
    });
  }

  var style = document.createElement("style");
  style.textContent = CSS;
  document.head.appendChild(style);

  var head = build();
  if (script && script.parentNode && script.parentNode !== document.head) {
    script.parentNode.insertBefore(head, script);
  } else {
    document.body.insertBefore(head, document.body.firstChild);
  }

  /* abre/fecha os menus por clique (toque) e pelo teclado */
  head.querySelectorAll(".gm-dd > button").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var dd = btn.parentNode;
      var open = !dd.classList.contains("gm-open");
      closeAll(dd);
      dd.classList.toggle("gm-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });
  head.querySelector(".gm-toggle").addEventListener("click", function (e) {
    e.stopPropagation();
    var open = head.classList.toggle("gm-nav-open");
    this.setAttribute("aria-expanded", String(open));
    if (!open) closeAll();
  });
  document.addEventListener("click", function (e) {
    if (!head.contains(e.target)) closeAll();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll();
  });

  /* altura real da barra -> --menu-h (ancoras e barras "sticky" abaixo dela) */
  function syncHeight() {
    document.documentElement.style.setProperty("--menu-h", head.offsetHeight + "px");
  }
  syncHeight();
  if (window.ResizeObserver) new ResizeObserver(syncHeight).observe(head);
  else window.addEventListener("resize", syncHeight);
})();
