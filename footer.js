/* footer.js - rodape comum (contato, endereco, data da ultima atualizacao).
 *
 * Uso: uma linha no fim de cada pagina, antes de </body>:
 *     <script src="footer.js"></script>        (index.html)
 *     <script src="../footer.js"></script>     (paginas de frames/)
 *
 * O script insere o rodape no fim da pagina com o proprio estilo (classes
 * gm-footer*), sem depender do CSS da pagina. Os caminhos (brasao) sao
 * resolvidos a partir do endereco deste arquivo, entao funciona em qualquer
 * pasta. A data e' a da ultima modificacao da propria pagina.
 *
 * Para mudar contato ou endereco, edite apenas este arquivo.
 */
(function () {
  "use strict";

  var script = document.currentScript;
  var base = script ? script.src : document.baseURI;
  var crest = new URL("img/pucrs-brasao-footer.png", base).href;

  var CSS =
    ".gm-footer{margin-top:1.2rem;background:#0B2545;color:#CBD5E1;" +
      "font-family:Inter,system-ui,-apple-system,'Segoe UI',sans-serif;font-size:14px;line-height:1.7;text-align:left}" +
    ".gm-footer *{box-sizing:border-box}" +
    ".gm-footer-inner{width:95%;margin:0 auto;padding:40px 0;display:flex;flex-wrap:wrap;" +
      "justify-content:space-between;gap:32px}" +
    ".gm-footer-title{color:#fff;font-weight:600}" +
    ".gm-footer-address{display:flex;align-items:center;gap:14px}" +
    ".gm-footer a,.gm-footer a:hover{background:none;color:inherit;text-decoration:none}" +
    ".gm-footer img{display:block;width:auto;height:72px;max-width:none;border:0}" +
    ".gm-footer-update{align-self:flex-end;color:#94A3B8}";

  var HTML =
    '<div class="gm-footer-inner">' +
      '<div>' +
        '<div class="gm-footer-title">Contact</div>' +
        'fernando.moraes [at] pucrs.br<br>' +
        '+55 51 3353 8717' +
      '</div>' +
      '<div class="gm-footer-address">' +
        '<a href="https://portal.pucrs.br/" target="_blank" rel="noopener">' +
          '<img src="' + crest + '" alt="PUCRS" width="50" height="72"></a>' +
        '<div>' +
          '<div class="gm-footer-title">PUCRS — School of Technology</div>' +
          'Av. Ipiranga 6681, Building 32<br>' +
          'Porto Alegre, RS, Brazil, 90619-900' +
        '</div>' +
      '</div>' +
      '<div class="gm-footer-update">Last update: <span class="gm-footer-date"></span></div>' +
    '</div>';

  function lastUpdate() {
    var d = new Date(document.lastModified);
    return isNaN(d) ? "" :
      d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  }

  function insert() {
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    var footer = document.createElement("footer");
    footer.className = "gm-footer";
    footer.innerHTML = HTML;
    footer.querySelector(".gm-footer-date").textContent = lastUpdate();
    document.body.appendChild(footer);
  }

  if (document.body) insert();
  else document.addEventListener("DOMContentLoaded", insert);
})();
