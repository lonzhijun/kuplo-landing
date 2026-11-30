(() => {
  document.documentElement.classList.add("js");
  const nav = document.getElementById("nav");
  const burger = nav.querySelector(".burger");
  const mnav = document.getElementById("mnav");

  // sticky nav hairline
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // mobile menu
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    mnav.hidden = !open;
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  mnav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.matchMedia("(min-width: 961px)").addEventListener("change", (m) => { if (m.matches) setMenu(false); });

  // playbook tabs
  const tabs = [...document.querySelectorAll(".pb-tabs [role=tab]")];
  const shot = document.getElementById("pb-shot");
  tabs.forEach((t) => {
    const pre = new Image();
    t.addEventListener("pointerenter", () => { pre.src = t.dataset.shot; }, { once: true });
  });
  const select = (tab) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    if (shot.getAttribute("src") === tab.dataset.shot) return;
    shot.classList.add("is-swapping");
    const next = new Image();
    next.onload = () => {
      shot.src = tab.dataset.shot;
      shot.alt = tab.dataset.alt;
      requestAnimationFrame(() => shot.classList.remove("is-swapping"));
    };
    next.src = tab.dataset.shot;
  };
  tabs.forEach((t, i) => {
    t.tabIndex = i === 0 ? 0 : -1;
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const n = tabs[(i + d + tabs.length) % tabs.length];
      n.focus();
      select(n);
    });
  });

  // dusk: as you scroll past 19:00 the page fades to night
  const dusk = document.querySelector(".dusk");
  const night = document.getElementById("night");
  const stage = dusk && dusk.querySelector(".dusk-stage");
  const clock = dusk && dusk.querySelector(".dusk-clock");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const smooth = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
  const DAY = [255, 255, 255], NIGHT = [25, 25, 25], INK = [27, 27, 26], MOON = [235, 235, 234];
  let ticking = false;
  const paint = () => {
    ticking = false;
    if (!dusk) return;
    const r = dusk.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = reduce.matches ? 1 : Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
    const dark = smooth(0.05, 0.6, p);
    stage.style.setProperty("--dusk-bg", `rgb(${mix(DAY, NIGHT, dark)})`);
    stage.style.setProperty("--dusk-fg", `rgb(${mix(INK, MOON, smooth(0.36, 0.46, dark))})`);
    stage.style.setProperty("--line-o", smooth(0.6, 0.85, p).toFixed(3));
    const mins = 19 * 60 + Math.round((p * 270) / 5) * 5;
    clock.textContent = `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, "0")}`;
    const nr = night.getBoundingClientRect();
    const overNight = nr.top < 40 && nr.bottom > 40;
    const navDark = overNight && (r.bottom < vh || dark > 0.55);
    nav.classList.toggle("is-dark", navDark);
  };
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } };
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  paint();

  // reveal on scroll
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  items.forEach((el) => io.observe(el));
})();
