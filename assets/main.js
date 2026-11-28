(function () {
  var btn = document.querySelector(".nav-toggle");
  var menu = document.getElementById("mobile-menu");
  if (!btn || !menu) { return; }
  var mq = window.matchMedia("(max-width:900px)");
  function setOpen(open) {
    menu.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  btn.addEventListener("click", function () { setOpen(!menu.classList.contains("is-open")); });
  mq.addEventListener("change", function (e) { if (!e.matches) { setOpen(false); } });
})();
