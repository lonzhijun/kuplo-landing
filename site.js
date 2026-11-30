(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Sticky Header & Mobile Menu
     ------------------------------------------------------------------------ */
  var header = document.getElementById("site-header");
  var burger = document.querySelector(".nav-burger");
  var mobileNav = document.getElementById("mobile-nav");

  function syncHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  }

  if (burger && mobileNav) {
    burger.addEventListener("click", function () {
      var closed = mobileNav.hasAttribute("hidden");
      if (closed) {
        mobileNav.removeAttribute("hidden");
        burger.setAttribute("aria-expanded", "true");
      } else {
        mobileNav.setAttribute("hidden", "");
        burger.setAttribute("aria-expanded", "false");
      }
    });

    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobileNav.setAttribute("hidden", "");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Hero macOS Desktop Screen Switcher
     ------------------------------------------------------------------------ */
  var HERO_SCREENS = {
    home: {
      src: "images/01-home-new-task.webp",
      alt: "Kuplo macOS 桌面应用主界面：先找人，还是先回私信？",
      caption: "Kuplo 首页：一句话发起新任务，或从四件现成的事直接开始",
    },
    browser: {
      src: "images/02-home-work-browser.webp",
      alt: "Kuplo 工作浏览器面板：自动识别本机 Chrome 并保持登录状态",
      caption: "工作浏览器面板：直接复用你电脑上的 Chrome、Edge 或 Chromium",
    },
    playbook: {
      src: "images/08-playbook.webp",
      alt: "Kuplo 剧本页面：设定总目标、推进阶段、说话风格与值班手册",
      caption: "剧本设置：目标与阶段、场景剧本、说话风格与值班手册，改完即生效",
    },
    settings: {
      src: "images/07-duty-settings.webp",
      alt: "Kuplo 值班设置：管理多收件箱、回复范围、并行工位与自动跟进",
      caption: "值班设置：指定回复范围、并行写回复的工位数与沉默自动跟进",
    },
    templates: {
      src: "images/12-task-templates.webp",
      alt: "Kuplo 任务模板页：11 个覆盖发现、沟通、知识与复盘的本地模板",
      caption: "任务模板：内置 11 个创作者合作模板，点一下即可交给助手执行",
    },
  };

  var currentHeroKey = "home";
  var heroImg = document.getElementById("hero-screen-img");
  var heroTabs = Array.prototype.slice.call(
    document.querySelectorAll("[data-hero-screen]"),
  );
  var heroWindowZoom = document.getElementById("hero-window-zoom");
  var heroZoomBtn = document.getElementById("hero-zoom-btn");

  heroTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var key = tab.getAttribute("data-hero-screen");
      var screen = HERO_SCREENS[key];
      if (!screen || key === currentHeroKey) return;
      currentHeroKey = key;

      heroTabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });

      if (heroImg) {
        heroImg.classList.add("is-swapping");
        window.setTimeout(function () {
          heroImg.setAttribute("src", screen.src);
          heroImg.setAttribute("alt", screen.alt);
          heroImg.classList.remove("is-swapping");
        }, 100);
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Full-Resolution Screenshot Lightbox
     ------------------------------------------------------------------------ */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lastFocused = null;

  function openLightbox(src, alt, caption) {
    if (!lightbox || !lightboxImg) return;
    lastFocused = document.activeElement;
    document
      .querySelectorAll("body > :not(.lightbox):not(script)")
      .forEach(function (el) {
        el.inert = true;
      });
    lightboxImg.setAttribute("src", src.replace(/\.webp$/, ".png"));
    lightboxImg.setAttribute("alt", alt || caption || "");
    if (lightboxCaption) lightboxCaption.textContent = caption || alt || "";
    lightbox.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    var closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hasAttribute("hidden")) return;
    lightbox.setAttribute("hidden", "");
    document.querySelectorAll("body > [inert]").forEach(function (el) {
      el.inert = false;
    });
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  function zoomHeroScreen() {
    var s = HERO_SCREENS[currentHeroKey];
    if (s) openLightbox(s.src, s.alt, s.caption);
  }

  if (heroZoomBtn) heroZoomBtn.addEventListener("click", zoomHeroScreen);
  if (heroWindowZoom) {
    heroWindowZoom.addEventListener("click", zoomHeroScreen);
    heroWindowZoom.addEventListener("keydown", function (e) {
      if (
        heroWindowZoom.tagName !== "BUTTON" &&
        (e.key === "Enter" || e.key === " ")
      ) {
        e.preventDefault();
        zoomHeroScreen();
      }
    });
  }

  document.querySelectorAll("[data-zoom-src]").forEach(function (el) {
    if (el.tagName !== "BUTTON") {
      el.setAttribute("role", "button");
      el.setAttribute("tabindex", "0");
    }
    var trigger = function () {
      var src = el.getAttribute("data-zoom-src");
      var caption = el.getAttribute("data-zoom-caption") || "";
      var img = el.querySelector("img");
      openLightbox(src, img ? img.getAttribute("alt") : caption, caption);
    };
    el.addEventListener("click", trigger);
    el.addEventListener("keydown", function (e) {
      if (el.tagName !== "BUTTON" && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        trigger();
      }
    });
  });

  document.querySelectorAll("[data-lightbox-close]").forEach(function (el) {
    el.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Tab" && lightbox && !lightbox.hasAttribute("hidden")) {
      e.preventDefault();
      lightbox.querySelector(".lightbox-close").focus();
    }
    if (e.key === "Escape" && lightbox && !lightbox.hasAttribute("hidden")) {
      closeLightbox();
    }
  });

  /* ------------------------------------------------------------------------
     7. Active Navigation & Keyboard Tabs
     ------------------------------------------------------------------------ */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".nav-links a"),
  );
  var tracked = navLinks
    .map(function (a) {
      return {
        link: a,
        el: document.getElementById(a.getAttribute("href").slice(1)),
      };
    })
    .filter(function (entry) {
      return Boolean(entry.el);
    });

  function syncActiveNav() {
    var y = window.scrollY + 140;
    var current = null;
    tracked.forEach(function (entry) {
      if (entry.el.offsetTop <= y) current = entry;
    });
    navLinks.forEach(function (l) {
      l.classList.remove("is-current");
    });
    if (current) current.link.classList.add("is-current");
  }

  document.querySelectorAll('[role="tablist"]').forEach(function (group) {
    var tabs = Array.from(group.querySelectorAll('[role="tab"]'));
    function updateTabStops() {
      tabs.forEach(function (tab) {
        tab.tabIndex = tab.getAttribute("aria-selected") === "true" ? 0 : -1;
      });
    }
    updateTabStops();
    group.addEventListener("click", updateTabStops);
    group.addEventListener("keydown", function (e) {
      var index = tabs.indexOf(document.activeElement);
      if (index < 0) return;
      var next = index;
      if (e.key === "ArrowRight" || e.key === "ArrowDown")
        next = (index + 1) % tabs.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
        next = (index - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      else return;
      e.preventDefault();
      tabs[next].click();
      tabs[next].focus();
      updateTabStops();
    });
  });
  syncHeader();
  syncActiveNav();
  window.addEventListener(
    "scroll",
    function () {
      syncHeader();
      syncActiveNav();
    },
    { passive: true },
  );
})();
