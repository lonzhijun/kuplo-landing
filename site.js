(() => {
  document.documentElement.classList.add("js");

  const DICT = {
    zh: {
      meta_home_title: "Kuplo · 在 Mac 上找创作者、发邀约、跟进私信",
      meta_home_desc: "Kuplo 是给品牌和商家用的 Mac 私信助手。按你的要求找博主、发合作邀请、回复常见问题，遇到改价等需要你决定的事就暂停这条对话。",
      meta_tech_title: "技术原理 · Kuplo",
      meta_tech_desc: "了解 Kuplo 怎样读取网页私信、使用 DeepSeek 起草回复，以及哪些情况需要你确认。",
      meta_changelog_title: "更新日志 · Kuplo",
      meta_changelog_desc: "Kuplo 的版本更新记录。每一次迭代、功能打磨与修复都记在这里。",
      meta_next_title: "接下来 · Kuplo",
      meta_next_desc: "了解 Kuplo 正在开发的回复建议，以及未来分享规则和扩展工具的计划。",
      meta_about_title: "关于我 · Kuplo",
      meta_about_desc: "为什么做 Kuplo，以及背后在做这件事的人。",
      meta_download_title: "下载 Mac 版 · Kuplo",
      meta_download_desc: "下载 Kuplo Mac 版（Apple Silicon · macOS 13 及以上），查看安装与首次打开说明。",
      og_desc: "在 Mac 上找创作者、发邀约、跟进私信。需要你拍板的对话排在最前面。",
      skip: "跳到正文",
      brand_home: "Kuplo 首页",
      nav_main: "主导航",
      nav_mobile: "移动端导航",
      menu_open: "打开菜单",
      menu_close: "关闭菜单",
      lang_toggle_text: "EN",
      lang_toggle_aria: "Switch to English",
      nav_home: "首页",
      nav_tech: "工作原理",
      nav_changelog: "更新日志",
      nav_next: "开发计划",
      nav_about: "关于我",
      nav_faq: "问答",
      cta_download: "下载 Mac 版",
      sys_req_inline: "适用于 Apple 芯片 Mac · macOS 13 及以上 · 需自备 DeepSeek 密钥",
      demo: "看一个合作例子 ↓",
      day_1_note: "Kuplo 整理候选名单，你从中选出想邀请的人。",
      day_2_note: "你提供活动信息，Kuplo 起草邀请。开启自动发送后，消息会从你登录的网页收件箱发出。",
      answer: "“下午两点，试喝大概一小时。”",
      day_3_note: "如果你提供了活动时间，Kuplo 就能直接回复。对方一直没回，你可以设定隔几天再问、最多问几次。",
      hero_l1: "找博主谈合作，",

      hero_l2: "让 Kuplo 跟进私信",

      hero_lede: "Kuplo 是给品牌和商家用的 Mac 私信助手。你选好想合作的博主，它就能用你已登录的账号发邀请、回答常见问题。遇到要改报价的消息，它会先问你。",
      hero_img_alt: "在 Kuplo 新任务中输入寻找墨尔本美食创作者的要求。",

      day_kicker: "合作示例",
      day_h1: "新店开业，想请博主来试喝",

      day_1_t: "告诉 Kuplo 你想找谁",
      day_1_p: "“帮我找墨尔本的美食博主，粉丝 1 万到 10 万，最近写过咖啡店的优先。”",

      day_2_t: "用你的账号发邀请",
      day_2_p: "“你好，我们的咖啡店下周在墨尔本开业。周六下午有一场试喝，你有兴趣来吗？”",

      day_3_t: "回答问题，跟进没回的邀请",
      day_3_p: "“几点开始？”",

      pb_kicker: "设置回复规则",
      pb_h1: "哪些事能直接回，",
      pb_h2: "哪些事要问你？",
      pb_sub: "Kuplo 把你写给助手的回复规则叫作「剧本」。用平常说话的方式写就行。比如：",
      pb_tabs_aria: "剧本页面",
      pb_tab1_t: "目标与阶段",
      pb_tab1_p: "先确认对方有没有兴趣，再约到店时间。",
      pb_tab1_alt: "剧本页面的「目标与阶段」：总目标输入框，下面是四个推进阶段。",
      pb_tab2_t: "场景剧本",
      pb_tab2_p: "问时间就按活动安排回答。提到费用，先问我。",
      pb_tab2_alt: "剧本页面的「场景剧本」：一份「常见情况」文档，可以新建场景。",
      pb_tab3_t: "说话风格",
      pb_tab3_p: "用对方的语言回复，一次只问一个问题。",
      pb_tab3_alt: "剧本页面的「说话风格」：设置身份、自称、称呼和语气，右侧是助手读到的规则。",

      ho_kicker: "需要你确认",
      ho_h1: "“拍一条视频要 500 澳元，可以吗？”",

      ho_sub: "假设你提前写好“报价都先问我”，Kuplo 就会暂停这条对话，把对方的原话和建议回复放进「需要你处理」。其他对话可以继续。",

      ho_wide_alt: "需要你处理的对话卡片，展示对方消息和回复建议。",
      ho_caption: "你可以确认回复，也可以告诉助手：“先问问这个价格包不包括剪辑。”",

      faq_kicker: "开始使用前",
      faq_1_q: "Kuplo 会直接发消息吗？",
      faq_1_a: "会。开启自动回复后，Kuplo 可以用你登录的账号发消息。第一次使用，建议先把范围限定在指定联系人，检查回复是否符合你的要求。",
      faq_2_q: "我需要准备什么？",
      faq_2_a: "需要 Apple Silicon Mac（macOS 13 及以上）、Chrome、Edge 或 Chromium，以及 DeepSeek 密钥。处理私信时要登录网页收件箱。找人时可按需在设置里获取并填写 TikHub、Monid、Apify 或 Modash 的密钥。",
      faq_3_q: "支持哪些平台？",
      faq_3_a: "找创作者和处理私信是两项不同的功能。创作者目录覆盖 18 个平台；私信需要能在浏览器里打开并登录的收件箱，实际支持取决于页面和账号权限。",
      faq_4_q: "使用 Kuplo 要花多少钱？",
      faq_4_a: "公开测试期间，Kuplo 不收订阅费。DeepSeek 按用量收费。如果你另外使用付费的创作者搜索服务，费用由对应服务商收取。",
      faq_5_q: "我的数据去哪了？",
      faq_5_a: "任务、剧本和名单保存在 Mac 上。使用模型时，相关对话和资料会发给 DeepSeek。使用第三方数据源找人时，查询条件会发给你选择的服务。",
      faq_6_q: "关掉电脑还能自动回复吗？",
      faq_6_a: "不能。要持续回复，Mac 需要保持唤醒并联网，Kuplo 要开启值班，浏览器里的账号也要保持登录。",
      foot_tag: "在 Mac 上找创作者、发邀约、跟进私信。",
      foot_nav_aria: "页脚导航",
      foot_col1: "页面",
      foot_col2: "下载",
      foot_col3: "系统要求",
      foot_macos: "macOS 13 及以上",
      foot_copy: "© 2026 Kuplo · MIT 协议开源",
      foot_note: "页面中的对话为示例。",

      // Changelog page
      cl_kicker: "更新日志",
      cl_h: "Kuplo 更新了什么？",
      cl_sub: "这里可以查看每一版的新功能，安装包和完整发布说明在 GitHub。",
      cl_releases_link: "查看全部 GitHub Releases →",
      latest_label: "最新发布",
      cl_e35_date: "2026 年 12 月 17 日 · 公开测试",
      cl_e35_t: "一句话找创作者，滑动卡片处理回复",
      cl_e35_p: "从找人到跟进，在新版回复工位看每个助手的进度。",
      cl_e35_b1: "试试「找墨尔本美食博主，粉丝 1 万到 10 万」。目录覆盖 18 个平台，能搜索的内容和登录要求因平台而异。",
      cl_e35_b2: "必须你决定的事排在前面，同类里紧急的优先。左右滑动切换卡片，确认回复，或直接告诉助手怎么改。",
      cl_e35_b3: "设置里可以获取和填写 TikHub、Monid、Apify 或 Modash 密钥，按需连接即可。",
      cl_e34_date: "2026 年 12 月 17 日 · 公开测试",
      cl_e34_t: "给收件箱 Bot 下指令",
      cl_e34_p: "从侧栏打开 Bots，选择一个收件箱，就能接着上次的对话安排工作。",
      cl_e34_b1: "在「新任务」中写明平台，Kuplo 会把私信任务交给对应的 Bot。账号不明确时，由你选择。",
      cl_e34_b2: "要看多个平台的私信进展，各个 Bot 会依次检查，你可以在同一页查看结果。",
      cl_e34_b3: "为每个 Bot 设置名字、身份和长期回复偏好。联系人档案按收件箱和联系人区分。",
      cl_e1_date: "2026 年 11 月 · 公开测试",
      cl_e1_t: "第一个公开版本上线",
      cl_e1_p: "把整套「找人 → 主动私信 → 回私信 → 跟进 → 拿不准交还给你」的闭环，第一次完整装进了你的 Mac。",
      cl_e1_b1: "直连本机已登录的 Chrome / Edge / Chromium，不要账号密码，操作全程可见",
      cl_e1_b2: "内置三层剧本（目标与阶段、场景剧本、说话风格），用大白话写完，下一条私信立即生效",
      cl_e1_b3: "「需要你处理」交接队列：涉及改价、退款、情绪激动、验证码或被问是不是 AI 时自动停下交还",
      cl_e1_b4: "文档化本地知识库与 DeepSeek 自带 API 密钥（BYOK），所有任务与名单留在 Mac 本机",
      cl_e1_b5: "支持深色模式与夜间值守，打开「需要你处理」即可复盘昨晚的进展",
      cl_next_prompt: "想看接下来的计划？",
      cl_next_cta: "看看接下来打算做什么 →",

      // What's Next page
      nx_kicker: "接下来",
      nx_h: "以后能少改几次相似的回复吗？",
      nx_sub: "我们正在做的功能是：如果你反复改同一类回复，Kuplo 会建议把改法写成一条规则。你确认后才会生效。下面的规则分享和工具扩展还在规划中。",
      nx_st_now: "在做",
      nx_st_dir: "方向",
      nx_st_later: "更远一点",
      nx_g1_t: "从你改过的回复里找规律",
      nx_g1_lead: "比如，你几次把“可以寄样”改成“请先发一下主页”，助手就可以建议：以后收到寄样请求时，先问对方要主页链接。",
      nx_g1_now: "现在已经做到：改完剧本下一条立刻生效；你在「需要你处理」里接管对话并写下的备注，也会写进对方档案，下一轮自动带进去。",
      nx_1_t: "每天自动复盘",
      nx_1_p: "对照哪些对话交还给了你、你最后实际发了什么、你又改了哪一句话。",
      nx_2_t: "列出建议修改的规则",
      nx_2_p: "清楚列出改哪份剧本、改哪一段、依据哪几条对话。默认绝不擅自改动你的原文件。",
      nx_3_t: "你决定是否采用",
      nx_3_p: "你可以修改、接受或拒绝建议。如果新规则让你更常需要亲自回复，系统会恢复原来的版本。",
      nx_mem_k: "哪些信息会记住？",
      nx_mem_v: "每位博主的报价、档期和寄样地址可以单独记录。要改变所有人的回复方式，得先经过你同意。",
      nx_diff_aria: "SOP 提案示例",
      nx_diff_head: "示例：对方说想再考虑一下",
      nx_diff_del: "对方说「我考虑一下」，三天后再问一次。",
      nx_diff_add: "先问清是价格、档期还是内容不合适；拿到具体原因，再约下次时间。",
      nx_diff_why: "建议原因：遇到这种情况，你通常会先问对方有什么顾虑。",
      nx_diff_a1: "采纳",
      nx_diff_a2: "改写",
      nx_diff_a3: "驳回",
      nx_g2_t: "分享常用的回复规则",
      nx_g2_lead: "以后，你可以把寄样流程、常见问题和几段示例对话整理成模板，分享给同事。",
      nx_4_t: "先回放，再导入",
      nx_4_p: "装进你的 Kuplo 之前，就能先跑一遍常见对话用例，亲眼看它会怎么回。",
      nx_5_t: "先看哪些问题需要你接手",
      nx_5_p: "对比不同模板在同一组问题上的回答，看看哪些能直接用、哪些需要你改。",
      nx_6_t: "自己决定要不要更新",
      nx_6_p: "作者更新模板后，你可以先看改了哪些内容，再决定要不要用新版。",
      nx_g3_t: "连接其他工具",
      nx_g3_lead: "比如，客户问包裹到哪了，你可以让 Kuplo 先查物流，再根据查询结果回复。",
      nx_g3_now: "我们计划让你在连接服务之前，先看清楚它会读取和发送哪些信息。",
      nx_7_t: "一键安装，全跑在本机",
      nx_7_p: "所有连接器都在你的 Mac 上直接运行，不经过我们的服务器。",
      nx_8_t: "权限透明，每次调用可回放",
      nx_8_p: "安装前先给一张权限清单：读什么、写什么、会不会对外发送；每一次调用都留日志，可回放、可追责。",
      nx_9_t: "技能和剧本自由组合",
      nx_9_p: "同一个物流查询工具，既可以查寄给博主的样品，也可以查顾客的订单。",
      nx_g4_t: "还在考虑的功能",
      nx_g4_lead: "这些功能还没有开发时间表。",
      nx_10_t: "团队值班",
      nx_10_p: "让同事接手一段对话时，能看到谈到了哪一步、还有什么没处理。",
      nx_11_t: "可回放的决策",
      nx_11_p: "每一条消息都能倒带回看：当时看到了什么、读了哪段剧本、为什么停下来交给你。",
      nx_12_t: "账号健康面板",
      nx_12_p: "在一处查看每个账号的发送上限、活跃时间和暂停原因。",
      nx_issue_prompt: "我们先把第一条做完。后面的方向不是承诺，欢迎告诉我们你最想先用上哪一个：",
      nx_issue_cta: "去 GitHub 提一条 Issue →",

      // About page
      ab_kicker: "关于我",
      ab_h: "为什么做 Kuplo。",
      ab_byline: "我是龙致君",
      ab_p1: "做 Kuplo 的原因很简单：我做过相关运营，每天回私信、跟进、反复沟通实在太烦了，所以直接做了个工具替自己干这部分活。",
      ab_p2: "我希望自己只用写一次寄样条件，就不用每天重复回答同一个问题。Kuplo 可以参考我给的资料，在我登录的网页里回复；需要改价时，再交给我处理。",
      ab_p3: "目前是我一个人在做、自己也在用。有想法或问题，欢迎直接到 GitHub 留言，或者通过下面方式找到我！",
      ab_m_author_k: "作者",
      ab_m_author_v: "龙致君（Long Zhijun）",
      ab_m0_k: "个人网站",
      ab_m_email_k: "邮箱",
      ab_m1_k: "开源与反馈",
      ab_m_lic_k: "开源协议",
      ab_m_lic_v: "MIT 协议开源",
      ab_m2_k: "最新版本",
      ab_m2_v: "前往 GitHub Releases 下载",
      ab_m3_k: "问题与建议",
      ab_m3_v: "在 GitHub Issues 留言",

      // Download page
      dl_kicker: "下载 Mac 版",
      dl_h: "下载 Kuplo。",
      dl_sub: "公开测试版适用于 Apple Silicon Mac。Kuplo 暂不收订阅费，模型和数据服务使用你自己的密钥，费用由相应服务商收取。",
      dl_btn: "下载最新版 DMG",
      dl_auto_note: "正在为你开始下载……如果没有自动开始，点击上方按钮即可重新下载。",
      dl_guide_label: "安装与首次打开",
      dl_s1_t: "拖进「应用程序」",
      dl_s1_p: "打开下载好的 DMG，把 Kuplo 拖进 Applications 文件夹即可完成安装。",
      dl_s2_t: "首次打开需允许一次",
      dl_s2_p: "公开测试版目前暂未申请苹果开发者公证，第一次双击时 macOS 会弹出无法验证提示。打开「系统设置 → 隐私与安全性」，拉到最下方点击「仍要打开」即可，之后不会再提示。",
      dl_s2_tip: "如果系统提示「已损坏」或无法打开，在终端运行这一行即可解除隔离属性：",
      dl_copy: "复制",
      dl_copied: "已复制",
      dl_s3_t: "三步开始值班",
      dl_s3_p: "打开 Kuplo 后按引导完成三步：连接你本机的 Chrome / Edge / Chromium、填入私信收件箱网址、配置你的 DeepSeek API 密钥。",
      dl_m1_k: "当前版本",
      dl_m_lic_k: "开源协议",
      dl_m_lic_v: "MIT 协议，免费开源",
      dl_m2_k: "系统要求",
      dl_m2_v: "macOS 13 (Ventura) 及以上 · M1 / M2 / M3 / M4",
      dl_m3_k: "需要准备",
      dl_m3_v: "Chrome / Edge / Chromium · DeepSeek API 密钥",
      dl_m4_k: "历史版本",
      dl_m5_k: "安装遇到问题",
      dl_foot_prompt: "想先了解它在你本机怎么跑？",
      dl_foot_cta: "看看技术原理 →",

      // How It Works page
      tc_kicker: "技术原理",
      tc_h: "Kuplo 怎么读写你的私信？",
      tc_sub: "Kuplo 在你的 Mac 上打开已登录的网页收件箱，读取对话，再把回复需要的内容发给 DeepSeek。启用自动回复后，它会在原网页里发送消息。",
      tc_stack: "macOS · 本地服务（仅监听 127.0.0.1）· DeepSeek Harness · Playwright · 你的 Chrome / Edge / Chromium",
      tc_flow_aria: "本机结构组成",
      tc_s1_h: "三个本地角色，一个浏览器。",
      tc_s1_p: "所有决策与资料都在这台 Mac 内部流转，没有云端服务器替你拍板；除非是为了生成那一句回复本身，没有内容会离开你的电脑。",
      tc_a1_t: "界面与本地服务",
      tc_a1_p: "随应用启动的本地服务只监听 127.0.0.1，直接驱动界面并管理任务、剧本和档案。不用注册账号，关掉应用它也跟着退出。",
      tc_a2_t: "执行引擎",
      tc_a2_p: "值班、起草和发送由 DeepSeek Harness 驱动。每一轮按需运行，跑完即退出，下一轮接着上次的进度继续。",
      tc_a3_t: "你的浏览器",
      tc_a3_p: "Playwright 直接驱动本机 Chrome 系浏览器，默认使用独立工作配置：登一次一直用。不要密码，不偷日常 Cookie，窗口就摆在旁边。",
      tc_a4_t: "存在 ~/.Kuplo",
      tc_a4_p: "所有任务、剧本、知识库、档案与日志都留在这个本地目录。API 密钥单独受限存放，只在调用那一刻注入。",
      tc_s2_h: "一条私信的一生：六步，每步都能停。",
      tc_s2_p: "值班不是让一个 AI 从头到尾乱点屏幕，而是拆成「盯、派、想、发、核、记」六步流水线。单条对话卡住，绝不拖累其他对话。",
      tc_p1_t: "盯",
      tc_p1_p: "轻量脚本按随机间隔扫一遍收件箱列表，不点开对话、不花模型费，同时能识别登录页和验证码。",
      tc_p2_t: "派",
      tc_p2_p: "只有真的有新动静，才唤醒「值班长」读最近几条消息，判断谁该回、谁该跟进，把单子分给工位。",
      tc_p3_t: "想",
      tc_p3_p: "多个工位并行起草。每个工位只读三样东西：剧本、知识库和这个人的档案——不碰浏览器，互不抢焦点。",
      tc_p4_t: "发",
      tc_p4_p: "发送端永远一条一条发。填入前先重读页面，要是对方刚插了新话，立刻退回重写，绝不答非所问。",
      tc_p5_t: "核",
      tc_p5_p: "点了发送不算完，必须在刷新后的页面里亲眼看到那句话才算送达。没看到就标成「待核对」，绝不盲目重发。",
      tc_p6_t: "记",
      tc_p6_p: "更新这个人的档案：走到哪一步、确认了什么事实、下次何时跟进。下一轮只带档案，不拖着几个月前的长记录。",
      tc_s2_why: "为什么要拆开？浏览器同一时间只能由一双手操作，把「看网页」和「想怎么回」分开，既不会撞车，也能把剧本（怎么说）、知识库（能说什么）和档案（聊到哪了）清清楚楚隔开。",
      tc_s3_h: "发出去之前，先过五道校验。",
      tc_s3_p: "私信里最贵的错误，是发错人、发重了，或者发出去了自己还不知道。所以发送是整个系统规矩最严的一段。",
      tc_r1_t: "只找对的人",
      tc_r1_p: "只在指定收件箱里找已有联系人；两次找不到就停下汇报，绝不转去主页乱搜。",
      tc_r2_t: "不覆盖草稿",
      tc_r2_p: "如果输入框里留着你写了一半的话，立刻把控制权交给你，绝不直接清掉覆盖。",
      tc_r3_t: "填入再核对",
      tc_r3_p: "把整段文字填进空输入框后，立刻读回内容逐字比对，确认一字不差才进入下一步。",
      tc_r4_t: "只按一次发送",
      tc_r4_p: "发送前再确认对方没有新插话；有新消息就退回重写，绝不强行发出过时回复。",
      tc_r5_t: "亲眼看到才算成",
      tc_r5_p: "重读页面确认消息真的出现了才记为已发送；没看到就进「待核对」，绝不擅自重发。",
      tc_ex_label: "遇到意外情况时，它怎么做",
      tc_ex_th1: "情况",
      tc_ex_th2: "处理方式",
      tc_ex1_k: "登录、验证码、人脸验证",
      tc_ex1_v: "把窗口交给你；你通过后原任务接着跑，从不尝试绕过。",
      tc_ex2_k: "发送中途你点了停止",
      tc_ex2_v: "已提交的内容标为「结果未确认」，等你核对后再继续，不误判成未发送。",
      tc_ex3_k: "对方连着发来两条",
      tc_ex3_v: "后一条退回重写：先看对方新说了什么，再决定还要不要发。",
      tc_ex4_k: "两次都发送失败",
      tc_ex4_v: "这条转为人工处理，不再自动死磕；其他对话照常进行。",
      tc_ex5_k: "群聊、图片、语音、视频",
      tc_ex5_v: "不参与，也不猜测。群聊只归档；看不懂的消息交给你。",
      tc_s4_h: "诚实的边界：这些事，现在做不到。",
      tc_s4_p: "自动化能接走重复动作，接不走你的判断。把边界提前说清，比承诺「全自动」更有用。",
      tc_b1_t: "平台大幅改版",
      tc_b1_p: "它按页面语义结构找联系人和输入框，不依赖死坐标；但如果平台整体大改版，适配规则仍需要更新。",
      tc_b2_t: "账号风控与合规",
      tc_b2_p: "回复前会停顿、巡检带随机间隔，但没有任何对抗平台检测的手段。每日上限和平台条款仍需你自己把关。",
      tc_b3_t: "模型偶尔会读错话",
      tc_b3_p: "语义误判客观存在。这正是「需要你处理」的意义：宁可暂停这一条，也不瞎猜着往外发。",
      tc_b4_t: "只处理文字消息",
      tc_b4_p: "遇到纯图片、语音或视频时，它不会先转写再猜测，而是把整条对话原样交给你。",
      tc_b5_t: "需要联网与密钥",
      tc_b5_p: "资料留在本机，但每一句回复都通过你自己的 DeepSeek API 密钥生成，无法完全离线运行。",
      tc_b6_t: "不是无人公司",
      tc_b6_p: "它替你跑腿：盯收件箱、起草、输入、跟进。定价、承诺、投诉和接不接这一单，永远由你决定。",
      tc_cmp_label: "放在一起看",
      tc_cmp_c1: "云端群发工具",
      tc_cmp_c2: "自己写脚本",
      tc_cmp_c3: "浏览器插件",
      tc_cmp_r1: "用谁的登录态",
      tc_cmp_r1_1: "导入账号",
      tc_cmp_r1_2: "自己处理",
      tc_cmp_r1_3: "你的浏览器",
      tc_cmp_r1_4: "你的浏览器",
      tc_cmp_r2: "数据存在哪",
      tc_cmp_r2_1: "厂商服务器",
      tc_cmp_r2_2: "本机",
      tc_cmp_r2_3: "浏览器里",
      tc_cmp_r2_4: "你的 Mac 本机",
      tc_cmp_r3: "怎么改话术",
      tc_cmp_r3_1: "模板有限",
      tc_cmp_r3_2: "改代码",
      tc_cmp_r3_3: "几乎不能改",
      tc_cmp_r3_4: "改几页文档",
      tc_cmp_r4: "发错了谁兜底",
      tc_cmp_r4_1: "自己承担",
      tc_cmp_r4_2: "自己承担",
      tc_cmp_r4_3: "自己承担",
      tc_cmp_r4_4: "五道核对，拿不准交给你",
      tc_cmp_r5: "长期成本",
      tc_cmp_r5_1: "按坐席订阅",
      tc_cmp_r5_2: "维护人力",
      tc_cmp_r5_3: "低，但不会跟进",
      tc_cmp_r5_4: "自己的模型调用费",
      tc_foot_prompt: "想看 Kuplo 接下来往哪走？",
      tc_foot_cta: "看看接下来的计划 →"
    },
    en: {
      meta_home_title: "Kuplo · Creator outreach and DM follow-up for Mac",
      meta_home_desc: "Kuplo helps brands find creators, send invitations and follow up in web inboxes on Mac. Review requests such as price changes yourself.",
      meta_tech_title: "How It Works · Kuplo",
      meta_tech_desc: "Learn how Kuplo reads web inboxes, drafts replies with DeepSeek and asks you to review messages.",
      meta_changelog_title: "Changelog · Kuplo",
      meta_changelog_desc: "Release notes and milestones for Kuplo for macOS.",
      meta_next_title: "What’s Next · Kuplo",
      meta_next_desc: "See plans for suggested reply rules, sharing and tools.",
      meta_about_title: "About · Kuplo",
      meta_about_desc: "Why I built Kuplo, and the principles behind it.",
      meta_download_title: "Download for Mac · Kuplo",
      meta_download_desc: "Download Kuplo for Apple Silicon Macs (macOS 13+) with first-launch installation steps.",
      og_desc: "Find creators and manage outreach on your Mac. See conversations that need your decision first.",
      skip: "Skip to content",
      brand_home: "Kuplo Home",
      nav_main: "Primary navigation",
      nav_mobile: "Mobile navigation",
      menu_open: "Open menu",
      menu_close: "Close menu",
      lang_toggle_text: "中文",
      lang_toggle_aria: "切换到中文",
      nav_home: "Home",
      nav_tech: "How it works",
      nav_changelog: "Changelog",
      nav_next: "Roadmap",
      nav_about: "About",
      nav_faq: "FAQ",
      cta_download: "Download for Mac",
      sys_req_inline: "Apple Silicon · macOS 13+ · DeepSeek API key required",
      demo: "See an example ↓",
      day_1_note: "Kuplo puts together a shortlist. You pick who to invite.",
      day_2_note: "Give Kuplo the event details and it drafts the invitation. With automatic sending enabled, it sends through your signed-in web inbox.",
      answer: "“At 2 pm. The tasting lasts about an hour.”",
      day_3_note: "Kuplo can answer from the schedule you provided. For unanswered invites, you choose how long to wait and how many times to follow up.",
      hero_l1: "Find creators.",

      hero_l2: "Keep up with replies.",

      hero_lede: "Kuplo is a Mac app for brands working with creators. Choose who to contact and it can send invitations and answer routine questions from your signed-in account. If someone asks for a different rate, it pauses for you.",
      hero_img_alt: "A request to find Melbourne food creators in Kuplo.",

      day_kicker: "Example campaign",
      day_h1: "Inviting local creators to a café opening",

      day_1_t: "Describe who you want to reach",
      day_1_p: "“Find Melbourne food creators with 10k–100k followers, preferably people who recently covered cafés.”",

      day_2_t: "Send invitations from your account",
      day_2_p: "“Hi! Our café opens in Melbourne next week. Would you like to join us for a tasting on Saturday afternoon?”",

      day_3_t: "Answer questions and follow up",
      day_3_p: "“What time does it start?”",

      pb_kicker: "Reply settings",
      pb_h1: "What can Kuplo answer?",
      pb_h2: "When should it ask?",
      pb_sub: "In Kuplo, a playbook is a set of instructions for handling replies. Write them in your own words. For example:",
      pb_tabs_aria: "Playbook views",
      pb_tab1_t: "Goal & stages",
      pb_tab1_p: "Ask if they’re interested before arranging a time.",
      pb_tab1_alt: "Playbook Goal and Stages screen showing an overall goal field and four progression stages.",
      pb_tab2_t: "Scenarios",
      pb_tab2_p: "Use the event schedule for timing questions. Ask me about fees.",
      pb_tab2_alt: "Playbook Scenarios screen showing a Common Scenarios document with the option to add new scenes.",
      pb_tab3_t: "Voice & tone",
      pb_tab3_p: "Reply in their language. Ask one question at a time.",
      pb_tab3_alt: "Playbook Voice and Tone screen configuring identity, pronouns, style, and live assistant rules.",

      ho_kicker: "Your decision",
      ho_h1: "“My rate is A$500 per video. Does that work?”",

      ho_sub: "If your rule says to check all rates with you, Kuplo pauses this conversation and shows the message and a suggested reply in your review queue. Other conversations can continue.",

      ho_wide_alt: "A review card with an incoming message and a suggested reply.",
      ho_caption: "Approve the draft or ask Kuplo to check whether editing is included.",

      faq_kicker: "Before you start",
      faq_1_q: "Will Kuplo send messages on my behalf?",
      faq_1_a: "Yes. When automatic replies are on, Kuplo can send from your signed-in account. Start with selected contacts and check the replies before expanding access.",
      faq_2_q: "What do I need to get started?",
      faq_2_a: "Use an Apple Silicon Mac with macOS 13 or later, Chrome, Edge or Chromium, and a DeepSeek key. Sign in to your web inbox for DMs. For creator data, Settings links to TikHub, Monid, Apify and Modash for optional keys.",
      faq_3_q: "Which platforms are supported?",
      faq_3_a: "Creator discovery covers a directory of 18 platforms. Messaging separately requires a signed-in web inbox and depends on its layout and your account permissions.",
      faq_4_q: "What does it cost?",
      faq_4_a: "Kuplo has no subscription fee during the public beta. DeepSeek charges for usage. Optional paid creator search services bill you separately.",
      faq_5_q: "Where does my data go?",
      faq_5_a: "Tasks, playbooks and lists stay on your Mac. DeepSeek receives relevant context for model requests. External creator searches send query details to the provider you choose.",
      faq_6_q: "Can Kuplo reply when my Mac is off?",
      faq_6_a: "No. Keep your Mac awake and online, leave Kuplo on duty and stay signed in to your web inbox.",
      foot_tag: "Creator outreach and DM follow-up for Mac.",
      foot_nav_aria: "Footer navigation",
      foot_col1: "Pages",
      foot_col2: "Download",
      foot_col3: "Requirements",
      foot_macos: "macOS 13 or later",
      foot_copy: "© 2026 Kuplo · Open source under MIT License",
      foot_note: "Conversations shown are examples.",

      // Changelog page
      cl_kicker: "Changelog",
      cl_h: "What’s new in Kuplo?",
      cl_sub: "Browse changes by version. Downloads and full release notes are on GitHub.",
      cl_releases_link: "Browse all GitHub Releases →",
      latest_label: "Latest release",
      cl_e35_date: "December 17, 2026 · Public beta",
      cl_e35_t: "Find creators in a sentence and review replies one card at a time",
      cl_e35_p: "See what each assistant is working on at the new 3D reply desk.",
      cl_e35_b1: "Try “Melbourne food creators with 10k–100k followers.” The directory covers 18 platforms. Search options and sign-in requirements vary.",
      cl_e35_b2: "Decisions only you can make come first, with urgent requests first in each group. Swipe through cards to approve a reply or ask for a change.",
      cl_e35_b3: "Settings now links to TikHub, Monid, Apify and Modash. Connect only the services you use.",
      cl_e34_date: "December 17, 2026 · Public preview",
      cl_e34_t: "Give instructions to inbox Bots",
      cl_e34_p: "Open Bots in the sidebar, choose an inbox and pick up where you left off.",
      cl_e34_b1: "Name a platform in New Task to route inbox work to its Bot. If the account is unclear, you choose.",
      cl_e34_b2: "For a cross-platform inbox review, Bots check each inbox in turn and report back on one page.",
      cl_e34_b3: "Give each Bot a name, a role and standing reply instructions. Contact records stay separate by inbox and contact.",
      cl_e1_date: "Nov 2026 · Public Preview",
      cl_e1_t: "First public preview",
      cl_e1_p: "Brought the full loop—finding people, outreach, DM replies, follow-ups, and clean human handoffs—onto your Mac for the first time.",
      cl_e1_b1: "Connects directly to your signed-in local Chrome, Edge, or Chromium—no passwords requested, every action visible live",
      cl_e1_b2: "Three-part plain-English playbook (Goal & stages, Scenarios, Voice & tone)—edit once and the next reply follows it",
      cl_e1_b3: "“Needs you” handoff queue that pauses on pricing changes, refunds, heated complaints, CAPTCHAs, or “Are you an AI?” questions",
      cl_e1_b4: "Local doc-based knowledge base with BYOK DeepSeek API support—all tasks and contact lists stay on your Mac",
      cl_e1_b5: "Dark mode and night-shift support so you can hand over the inbox overnight and review only what needs you in the morning",
      cl_next_prompt: "Curious where Kuplo is headed?",
      cl_next_cta: "See what I’m building next →",

      // What's Next page
      nx_kicker: "What’s Next",
      nx_h: "Can Kuplo learn from your edits?",
      nx_sub: "We’re working on a way to turn repeated edits into suggested rules. You decide which changes to accept. Sharing rules and adding tools are still in planning.",
      nx_st_now: "In progress",
      nx_st_dir: "Direction",
      nx_st_later: "Further out",
      nx_g1_t: "Learn from edited replies",
      nx_g1_lead: "If you often change “We can send a sample” to “Could you share your profile?”, Kuplo could suggest asking for a profile first next time.",
      nx_g1_now: "Already live today: editing a playbook takes effect on the very next DM, and notes you leave when taking over a “Needs you” thread are saved to that contact’s file for the next round.",
      nx_1_t: "Daily self-review",
      nx_1_p: "Compares which threads were handed back, what you actually sent, and which lines you edited.",
      nx_2_t: "Review suggested changes",
      nx_2_p: "Drafts a clear diff—which playbook section to change and which real threads back it up—without touching your files by default.",
      nx_3_t: "Decide what to use",
      nx_3_p: "Edit, accept or dismiss a suggestion. If a new rule requires more manual replies, the previous version will be restored.",
      nx_mem_k: "What will Kuplo remember?",
      nx_mem_v: "Rates, availability and shipping addresses can be saved per creator. Changes to how everyone is answered need your approval.",
      nx_diff_aria: "Sample SOP proposal",
      nx_diff_head: "Example: A creator needs time to think",
      nx_diff_del: "If they say “Let me think about it”, check back in three days.",
      nx_diff_add: "Gently ask whether it’s pricing, timing, or scope—only schedule a follow-up once they share the real blocker.",
      nx_diff_why: "Reason: You usually ask what the creator is unsure about before following up.",
      nx_diff_a1: "Accept",
      nx_diff_a2: "Edit",
      nx_diff_a3: "Reject",
      nx_g2_t: "Share reply rules",
      nx_g2_lead: "We’d like to let you share a template with teammates, including sample policies, common questions and example replies.",
      nx_4_t: "Replay before importing",
      nx_4_p: "Run the bundled sample threads before installing to see exactly how it handles real objections.",
      nx_5_t: "See what needs your attention",
      nx_5_p: "Compare replies to the same questions across templates and see which need edits.",
      nx_6_t: "Choose when to update",
      nx_6_p: "Review the author’s changes before choosing a new version.",
      nx_g3_t: "Connect other tools",
      nx_g3_lead: "For example, Kuplo could look up a shipment before answering a customer’s delivery question.",
      nx_g3_now: "You would see what information each service reads or sends before connecting it.",
      nx_7_t: "One-click install, strictly local",
      nx_7_p: "Every connector runs directly on your Mac—never routed through our servers.",
      nx_8_t: "Clear permissions & full logs",
      nx_8_p: "Review a plain permission sheet (what it reads, writes, or sends externally) before installing, with replayable call logs.",
      nx_9_t: "Mix skills with any playbook",
      nx_9_p: "The same shipping lookup could track both creator samples and customer orders.",
      nx_g4_t: "Other ideas",
      nx_g4_lead: "These features have no release date yet.",
      nx_10_t: "Team shifts",
      nx_10_p: "Show teammates where a conversation stands and what still needs a reply.",
      nx_11_t: "Replayable decisions",
      nx_11_p: "Rewind any message to inspect what Kuplo saw, which playbook line it read, and why it paused for you.",
      nx_12_t: "Account health dashboard",
      nx_12_p: "See sending limits, active hours and reasons for pauses for each account.",
      nx_issue_prompt: "We’re finishing #1 first. The rest are directions, not promises—tell us which one matters most to you:",
      nx_issue_cta: "Open an issue on GitHub →",

      // About page
      ab_kicker: "About",
      ab_h: "Why I built Kuplo.",
      ab_byline: "I’m Long Zhijun.",
      ab_p1: "The reason I built Kuplo is simple: I’ve done operations work myself, and replying to DMs, following up, and repeating the same back-and-forth every day got genuinely annoying—so I built a tool to handle that part for me.",
      ab_p2: "I wanted to write down my sample policy once instead of answering the same question every day. Kuplo uses those notes to reply in my web inbox and leaves price changes to me.",
      ab_p3: "Right now I build and use it myself. If you have ideas or run into issues, feel free to leave a note on GitHub or reach out below!",
      ab_m_author_k: "Maker",
      ab_m_author_v: "Long Zhijun (龙致君)",
      ab_m0_k: "Website",
      ab_m_email_k: "Email",
      ab_m1_k: "Repo & source",
      ab_m_lic_k: "License",
      ab_m_lic_v: "MIT License",
      ab_m2_k: "Latest builds",
      ab_m2_v: "Download on GitHub Releases",
      ab_m3_k: "Feedback",
      ab_m3_v: "Leave a note on GitHub Issues",

      // Download page
      dl_kicker: "Download for Mac",
      dl_h: "Download Kuplo.",
      dl_sub: "Public beta for Apple Silicon Macs. Kuplo has no subscription fee during beta. Bring your own API keys; model and data providers bill separately.",
      dl_btn: "Download the latest DMG",
      dl_auto_note: "Your download is starting… If it didn’t begin automatically, click the button above.",
      dl_guide_label: "Install & first launch",
      dl_s1_t: "Drag into Applications",
      dl_s1_p: "Open the downloaded DMG and drag Kuplo into your Applications folder.",
      dl_s2_t: "Allow once on first launch",
      dl_s2_p: "This public preview isn’t Apple-notarized yet, so macOS will show an unverified developer warning the first time you open it. Open System Settings → Privacy & Security, scroll to the bottom, and click “Open Anyway”. You only need to do this once.",
      dl_s2_tip: "If macOS says the app is damaged or can’t be opened, run this line in Terminal to clear the quarantine flag:",
      dl_copy: "Copy",
      dl_copied: "Copied",
      dl_s3_t: "Start your shift in 3 steps",
      dl_s3_p: "Launch Kuplo and follow the 3-step setup: connect your local Chrome / Edge / Chromium, paste your DM inbox URL, and add your DeepSeek API key.",
      dl_m1_k: "Version",
      dl_m_lic_k: "License",
      dl_m_lic_v: "MIT License · Free & open source",
      dl_m2_k: "System",
      dl_m2_v: "macOS 13 (Ventura) or later · M1 / M2 / M3 / M4",
      dl_m3_k: "Requirements",
      dl_m3_v: "Chrome / Edge / Chromium · DeepSeek API key",
      dl_m4_k: "All releases",
      dl_m5_k: "Need help?",
      dl_foot_prompt: "Want to see how it runs locally first?",
      dl_foot_cta: "Read how it works →",

      // How It Works page
      tc_kicker: "How it works",
      tc_h: "How does Kuplo read and send messages?",
      tc_sub: "Kuplo reads conversations in your signed-in web inbox on your Mac. It sends relevant context to DeepSeek to draft replies. When automatic replies are enabled, Kuplo sends them from the same web page.",
      tc_stack: "macOS · Local service (127.0.0.1 only) · DeepSeek Harness · Playwright · Your Chrome / Edge / Chromium",
      tc_flow_aria: "Local architecture components",
      tc_s1_h: "Three local roles, one browser.",
      tc_s1_p: "Everything coordinates inside your Mac—no cloud server decides for you, and nothing leaves your machine except the text needed to draft a single reply.",
      tc_a1_t: "App UI & local service",
      tc_a1_p: "A local service listening only on 127.0.0.1 powers the app and manages queues, playbooks, and contact files. No account login—quit the app and it stops.",
      tc_a2_t: "Execution engine",
      tc_a2_p: "Shifts, drafting, and sending run through DeepSeek Harness—spinning up per turn, exiting cleanly when done, and resuming context next round.",
      tc_a3_t: "Your browser",
      tc_a3_p: "Playwright drives your local Chrome-family browser with a dedicated work profile: sign in once and reuse it. No passwords requested, no daily cookies copied, always visible beside you.",
      tc_a4_t: "Stored in ~/.Kuplo",
      tc_a4_p: "Tasks, playbooks, knowledge docs, thread files, and logs all live in one local folder. Your API key sits in a locked-down file and is only injected at call time.",
      tc_s2_h: "Life of a DM: six steps, stoppable at every one.",
      tc_s2_p: "Rather than letting one agent click blindly from start to finish, Kuplo splits shift work into a six-step pipeline—Watch, Assign, Draft, Send, Verify, Record—so one stuck thread never stalls the rest.",
      tc_p1_t: "Watch",
      tc_p1_p: "A lightweight page script scans your inbox list at random intervals—zero model calls, never opening chats, while spotting login walls and CAPTCHAs.",
      tc_p2_t: "Assign",
      tc_p2_p: "Only when something actually changes does the shift lead wake up, read recent messages, decide who needs a reply or follow-up, and assign workers.",
      tc_p3_t: "Draft",
      tc_p3_p: "Multiple workers draft in parallel using three inputs—your playbook, knowledge docs, and that person’s file—without touching the browser.",
      tc_p4_t: "Send",
      tc_p4_p: "Sends strictly one message at a time. Re-reads the thread before typing; if the other person just chimed in, it backs off and rewrites.",
      tc_p5_t: "Verify",
      tc_p5_p: "Clicking send isn’t enough—Kuplo checks a fresh page snapshot to confirm the message actually appeared. Uncertain results go to “Needs check”, never blindly resent.",
      tc_p6_t: "Record",
      tc_p6_p: "Updates that person’s file with stage, confirmed facts, and next follow-up date—so future rounds stay sharp instead of dragging months of chat logs.",
      tc_s2_why: "Why split it up? Only one pair of hands can drive a browser at a time. Separating page reading from drafting prevents collisions and keeps playbooks (how to talk), docs (what’s true), and files (where this thread stands) cleanly decoupled.",
      tc_s3_h: "Five checks before anything goes out.",
      tc_s3_p: "The costliest DM mistakes are messaging the wrong person, double-sending, or losing track of what went out. Sending is therefore the strictest part of Kuplo.",
      tc_r1_t: "Match the right contact",
      tc_r1_p: "Looks only inside the target inbox for existing contacts; stops after two misses instead of searching profiles blindly.",
      tc_r2_t: "Never overwrite drafts",
      tc_r2_p: "If the input box already holds an unfinished message, Kuplo hands control straight to you instead of wiping it.",
      tc_r3_t: "Fill & read back",
      tc_r3_p: "Enters the full text into an empty box, reads it back character-for-character, and only proceeds on an exact match.",
      tc_r4_t: "Press send once",
      tc_r4_p: "Checks once more for new incoming messages right before sending—if anything arrived, it rewrites instead of sending stale copy.",
      tc_r5_t: "Verify on screen",
      tc_r5_p: "Re-reads the page to confirm the sent bubble actually rendered; if not, marks it for your check and never auto-resends.",
      tc_ex_label: "How it handles edge cases",
      tc_ex_th1: "Situation",
      tc_ex_th2: "What Kuplo does",
      tc_ex1_k: "Login wall, CAPTCHA, or ID check",
      tc_ex1_v: "Hands the browser window to you; once you pass it, the same task resumes. Never attempts to bypass.",
      tc_ex2_k: "You hit Stop mid-send",
      tc_ex2_v: "Anything already submitted is marked “Unconfirmed” for you to verify—never assumed unsent.",
      tc_ex3_k: "They send two messages in a row",
      tc_ex3_v: "Backs out and rewrites after reading the newest message first.",
      tc_ex4_k: "Two failed send attempts",
      tc_ex4_v: "Hands that thread to you instead of looping retries; all other threads continue normally.",
      tc_ex5_k: "Group chats, images, voice, or video",
      tc_ex5_v: "Never joins or guesses. Group chats are archived; non-text media goes straight to you.",
      tc_s4_h: "Honest boundaries: what it can’t do today.",
      tc_s4_p: "Automation can take over repetitive clicks, not your judgment. Stating limits clearly beats promising magic.",
      tc_b1_t: "Major platform redesigns",
      tc_b1_p: "Kuplo locates contacts and inputs by page structure rather than fixed pixels, but major site overhauls still require rule updates.",
      tc_b2_t: "Account limits & platform rules",
      tc_b2_p: "It pauses naturally and scans on random intervals, with zero anti-detection tricks. Daily volume and platform terms remain your responsibility.",
      tc_b3_t: "Models can misread nuance",
      tc_b3_p: "Language models aren’t infallible—that’s why “Needs you” exists: pause whenever unsure instead of guessing.",
      tc_b4_t: "Text messages only",
      tc_b4_p: "Images, voice notes, and videos aren’t transcribed or guessed; they are handed directly to you.",
      tc_b5_t: "Requires internet & your key",
      tc_b5_p: "Your files stay on your Mac, but drafting replies calls DeepSeek over the internet using your own API key.",
      tc_b6_t: "Not an autonomous company",
      tc_b6_p: "It handles the legwork—watching inboxes, drafting, typing, following up. Pricing, commitments, complaints, and deal calls are always yours.",
      tc_cmp_label: "Side by side",
      tc_cmp_c1: "Cloud blasters",
      tc_cmp_c2: "DIY scripts",
      tc_cmp_c3: "Browser extensions",
      tc_cmp_r1: "Whose session",
      tc_cmp_r1_1: "Uploaded logins",
      tc_cmp_r1_2: "Roll your own",
      tc_cmp_r1_3: "Your browser",
      tc_cmp_r1_4: "Your browser",
      tc_cmp_r2: "Where data lives",
      tc_cmp_r2_1: "Vendor servers",
      tc_cmp_r2_2: "Local machine",
      tc_cmp_r2_3: "In browser",
      tc_cmp_r2_4: "Your Mac",
      tc_cmp_r3: "Changing tone",
      tc_cmp_r3_1: "Rigid templates",
      tc_cmp_r3_2: "Edit code",
      tc_cmp_r3_3: "Hardly editable",
      tc_cmp_r3_4: "Edit plain docs",
      tc_cmp_r4: "Mistake safety",
      tc_cmp_r4_1: "On you",
      tc_cmp_r4_2: "On you",
      tc_cmp_r4_3: "On you",
      tc_cmp_r4_4: "5 checks + human handoff",
      tc_cmp_r5: "Ongoing cost",
      tc_cmp_r5_1: "Per-seat SaaS",
      tc_cmp_r5_2: "Dev maintenance",
      tc_cmp_r5_3: "Low, no follow-up",
      tc_cmp_r5_4: "Your own model API usage",
      tc_foot_prompt: "Curious where Kuplo is headed next?",
      tc_foot_cta: "See what’s next →"
    }
  };

  const nav = document.getElementById("nav");
  const burger = nav.querySelector(".burger");
  const mnav = document.getElementById("mnav");
  const langToggle = document.getElementById("lang-toggle");
  const tabs = [...document.querySelectorAll(".pb-tabs [role=tab]")];
  const shot = document.getElementById("pb-shot");
  const pageKey = (document.body && document.body.dataset.page) || "home";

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

    const titleKey = `meta_${pageKey}_title`;
    const descKey = `meta_${pageKey}_desc`;
    if (t[titleKey]) document.title = t[titleKey];
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && t[descKey]) descMeta.setAttribute("content", t[descKey]);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && t[titleKey]) ogTitle.setAttribute("content", t[titleKey]);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", t[descKey] || t.og_desc);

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
    if (!shot || shot.getAttribute("src") === tab.dataset.shot) return;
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

  const releaseTag = document.getElementById("release-tag");
  if (releaseTag) {
    fetch("https://api.github.com/repos/lonzhijun/Kuplo/releases/latest", { cache: "no-store" })
      .then(res => res.ok ? res.json() : null)
      .then(rel => { if (rel && rel.tag_name) releaseTag.textContent = " " + rel.tag_name; })
      .catch(() => {}); // The latest release link also works without the API.
  }

  // download page: auto-start when navigated via ?auto=1 & copy helper
  if (pageKey === "download") {
    const dlLink = document.getElementById("dl-direct");
    const dlStatus = document.getElementById("dl-status");
    const dlVersion = document.getElementById("dl-version");
    const RELEASE_PAGE = "https://github.com/lonzhijun/Kuplo/releases/latest";

    // Keep the button on the newest release; upgrade it to a direct DMG link when the API answers.
    const useLatestRelease = async () => {
      try {
        const res = await fetch("https://api.github.com/repos/lonzhijun/Kuplo/releases/latest", {
          cache: "no-store",
          signal: AbortSignal.timeout(6000),
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!res.ok) return;
        const rel = await res.json();
        const dmg = (rel.assets || []).find((a) => /-macOS-arm64\.dmg$/i.test(a.name || ""));
        if (dmg && dlLink) dlLink.href = dmg.browser_download_url;
        if (dlVersion && rel.tag_name) dlVersion.textContent = `${rel.tag_name} · Apple Silicon (arm64)`;
        if (!dmg && dlLink) dlLink.href = RELEASE_PAGE;
      } catch (_e) {}
    };

    (async () => {
      await useLatestRelease();
      try {
        const url = new URL(location.href);
        if (url.searchParams.get("auto") === "1" && dlLink && dlLink.href !== RELEASE_PAGE) {
          if (dlStatus) dlStatus.hidden = false;
          url.searchParams.delete("auto");
          history.replaceState(null, "", url.pathname + url.search + url.hash);
          window.setTimeout(() => {
            const a = document.createElement("a");
            a.href = dlLink.href;
            a.setAttribute("download", "");
            a.style.display = "none";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
          }, 450);
        }
      } catch (_e) {}
    })();

    document.querySelectorAll("[data-copy]").forEach((btn) => {
      let timer = null;
      btn.addEventListener("click", () => {
        const text = btn.dataset.copy || "";
        const markCopied = () => {
          btn.classList.add("is-copied");
          btn.textContent = DICT[currentLang].dl_copied;
          if (timer) window.clearTimeout(timer);
          timer = window.setTimeout(() => {
            btn.classList.remove("is-copied");
            btn.textContent = DICT[currentLang].dl_copy;
          }, 2000);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(markCopied).catch(() => {});
        } else {
          try {
            const ta = document.createElement("textarea");
            ta.value = text;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
            markCopied();
          } catch (_e) {}
        }
      });
    });
  }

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
