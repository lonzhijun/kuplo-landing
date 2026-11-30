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
     3. Interactive Populated Creator Discovery Workbench
     ------------------------------------------------------------------------ */
  var CREATORS = [
    {
      id: "c1",
      initials: "CL",
      name: "Chloe Lin",
      handle: "@chloe.eats.melb · Instagram",
      followers: "4.2 万",
      eng: "4.8% 互动",
      hasEmail: true,
      shortlisted: true,
    },
    {
      id: "c2",
      initials: "LP",
      name: "Liam Patel",
      handle: "@melbcoffeeclub · Instagram",
      followers: "6.8 万",
      eng: "3.9% 互动",
      hasEmail: true,
      shortlisted: true,
    },
    {
      id: "c3",
      initials: "ST",
      name: "Saki Tanaka",
      handle: "@sakibakes.au · 小红书",
      followers: "2.9 万",
      eng: "6.1% 互动",
      hasEmail: true,
      shortlisted: true,
    },
    {
      id: "c4",
      initials: "NB",
      name: "Noah Bennett",
      handle: "@fitzroytable · TikTok",
      followers: "8.4 万",
      eng: "4.2% 互动",
      hasEmail: true,
      shortlisted: false,
    },
    {
      id: "c5",
      initials: "MC",
      name: "Maya Chen",
      handle: "@mayasplate · 小红书",
      followers: "1.7 万",
      eng: "5.5% 互动",
      hasEmail: false,
      shortlisted: false,
    },
    {
      id: "c6",
      initials: "OG",
      name: "Oliver Grant",
      handle: "@lanewaybites · Instagram",
      followers: "5.1 万",
      eng: "3.6% 互动",
      hasEmail: true,
      shortlisted: false,
    },
  ];

  var creatorFilter = "all";
  var creatorTable = document.getElementById("creator-table");
  var filterBtns = Array.prototype.slice.call(
    document.querySelectorAll("[data-creator-filter]"),
  );
  var countAll = document.getElementById("count-all");
  var countEmail = document.getElementById("count-email");
  var countShortlist = document.getElementById("count-shortlist");

  function renderCreators() {
    if (!creatorTable) return;
    var emailCount = CREATORS.filter(function (c) {
      return c.hasEmail;
    }).length;
    var shortCount = CREATORS.filter(function (c) {
      return c.shortlisted;
    }).length;
    if (countAll) countAll.textContent = String(CREATORS.length);
    if (countEmail) countEmail.textContent = String(emailCount);
    if (countShortlist) countShortlist.textContent = String(shortCount);

    var filtered = CREATORS.filter(function (c) {
      if (creatorFilter === "email") return c.hasEmail;
      if (creatorFilter === "shortlist") return c.shortlisted;
      return true;
    });

    creatorTable.innerHTML = "";
    if (!filtered.length) {
      var empty = document.createElement("div");
      empty.style.padding = "28px 16px";
      empty.style.textAlign = "center";
      empty.style.fontSize = "13.5px";
      empty.style.color = "#707784";
      empty.textContent =
        "当前筛选条件下还没有创作者，试试切回「全部」添加短名单。";
      creatorTable.appendChild(empty);
      return;
    }

    filtered.forEach(function (item) {
      var row = document.createElement("div");
      row.className = "creator-row";

      var idBox = document.createElement("div");
      idBox.className = "creator-id";
      var avatar = document.createElement("div");
      avatar.className = "creator-avatar";
      avatar.textContent = item.initials;
      var nameWrap = document.createElement("div");
      nameWrap.className = "creator-name-wrap";
      var nameEl = document.createElement("div");
      nameEl.className = "creator-name";
      nameEl.textContent = item.name;
      var handleEl = document.createElement("div");
      handleEl.className = "creator-handle";
      handleEl.textContent = item.handle;
      nameWrap.appendChild(nameEl);
      nameWrap.appendChild(handleEl);
      idBox.appendChild(avatar);
      idBox.appendChild(nameWrap);

      var metric = document.createElement("div");
      metric.className = "creator-metric";
      var fEl = document.createElement("strong");
      fEl.textContent = item.followers;
      var eEl = document.createElement("span");
      eEl.textContent = item.eng;
      metric.appendChild(fEl);
      metric.appendChild(eEl);

      var email = document.createElement("div");
      email.className = "creator-email" + (item.hasEmail ? " has-email" : "");
      email.textContent = item.hasEmail ? "已提取邮箱" : "仅站内私信";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "shortlist-btn" + (item.shortlisted ? " is-saved" : "");
      btn.textContent = item.shortlisted ? "已入短名单" : "+ 短名单";
      btn.setAttribute(
        "aria-label",
        (item.shortlisted ? "移出短名单：" : "加入短名单：") + item.name,
      );
      btn.setAttribute("aria-pressed", String(item.shortlisted));
      btn.dataset.creatorId = item.id;
      btn.addEventListener("click", function () {
        item.shortlisted = !item.shortlisted;
        renderCreators();
        var updated = creatorTable.querySelector(
          '[data-creator-id="' + item.id + '"]',
        );
        (
          updated || document.querySelector('[data-creator-filter="shortlist"]')
        ).focus();
      });

      row.appendChild(idBox);
      row.appendChild(metric);
      row.appendChild(email);
      row.appendChild(btn);
      creatorTable.appendChild(row);
    });
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      creatorFilter = btn.getAttribute("data-creator-filter") || "all";
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderCreators();
    });
  });

  renderCreators();

  /* ------------------------------------------------------------------------
     4. Live Interactive Inbox Duty + Playbook + Handoff Simulation
     ------------------------------------------------------------------------ */
  var hannahResolution = null;
  var marcusSent = false;

  var THREADS = {
    chloe: {
      name: "Chloe Lin",
      meta: "Instagram 私信 · 墨尔本美食博主 · 4.2 万粉丝",
      stageHtml:
        '<span class="stage-step-label is-done">了解需求</span> / <span class="stage-step-label is-done">介绍方案</span> / <span class="stage-step-label is-done">确认寄样地址</span> / <span>确认档期</span>',
      messages: [
        {
          from: "creator",
          sender: "Chloe Lin · 10:14",
          text: "挺喜欢你们这款新品礼盒的！想问下新品体验需要自己付邮费吗？我下周三刚好有空拍一条探店和开箱。",
        },
        {
          from: "kuplo",
          sender: "Kuplo 值班助手 · 已按剧本回复",
          text: "完全不需要邮费，墨尔本市区我们可以安排免费寄样，礼盒里会附带两款主推口味。如果下周三方便拍摄，这边可以把你的收件地址和偏好口味发我吗？我今天先帮你留样。",
          source:
            "引用本机知识库：新品寄样权益.md · 自动推进至「确认寄样地址」",
        },
      ],
      footerLeft: "当前状态：已自动回复并记录进私信档案",
      footerRight: "目标：约好寄样地址并确认发布时间",
    },
    marcus: {
      name: "Marcus Vance",
      meta: "Instagram 私信 · 悉尼生活方式 · 5.4 万粉丝",
      stageHtml:
        '<span class="stage-step-label is-done">首次邀约</span> / <span class="stage-step-label is-done">72h 沉默跟进</span> / <span>确认细节</span>',
      messages: [
        {
          from: "kuplo",
          sender: "Kuplo · 3 天前发出",
          text: "Hi Marcus，很喜欢你上周拍的悉尼周末咖啡厅合集。我们刚上线了秋季手冲礼盒，想邀请你体验并寄送一套样品，不知道最近方便聊吗？",
        },
      ],
      followUpDraft:
        "Hi Marcus，轻声跟进一下上周的新品礼盒体验邀请～如果这周档期比较满也没关系，随时有空都可以告诉我。",
      footerLeft: "值班规则：对方 72 小时未回自动准备轻量跟进草稿",
      footerRight: "未发送前可随时修改语气",
    },
    hannah: {
      name: "Hannah Wu",
      meta: "小红书网页私信 · 墨尔本护肤 · 6.3 万粉丝",
      stageHtml:
        '<span class="stage-step-label is-done">了解需求</span> / <span class="stage-step-label is-paused">已暂停 · 等待你的决定</span>',
      messages: [
        {
          from: "creator",
          sender: "Hannah Wu · 刚刚",
          text: "谢谢邀请！产品我之前看过口碑不错，但我近期只接付费商单，图文 + 短视频打包报价 $1,200 AUD，不接纯寄样置换，看你们这边预算方便吗？",
        },
      ],
      handoffTitle: "Kuplo 已停止自动回复，并转交「需要你处理」",
      handoffDesc:
        "原因：对方提出 $1,200 AUD 付费报价，超出本机规则《合作报价底线.md》允许的纯置换/低预算权限。",
      footerLeft: "历史对话记忆已同步保存至左侧「私信档案」",
      footerRight: "绝不在拿不准时替你承诺预算",
    },
  };

  var activeThreadKey = "chloe";
  var threadBtns = Array.prototype.slice.call(
    document.querySelectorAll("[data-thread]"),
  );
  var inboxDetail = document.getElementById("inbox-detail");

  function renderInboxThread() {
    if (!inboxDetail) return;
    var t = THREADS[activeThreadKey];
    if (!t) return;

    inboxDetail.innerHTML = "";

    // Header
    var headerEl = document.createElement("div");
    headerEl.className = "detail-header";
    var person = document.createElement("div");
    person.className = "detail-person";
    var pStrong = document.createElement("strong");
    pStrong.textContent = t.name;
    var pSpan = document.createElement("span");
    pSpan.textContent = t.meta;
    person.appendChild(pStrong);
    person.appendChild(pSpan);

    var stageEl = document.createElement("div");
    stageEl.className = "detail-stage-track";
    stageEl.innerHTML = t.stageHtml;

    headerEl.appendChild(person);
    headerEl.appendChild(stageEl);
    inboxDetail.appendChild(headerEl);

    // Messages
    var stream = document.createElement("div");
    stream.className = "chat-stream";

    t.messages.forEach(function (m) {
      var row = document.createElement("div");
      row.className =
        "msg-row " + (m.from === "creator" ? "is-creator" : "is-kuplo");
      var sender = document.createElement("div");
      sender.className = "msg-sender";
      sender.textContent = m.sender;
      var bubble = document.createElement("div");
      bubble.className = "msg-bubble";
      bubble.textContent = m.text;
      row.appendChild(sender);
      row.appendChild(bubble);
      if (m.source) {
        var src = document.createElement("div");
        src.className = "msg-source";
        src.textContent = m.source;
        row.appendChild(src);
      }
      stream.appendChild(row);
    });

    // Special interactive blocks per thread
    if (activeThreadKey === "marcus") {
      if (marcusSent) {
        var sentRow = document.createElement("div");
        sentRow.className = "msg-row is-kuplo";
        sentRow.innerHTML =
          '<div class="msg-sender">Kuplo 值班助手 · 已发出跟进</div>';
        var sentBubble = document.createElement("div");
        sentBubble.className = "msg-bubble";
        sentBubble.textContent = t.followUpDraft;
        sentRow.appendChild(sentBubble);
        stream.appendChild(sentRow);
      } else {
        var draftBanner = document.createElement("div");
        draftBanner.className = "handoff-banner";
        draftBanner.style.background = "#f7f8fa";
        draftBanner.style.borderColor = "#e2e5ec";

        var dTitle = document.createElement("div");
        dTitle.className = "handoff-title";
        dTitle.style.color = "#111317";
        dTitle.textContent = "已备好 72 小时跟进草稿";

        var dDesc = document.createElement("p");
        dDesc.className = "handoff-desc";
        dDesc.textContent = t.followUpDraft;

        var dActions = document.createElement("div");
        dActions.className = "handoff-actions";
        var sendBtn = document.createElement("button");
        sendBtn.type = "button";
        sendBtn.className = "handoff-btn-primary";
        sendBtn.textContent = "批准并发送跟进";
        sendBtn.addEventListener("click", function () {
          marcusSent = true;
          renderInboxThread();
        });
        dActions.appendChild(sendBtn);

        draftBanner.appendChild(dTitle);
        draftBanner.appendChild(dDesc);
        draftBanner.appendChild(dActions);
        stream.appendChild(draftBanner);
      }
    }

    if (activeThreadKey === "hannah") {
      var banner = document.createElement("div");
      banner.className =
        "handoff-banner" + (hannahResolution ? " is-resolved" : "");

      var hTitle = document.createElement("div");
      hTitle.className = "handoff-title";
      var hDesc = document.createElement("p");
      hDesc.className = "handoff-desc";

      if (!hannahResolution) {
        hTitle.textContent = t.handoffTitle;
        hDesc.textContent = t.handoffDesc;

        var acts = document.createElement("div");
        acts.className = "handoff-actions";

        var replyBtn = document.createElement("button");
        replyBtn.type = "button";
        replyBtn.className = "handoff-btn-primary";
        replyBtn.textContent = "回她：先寄样体验，下月再聊付费档期";
        replyBtn.addEventListener("click", function () {
          hannahResolution = "replied";
          renderInboxThread();
        });

        var skipBtn = document.createElement("button");
        skipBtn.type = "button";
        skipBtn.className = "handoff-btn-secondary";
        skipBtn.textContent = "标记超出预算并归档";
        skipBtn.addEventListener("click", function () {
          hannahResolution = "archived";
          renderInboxThread();
        });

        acts.appendChild(replyBtn);
        acts.appendChild(skipBtn);
        banner.appendChild(hTitle);
        banner.appendChild(hDesc);
        banner.appendChild(acts);
      } else {
        hTitle.textContent =
          hannahResolution === "replied"
            ? "已按你的决定发出回复，并更新私信档案"
            : "已记录报价并归档至创作者备忘，不再自动跟进";
        hDesc.textContent =
          hannahResolution === "replied"
            ? "Kuplo 已将你的回复发回原网页私信，后续若对方同意先体验，将继续按剧本跟进。"
            : "该创作者的 $1,200 AUD 报价已留存在本机档案，后续有付费预算时可随时重新联系。";

        var resetWrap = document.createElement("div");
        resetWrap.className = "handoff-actions";
        var resetBtn = document.createElement("button");
        resetBtn.type = "button";
        resetBtn.className = "handoff-btn-secondary";
        resetBtn.textContent = "重置此演示";
        resetBtn.addEventListener("click", function () {
          hannahResolution = null;
          renderInboxThread();
        });
        resetWrap.appendChild(resetBtn);

        banner.appendChild(hTitle);
        banner.appendChild(hDesc);
        banner.appendChild(resetWrap);
      }

      stream.appendChild(banner);
    }

    inboxDetail.appendChild(stream);

    // Footer
    var foot = document.createElement("div");
    foot.className = "detail-footer-note";
    var fLeft = document.createElement("span");
    fLeft.textContent = t.footerLeft;
    var fRight = document.createElement("span");
    fRight.textContent = t.footerRight;
    foot.appendChild(fLeft);
    foot.appendChild(fRight);
    inboxDetail.appendChild(foot);
  }

  threadBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeThreadKey = btn.getAttribute("data-thread") || "chloe";
      threadBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderInboxThread();
    });
  });

  renderInboxThread();

  /* ------------------------------------------------------------------------
     5. Interactive Local Knowledge Base Document Viewer
     ------------------------------------------------------------------------ */
  var KB_DOCS = {
    gifting: {
      title: "新品寄样权益.md",
      points: [
        "墨尔本与悉尼市区支持免费次日寄样，品牌承担全部邮费与包装。",
        "体验装包含两款主推口味，寄出前需确认收件地址、联系电话与口味偏好。",
        "内容发布不强制审核脚本，仅需在发布后标注品牌官方账号即可。",
      ],
      foot: "存放位置：本机项目目录 · 回复私信与起草邀约时自动引用",
    },
    budget: {
      title: "合作报价底线.md",
      points: [
        "1 万–5 万粉丝创作者优先沟通产品置换或到店体验合作。",
        "若对方提出单项超过 $500 AUD 的付费商单报价，助手立即停止回复并转交「需要你处理」。",
        "涉及肖像授权买断、排他协议或合同条款修改的对话，必须由人工亲自确认。",
      ],
      foot: "存放位置：本机项目目录 · 作为值班助手的硬性边界规则",
    },
    voice: {
      title: "品牌说话风格.md",
      points: [
        "称呼对方真实昵称，像朋友聊天一样自然，不使用“亲”“宝子”或生硬推销话术。",
        "每条私信控制在 2–3 句话以内，一次只确认一个关键细节，降低对方回复负担。",
        "对方超过 72 小时未回仅轻声跟进一次，若仍无回复则静默归档，不反复打扰。",
      ],
      foot: "存放位置：本机项目目录 · 改完保存后下一条私信立刻按新风格回复",
    },
  };

  var kbBtns = Array.prototype.slice.call(
    document.querySelectorAll("[data-kb-doc]"),
  );
  var kbEditor = document.getElementById("kb-editor");

  function renderKbDoc(key) {
    var doc = KB_DOCS[key];
    if (!doc || !kbEditor) return;
    kbEditor.innerHTML = "";

    var body = document.createElement("div");
    var h4 = document.createElement("h4");
    h4.textContent = doc.title;
    var ul = document.createElement("ul");
    doc.points.forEach(function (pt) {
      var li = document.createElement("li");
      li.textContent = pt;
      ul.appendChild(li);
    });
    body.appendChild(h4);
    body.appendChild(ul);

    var foot = document.createElement("div");
    foot.className = "kb-editor-foot";
    foot.textContent = doc.foot;

    kbEditor.appendChild(body);
    kbEditor.appendChild(foot);
  }

  kbBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-kb-doc");
      kbBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderKbDoc(key);
    });
  });

  renderKbDoc("gifting");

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
     7. Active Nav Tracking & Validated Waitlist Form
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
