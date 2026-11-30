(() => {
  document.documentElement.classList.add("js");

  const DICT = {
    zh: {
      meta_title: "Kuplo · 自动把私信推进到结果的 AI Agent",
      meta_desc: "Kuplo 是住在你 Mac 上的私信同事。它用你已经登录的浏览器找人、发邀约、回私信、跟进没回的人，照你写的剧本办事，拿不准的原样交回给你。",
      og_desc: "住在你 Mac 上的私信同事。照你的剧本回复、跟进，拿不准的交回给你。",
      skip: "跳到正文",
      brand_home: "Kuplo 首页",
      nav_main: "主导航",
      nav_mobile: "移动端导航",
      menu_open: "打开菜单",
      menu_close: "关闭菜单",
      lang_toggle_text: "EN",
      lang_toggle_aria: "Switch to English",
      nav_day: "它的一天",
      nav_night: "夜班",
      nav_playbook: "剧本",
      nav_handoff: "交还给你",
      nav_local: "本机",
      nav_faq: "问答",
      cta_download: "下载 Mac 版",
      sys_req_inline: "Apple Silicon · macOS 13 及以上",
      hero_l1: "私信交给 Kuplo",
      hero_p1: "，",
      hero_l2: "时间",
      hero_em: "留给你",
      hero_p2: "。",
      hero_lede: "Kuplo 是住在你 Mac 上的一位同事。它用你已经登录的浏览器找人、发邀约、回私信、跟进没回的人。照你写的剧本办事，拿不准的，原样交回给你。",
      hero_img_alt: "Kuplo 首页：左侧是新任务、私信、剧本、知识库、创作者；中间写着「该休息了老大，有啥活直接扔给我」，输入框里是一句找墨尔本美食博主的任务。",
      plat_aria: "适用于有网页私信的网站",
      plat_label: "任何有网页私信的地方",
      plat_xhs: "小红书",
      plat_more: "LinkedIn、论坛、客服后台…",
      day_kicker: "它的一天",
      day_h1: "你说一句，",
      day_h2: "它把剩下的跑完。",
      day_sub: "从找人到成交前的最后一句话。中间步骤它通通包揽！",
      day_1_alt: "Kuplo 的小人在电脑前浏览创作者头像",
      day_1_t: "找人",
      day_1_p: "「墨尔本美食博主，粉丝 1–10 万，优先有邮箱的。」它去各平台整理候选名单，顺手找到联系方式。",
      day_2_alt: "小人在电脑前打字写消息",
      day_2_t: "主动私信",
      day_2_p: "按你的品牌资料和说话风格起草邀约。一两句话，先接住对方，不是群发腔。",
      day_3_alt: "小人同时看着两块屏幕上的对话",
      day_3_t: "回私信",
      day_3_p: "问详情、约寄样、改档期。每次回复都往剧本里的下一阶段迈一步。",
      day_4_alt: "小人转身举手，示意需要你来处理",
      day_4_t: "拿不准的，你来定。",
      day_4_p: "对方要改价、发了一段看不懂的语音？它不猜，停下这一条，把来龙去脉放进「需要你处理」。",
      day_5_alt: "小人拿着清单核对电脑上的私信对话，按节奏跟进",
      day_5_t: "跟进",
      day_5_p: "三天没回的人，换个角度轻轻再问一句。到了你定的次数上限，就停。",
      dusk_line: "天黑了，私信还在来。",
      night_kicker: "夜班",
      night_h1: "晚上也不想错过？",
      night_h2: "让它来上夜班。",
      night_lede: "今晚就把收件箱交给它。明早醒来，只看需要你的那几条。",
      night_img_alt: "Kuplo 深色模式首页，写着「准备收工了吗？夜班随时能开」。",
      pb_kicker: "剧本",
      pb_h1: "照剧本办事，",
      pb_h2: "不即兴发挥。",
      pb_sub: "剧本就是几页大白话。改完，下一条私信就生效。",
      pb_tabs_aria: "剧本页面",
      pb_tab1_t: "目标与阶段",
      pb_tab1_p: "写下总目标和推进顺序。每次回复，都往下一阶段走一步。",
      pb_tab1_alt: "剧本页面的「目标与阶段」：总目标输入框，下面是四个推进阶段。",
      pb_tab2_t: "场景剧本",
      pb_tab2_p: "对方说什么、我们怎么做。一个场景一段话。",
      pb_tab2_alt: "剧本页面的「场景剧本」：一份「常见情况」文档，可以新建场景。",
      pb_tab3_t: "说话风格",
      pb_tab3_p: "自称「我们」还是一个名字，温暖还是简洁，回复用什么语言。",
      pb_tab3_alt: "剧本页面的「说话风格」：设置身份、自称、称呼和语气，右侧是助手读到的规则。",
      pb_sample_label: "新装好就自带的「常见情况」，节选：",
      pb_s1_t: "对方犹豫，说「我考虑一下」",
      pb_s1_p: "不催。给一个让决定更容易的信息，约一个合适的时间再聊。",
      pb_s2_t: "明确拒绝",
      pb_s2_p: "礼貌收尾，祝对方顺利，记为目标结束，不再跟进。",
      pb_s3_t: "问价格、条款、时间",
      pb_s3_p: "知识库里有就直接答；没有就说「我确认一下再告诉你」，交给你。",
      ho_img_alt: "小人转过身，把一张纸递给你",
      ho_kicker: "交还给你",
      ho_h1: "拿不准的事，",
      ho_h2: "你来一锤定音。",
      ho_sub: "遇到这些情况，它不回那一条，把它放进「需要你处理」。其他对话照常进行。",
      ho_t1: "你在剧本里写了「这种交给我」的",
      ho_t2: "要用到知识库里没有、又关键的事实，不能编",
      ho_t3: "涉及钱的实际操作：退款、赔偿、收款信息、改价",
      ho_t4: "对方投诉、情绪激动",
      ho_t5: "对方认真地问：「你是不是 AI？」",
      ho_t6: "只有图片、语音、视频，看不懂",
      ho_t7: "登录页、验证码、「确认是你本人」，从不尝试绕过",
      ho_wide_alt: "Kuplo「需要你处理」页面，写着「别担心。一切正常！」，已回复、跟进中、已达成都是 0。",
      ho_caption: "没什么要你处理的时候，它长这样。",
      loc_kicker: "在你的 Mac 上",
      loc_h: "尊重您的隐私",
      loc_1_t: "用你已经登录的浏览器",
      loc_1_p: "直接用本机的 Chrome、Edge 或 Chromium。不要你的密码，登录态留在原网站。它在做什么，打开窗口就看得见。",
      loc_2_t: "知识库，就是几份文档",
      loc_2_p: "寄样政策、报价底线、品牌介绍，写成文档放进来。回复时引用；里面没有的关键事实，它不编。",
      loc_3_t: "资料存在本机",
      loc_3_p: "任务、剧本、知识库、创作者名单都存在这台 Mac 上。生成回复时，相关内容通过你自己的 DeepSeek API 密钥发出，不经过我们的服务器。",
      faq_kicker: "问答",
      faq_1_q: "它会不会乱回？",
      faq_1_a: "它只按剧本和知识库回复，宁短勿长，一条通常一两句。拿不准的情况交回给你。刚开始用，你也可以在值班设置里只让它回指定的对象。",
      faq_2_q: "我需要准备什么？",
      faq_2_a: "一台 Apple Silicon 的 Mac（macOS 13 及以上）、本机装好的 Chrome / Edge / Chromium、你的私信收件箱网址，以及一把 DeepSeek API 密钥。第一次打开时，会有三步引导：连接浏览器、搭建收件箱、品牌与剧本。",
      faq_3_q: "支持哪些平台？",
      faq_3_a: "只要是网页上的私信就行：Instagram、小红书、TikTok、X、LinkedIn、论坛、客服后台……它用浏览器读和回，跟你自己操作是同一个网页。",
      faq_4_q: "对方问「你是不是机器人」怎么办？",
      faq_4_a: "它不会撒谎糊弄过去。如果对方是认真在问，这条会交回给你，由你决定怎么回答。",
      faq_5_q: "我的数据去哪了？",
      faq_5_a: "任务、剧本、知识库和创作者名单都保存在你的 Mac 上。只有生成回复需要的那部分对话和资料，会通过你自己的 API 密钥发送给 DeepSeek 处理。",
      faq_6_q: "我下班了，它还在干活吗？",
      faq_6_a: "只要 Mac 开着、值班开着，它就继续按剧本回复和跟进。第二天早上，打开「需要你处理」看看它留给你的就行。",
      foot_tag: "住在你 Mac 上的私信同事。",
      foot_nav_aria: "页脚导航",
      foot_col1: "页面",
      foot_col2: "下载",
      foot_col3: "系统要求",
      foot_macos: "macOS 13 及以上",
      foot_copy: "© 2026 Kuplo. 保留所有权利。",
      foot_note: "插画与界面均来自 Kuplo 应用本身"
    },
    en: {
      meta_title: "Kuplo · The AI agent that turns DMs into outcomes",
      meta_desc: "Kuplo is an AI colleague that lives on your Mac. Using the browser you're already signed into, it finds people, starts outreach, replies to DMs, and follows up—strictly by your playbook, handing back anything uncertain.",
      og_desc: "The DM colleague that lives on your Mac. Replies and follows up by your playbook, and hands back anything uncertain.",
      skip: "Skip to content",
      brand_home: "Kuplo Home",
      nav_main: "Primary navigation",
      nav_mobile: "Mobile navigation",
      menu_open: "Open menu",
      menu_close: "Close menu",
      lang_toggle_text: "中文",
      lang_toggle_aria: "切换到中文",
      nav_day: "Workflow",
      nav_night: "Night Shift",
      nav_playbook: "Playbook",
      nav_handoff: "Handoff",
      nav_local: "Privacy",
      nav_faq: "FAQ",
      cta_download: "Download for Mac",
      sys_req_inline: "Apple Silicon · macOS 13 or later",
      hero_l1: "Leave DMs to Kuplo",
      hero_p1: ".",
      hero_l2: "Keep your ",
      hero_em: "time",
      hero_p2: ".",
      hero_lede: "Kuplo is a colleague that lives on your Mac. Using the browser you’re already signed into, it finds people, sends outreach, replies to DMs, and follows up. It goes strictly by your playbook—and hands anything uncertain right back to you.",
      hero_img_alt: "Kuplo Home screen showing navigation for New Task, Inbox, Playbook, Knowledge Base, and Creators, with a prompt searching for Melbourne food creators.",
      plat_aria: "Works across sites with web direct messages",
      plat_label: "Works anywhere with web DMs",
      plat_xhs: "Xiaohongshu",
      plat_more: "LinkedIn, forums, support desks…",
      day_kicker: "Workflow",
      day_h1: "Give it one line.",
      day_h2: "It runs the rest.",
      day_sub: "From finding the right people to the last message before a deal—it handles every step in between.",
      day_1_alt: "Kuplo character browsing creator profiles at a computer",
      day_1_t: "Find people",
      day_1_p: "“Melbourne food creators, 10k–100k followers, email preferred.” It browses platforms, builds your shortlist, and gathers contact details along the way.",
      day_2_alt: "Kuplo character typing an outreach message at a desk",
      day_2_t: "Reach out",
      day_2_p: "Drafts outreach from your brand docs and tone. One or two natural lines that meet them where they are—never mass-blast copy.",
      day_3_alt: "Kuplo character managing conversations across two screens",
      day_3_t: "Reply to DMs",
      day_3_p: "Answers details, coordinates samples, shifts dates. Every reply moves the thread one step further along your playbook.",
      day_4_alt: "Kuplo character turning around and raising a hand for your input",
      day_4_t: "You make the call",
      day_4_p: "Price negotiation or a voice note it can’t parse? It never guesses—it pauses that thread and drops full context into “Needs you”.",
      day_5_alt: "Kuplo character checking a checklist alongside a DM conversation",
      day_5_t: "Follow up",
      day_5_p: "Quiet for three days? It gently checks back from a fresh angle—and stops automatically once it hits your cap.",
      dusk_line: "Night falls. The DMs keep coming.",
      night_kicker: "Night Shift",
      night_h1: "Hate missing late DMs?",
      night_h2: "Let it take the night shift.",
      night_lede: "Hand over your inbox tonight. Wake up only to the few threads that actually need you.",
      night_img_alt: "Kuplo dark mode home screen ready to start the night shift.",
      pb_kicker: "Playbook",
      pb_h1: "Follows your playbook,",
      pb_h2: "never improvises.",
      pb_sub: "Plain-English pages, not brittle flowcharts. Edit a line and the very next message follows it.",
      pb_tabs_aria: "Playbook views",
      pb_tab1_t: "Goal & stages",
      pb_tab1_p: "Write down your end goal and the order of stages. Every reply moves the thread one step forward.",
      pb_tab1_alt: "Playbook Goal and Stages screen showing an overall goal field and four progression stages.",
      pb_tab2_t: "Scenarios",
      pb_tab2_p: "What they say, and how you want to respond. One short paragraph per scenario.",
      pb_tab2_alt: "Playbook Scenarios screen showing a Common Scenarios document with the option to add new scenes.",
      pb_tab3_t: "Voice & tone",
      pb_tab3_p: "Speak as “we” or a personal name, warm or concise, and choose which language to reply in.",
      pb_tab3_alt: "Playbook Voice and Tone screen configuring identity, pronouns, style, and live assistant rules.",
      pb_sample_label: "Included out of the box — excerpts from “Common scenarios”:",
      pb_s1_t: "They hesitate: “Let me think about it”",
      pb_s1_p: "Never push. Offer one helpful detail that makes deciding easier, and agree on a good time to check back.",
      pb_s2_t: "Clear decline",
      pb_s2_p: "Wrap up politely, wish them well, mark the goal closed, and stop all follow-ups.",
      pb_s3_t: "Pricing, terms, or timelines",
      pb_s3_p: "Answer directly if it’s in your knowledge base; otherwise say “Let me check and get back to you” and hand it off.",
      ho_img_alt: "Kuplo character turning to hand you a note",
      ho_kicker: "Handoff",
      ho_h1: "Anything uncertain,",
      ho_h2: "you make the final call.",
      ho_sub: "Whenever any of these come up, it pauses that thread and places it in “Needs you”—while every other conversation keeps moving.",
      ho_t1: "Anything you marked “hand this to me” in your playbook",
      ho_t2: "Key facts missing from your knowledge base—it never invents details",
      ho_t3: "Anything involving money: refunds, compensation, payout details, or price changes",
      ho_t4: "Complaints or heated emotions",
      ho_t5: "Someone seriously asks: “Are you an AI?”",
      ho_t6: "Image-, voice-, or video-only messages it can’t interpret",
      ho_t7: "Login walls, CAPTCHAs, or “confirm it’s you” checks—it never tries to bypass them",
      ho_wide_alt: "Kuplo Needs You screen showing an all-clear empty state.",
      ho_caption: "When nothing needs your attention, it looks like this.",
      loc_kicker: "On your Mac",
      loc_h: "Built for your privacy",
      loc_1_t: "Uses the browser you’re signed into",
      loc_1_p: "Runs straight on your local Chrome, Edge, or Chromium. Never asks for passwords—sessions stay on the original site, and you can watch every action live.",
      loc_2_t: "A knowledge base made of plain docs",
      loc_2_p: "Drop in your gifting policy, pricing floor, and brand notes. It quotes what’s there and refuses to make up what isn’t.",
      loc_3_t: "Everything stays on your Mac",
      loc_3_p: "Tasks, playbooks, docs, and creator lists live locally on your Mac. Reply generation runs through your own DeepSeek API key—never through our servers.",
      faq_kicker: "Questions",
      faq_1_q: "Will it ever send off-script replies?",
      faq_1_a: "It only replies from your playbook and knowledge base, keeping messages short—usually one or two sentences. Anything unclear comes back to you, and when starting out you can limit replies to specific contacts.",
      faq_2_q: "What do I need to get started?",
      faq_2_a: "An Apple Silicon Mac (macOS 13 or later), Chrome / Edge / Chromium installed locally, your web DM inbox URL, and a DeepSeek API key. First launch guides you through three steps: connect browser, set up inbox, and configure your brand & playbook.",
      faq_3_q: "Which platforms are supported?",
      faq_3_a: "Any site with web DMs: Instagram, Xiaohongshu, TikTok, X, LinkedIn, forums, support desks, and more. It reads and replies inside your browser—the exact same page you use yourself.",
      faq_4_q: "What if someone asks “Are you a bot?”",
      faq_4_a: "It never lies or dodges the question. If someone is seriously asking, the thread pauses and hands off to you so you can decide how to answer.",
      faq_5_q: "Where does my data go?",
      faq_5_a: "Your tasks, playbooks, knowledge base, and creator lists stay on your Mac. Only the conversation snippets and reference notes needed to draft a reply are sent to DeepSeek through your own API key.",
      faq_6_q: "Does it keep working after I log off?",
      faq_6_a: "As long as your Mac is awake and shift mode is on, it keeps replying and following up by your playbook. The next morning, just open “Needs you” to review anything left for you.",
      foot_tag: "The DM colleague that lives on your Mac.",
      foot_nav_aria: "Footer navigation",
      foot_col1: "Pages",
      foot_col2: "Download",
      foot_col3: "Requirements",
      foot_macos: "macOS 13 or later",
      foot_copy: "© 2026 Kuplo. All rights reserved.",
      foot_note: "Illustrations & UI captured directly from Kuplo"
    }
  };

  const nav = document.getElementById("nav");
  const burger = nav.querySelector(".burger");
  const mnav = document.getElementById("mnav");
  const langToggle = document.getElementById("lang-toggle");
  const tabs = [...document.querySelectorAll(".pb-tabs [role=tab]")];
  const shot = document.getElementById("pb-shot");

  const detectLang = () => {
    if (document.documentElement.dataset.lang === "en" || document.documentElement.dataset.lang === "zh") {
      return document.documentElement.dataset.lang;
    }
    try {
      const q = new URLSearchParams(location.search).get("lang");
      const saved = localStorage.getItem("kuplo-lang");
      const navLang = (navigator.languages && navigator.languages[0]) || navigator.language || "zh";
      const pick = (v) => (v && /^zh/i.test(v) ? "zh" : v && /^en/i.test(v) ? "en" : null);
      return pick(q) || pick(saved) || (/^zh/i.test(navLang) ? "zh" : "en");
    } catch (_e) {
      return "zh";
    }
  };

  let currentLang = detectLang();

  const applyLang = (lang, persist) => {
    currentLang = lang === "en" ? "en" : "zh";
    const t = DICT[currentLang];
    document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
    document.documentElement.dataset.lang = currentLang;

    document.title = t.meta_title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", t.meta_desc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", t.meta_title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", t.og_desc);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = t[el.dataset.i18n];
      if (val !== undefined) el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const val = t[el.dataset.i18nAlt];
      if (val !== undefined) el.setAttribute("alt", val);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const val = t[el.dataset.i18nAria];
      if (val !== undefined) el.setAttribute("aria-label", val);
    });

    tabs.forEach((tab) => {
      const altVal = t[tab.dataset.altKey];
      if (altVal !== undefined) {
        tab.dataset.alt = altVal;
        if (tab.getAttribute("aria-selected") === "true" && shot) {
          shot.alt = altVal;
        }
      }
    });

    if (langToggle) {
      langToggle.textContent = t.lang_toggle_text;
      langToggle.setAttribute("aria-label", t.lang_toggle_aria);
    }
    if (burger) {
      const isMenuOpen = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-label", isMenuOpen ? t.menu_close : t.menu_open);
    }

    if (persist) {
      try {
        localStorage.setItem("kuplo-lang", currentLang);
        const url = new URL(location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.delete("lang");
          history.replaceState(null, "", url.pathname + url.search + url.hash);
        }
      } catch (_e) {}
    }
  };

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLang(currentLang === "zh" ? "en" : "zh", true);
    });
  }

  // sticky nav hairline
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // mobile menu
  const setMenu = (open) => {
    const t = DICT[currentLang];
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? t.menu_close : t.menu_open);
    mnav.hidden = !open;
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  mnav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.matchMedia("(min-width: 961px)").addEventListener("change", (m) => { if (m.matches) setMenu(false); });

  // playbook tabs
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

  // apply detected language immediately
  applyLang(currentLang, false);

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
