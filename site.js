/* Portfolio — the only script on this page: open a design at full size. */
(function () {
  "use strict";
  var dlg = document.getElementById("pf-viewer");
  if (!dlg) return;
  var img = dlg.querySelector("img");
  var close = dlg.querySelector(".pf-viewer-close");

  document.querySelectorAll("[data-full]").forEach(function (b) {
    b.addEventListener("click", function () {
      img.src = b.getAttribute("data-full");
      var inner = b.querySelector("img");
      img.alt = inner ? inner.alt : "";
      dlg.showModal();
    });
  });
  close.addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && dlg.open) dlg.close();
  });
})();
