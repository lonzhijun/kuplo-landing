(function () {
  var header = document.querySelector(".nav");
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  var natural = 880;

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  function fitShots() {
    document.querySelectorAll("[data-shot]").forEach(function (canvas) {
      var win = canvas.querySelector(".win, .dialog-wrap");
      if (!win) return;
      var scale = Math.min(1, canvas.clientWidth / natural);
      if (scale >= 0.995) {
        win.style.transform = "";
        canvas.style.height = "";
        return;
      }
      win.style.transformOrigin = "top left";
      win.style.transform = "scale(" + scale + ")";
      canvas.style.height = win.offsetHeight * scale + "px";
    });
  }

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  onScroll();
  fitShots();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", fitShots);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitShots);
  }
})();
