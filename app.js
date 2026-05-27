const REGION_GATE_API = "https://ipapi.co/json/";
const REGION_GATE_CACHE_KEY = "heang_region_gate_v1";
const REGION_GATE_CACHE_MS = 30 * 60 * 1000;
const REGION_GATE_BLOCKED_COUNTRIES = new Set(["CN"]);
const REGION_GATE_PREVIEW = new URLSearchParams(window.location.search).get("regionPreview") === "block";

const pages = {
  home: {
    title: "宇航 | 用 AI 扩展个人生产力",
    nav: "首页",
    render: renderHome,
  },
  projects: {
    title: "项目档案 | 宇航",
    nav: "项目",
    render: renderProjects,
  },
  news: {
    title: "创作日志 | 宇航",
    nav: "动态",
    render: renderNews,
  },
  docs: {
    title: "文档中心 | 宇航",
    nav: "文档",
    render: renderDocs,
  },
  skills: {
    title: "Skills 星图 | 宇航",
    nav: "Skills",
    render: renderSkills,
  },
  monitor: {
    title: "服务监控 | 宇航",
    nav: "监控",
    render: renderMonitor,
  },
  about: {
    title: "关于宇航 | 贺昂",
    nav: "关于",
    render: renderAbout,
  },
};

const projectData = [
  {
    name: "星匣画廊",
    kind: "creative",
    tag: "AI IMAGE GACHA",
    text: "免费随机生图与公开画廊，把每一次不可预知的生成变成可分享的卡牌记录。",
    url: "https://xingxia.heang.top",
    image: "./assets/mission-control.png",
  },
  {
    name: "Lumi U盘启动器",
    kind: "tools",
    tag: "AI WORKSTATION",
    text: "面向个人创作生产线的桌面 AI 控制台，连接模型、手机代理与自动化任务。",
    url: "https://lumiu.heang.top",
    image: "./assets/hero-orbit.png",
  },
  {
    name: "API 中转站",
    kind: "infrastructure",
    tag: "MODEL ACCESS",
    text: "统一模型接入、授权与调用记录，为多个创作产品提供稳定的底层入口。",
    url: "https://api.heang.top",
    image: "./assets/api-gateway.png",
  },
  {
    name: "服务器监控",
    kind: "infrastructure",
    tag: "OPERATIONS",
    text: "观察节点在线状态、资源曲线与服务健康度，把维护工作压缩成清晰视图。",
    url: "#/monitor",
    image: "./assets/monitor-hub.png",
  },
  {
    name: "技术日报",
    kind: "creative",
    tag: "DAILY BRIEFING",
    text: "追踪技术热点与 GitHub Trending，将每天值得关注的变化整理成清晰记录。",
    url: "https://heang.top/news.html",
    image: "./assets/daily-briefing.png",
  },
  {
    name: "YuHang-Skill",
    kind: "tools",
    tag: "AGENT SKILLS",
    text: "把决策方式、工程能力与创作流程组织成可复用的数字分身技能集。",
    url: "https://github.com/rfdiosuao/YuHang-Skill",
    image: "./assets/skills-constellation.png",
  },
  {
    name: "飞书文档库",
    kind: "tools",
    tag: "KNOWLEDGE BASE",
    text: "培训体系、部署说明与交付资料的统一知识入口。",
    url: "#/docs",
    image: "./assets/feishu-library.png",
  },
  {
    name: "ManJu Creator",
    kind: "creative",
    tag: "AI STORY STUDIO",
    text: "面向叙事与短视频生产的 AI 创作项目，组织镜头、分镜与成片表达。",
    url: "https://github.com/rfdiosuao/Yuhang-ManJu",
    image: "./assets/manju-studio.png",
  },
];

const articles = [
  {
    date: "2026.05",
    title: "把随机生图做成一场抽卡式创作体验",
    text: "星匣画廊的产品思路：隐藏提示词、保留惊喜，同时把愿意公开的结果沉淀成画廊。",
    category: "VibeCoding",
  },
  {
    date: "2026.05",
    title: "一个人如何搭起 AI 创作工作台",
    text: "从模型接入、资产管理到自动发布，让不同工具真正组成一条可持续的流程。",
    category: "Workflow",
  },
  {
    date: "2026.04",
    title: "把项目入口做成长期可维护的档案",
    text: "项目页不只是链接集合，也需要准确指向真实产品、文档和线上服务，避免用户在站内迷路。",
    category: "Product",
  },
];

const skills = [
  ["IMAGE", "生图编排", "管理提示词、图生图和画廊沉淀的连续流程。"],
  ["PHONE", "移动执行", "把手机端操作转换成可复现、可审计的任务。"],
  ["VIDEO", "短视频生产", "组合素材、配音和画面节奏，输出可发布内容。"],
  ["OPS", "服务诊断", "检查运行状态、网关连接和线上异常。"],
  ["DOC", "文档交付", "整理操作手册、部署流程与客户交付信息。"],
  ["PUBLISH", "多端发布", "将成品同步到需要触达的展示和内容渠道。"],
];

function icon(id) {
  return `<svg class="icon" aria-hidden="true"><use href="#icon-${id}"></use></svg>`;
}

function routeKey() {
  const key = window.location.hash.replace(/^#\/?/, "").split("/")[0] || "home";
  return pages[key] ? key : "home";
}

function navigate(key) {
  window.location.hash = `/${key}`;
}

function linkTo(target, label, tone = "secondary") {
  const href = target.startsWith("#") ? target : target;
  const external = target.startsWith("http") ? ` target="_blank" rel="noreferrer"` : "";
  return `<a class="button button-${tone}" href="${href}"${external}>${label}${icon("arrow")}</a>`;
}

function layout(key, content) {
  return `
    <div class="space-field" aria-hidden="true"><span></span><span></span><span></span></div>
    <header class="site-header">
      <a class="brand" href="#/home" aria-label="宇航首页">
        <span class="brand-orbit"><span>H</span></span>
        <span><strong>宇航</strong><em>HEANG.TOP / ORBITAL STUDIO</em></span>
      </a>
      <button class="menu-button" type="button" data-menu aria-label="展开导航">${icon("grid")}</button>
      <nav class="main-nav" aria-label="主导航">
        ${Object.entries(pages)
          .map(([route, page]) => `<a href="#/${route}" class="${key === route ? "active" : ""}">${page.nav}</a>`)
          .join("")}
      </nav>
      <a class="contact-chip" href="#/about">${icon("mail")} 联系我</a>
    </header>
    <main class="page" data-page="${key}">${content}</main>
    <footer class="site-footer">
      <div class="footer-identity">
        <img src="./assets/avatar.png" loading="lazy" alt="宇航角色头像" />
        <div><strong>宇航 / 贺昂</strong><p>用 AI 放大个人生产力，构建长期运行的创作轨道。</p></div>
      </div>
      <div class="footer-links">
        <a href="#/projects">项目档案</a>
        <a href="#/docs">文档</a>
        <a href="https://xingxia.heang.top" target="_blank" rel="noreferrer">星匣画廊</a>
        <a href="https://x.com/rfdiosuao" target="_blank" rel="noreferrer">${icon("x")} X 平台</a>
        <a href="https://github.com/rfdiosuao" target="_blank" rel="noreferrer">${icon("github")} GitHub</a>
        <a href="mailto:heang-agent@qq.com">heang-agent@qq.com</a>
      </div>
      <p class="copyright">Copyright © 2026 Heang. Local creative preview.</p>
    </footer>
  `;
}

function pageIntro(kicker, title, text, right = "") {
  return `
    <section class="page-intro reveal">
      <div>
        <p class="eyebrow">${kicker}</p>
        <h1>${title}</h1>
        <p class="intro-text">${text}</p>
      </div>
      ${right}
    </section>
  `;
}

function renderHome() {
  return `
    <section class="home-hero">
      <img class="hero-image" src="./assets/hero-orbit.png" alt="宇航在星空中的主题插画" />
      <div class="hero-veil"></div>
      <div class="hero-content reveal">
        <p class="eyebrow">HEANG / PERSONAL AI STUDIO</p>
        <h1>一个人的<br /><span>深空工作台</span></h1>
        <p class="hero-lead">我是宇航。把 AI 创作、产品实现和自动化交付连接起来，让一个人的想法也能沿轨道稳定抵达。</p>
        <div class="hero-actions">
          ${linkTo("#/projects", "查看项目", "primary")}
          ${linkTo("https://xingxia.heang.top", "进入星匣画廊", "ghost")}
        </div>
      </div>
      <aside class="mission-card reveal delay-2">
        <span class="live"><i></i> CURRENT MISSION</span>
        <strong>VibeCoding · 星匣画廊</strong>
        <p>免费、随机、可公开分享的抽卡式 AI 生图体验。</p>
        <a href="https://xingxia.heang.top" target="_blank" rel="noreferrer">探索项目 ${icon("arrow")}</a>
      </aside>
    </section>
    <section class="signal-strip reveal delay-2">
      <div><b>08</b><span>产品与实验</span></div>
      <div><b>AI</b><span>创作主航道</span></div>
      <div><b>24/7</b><span>自动流程</span></div>
      <p>从可用原型到在线作品，我偏爱真正跑起来的产品。</p>
    </section>
    <section class="intro-video reveal delay-1" id="intro-video">
      <div class="intro-video-copy">
        <p class="eyebrow">FEATURE FILM / VIBECODING</p>
        <h2>&#20174;&#24819;&#27861;&#21040;&#24037;&#20316;&#27969;&#65292;&#19968;&#27573;&#21487;&#20197;&#30452;&#25509;&#25773;&#25918;&#30340;&#33258;&#25105;&#20171;&#32461;</h2>
        <p>&#29992;&#31449;&#28857;&#32032;&#26448;&#19982;&#26412;&#22320;&#22768;&#38899;&#21019;&#20316;&#30340; 16:9 &#30693;&#29255;&#65292;&#35760;&#24405; Codex&#12289;Claude Code&#12289;OpenClaw&#12289;Hermes &#19982; Trae &#32452;&#25104;&#30340; Agent &#24037;&#20316;&#27969;&#30740;&#31350;&#19982;&#33853;&#22320;&#36807;&#31243;&#12290;</p>
        <div class="video-badges" aria-label="Video details">
          <span>16:9</span>
          <span>Local Voice</span>
          <span>Agent Workflow</span>
          <span>VibeCoding</span>
        </div>
      </div>
      <div class="intro-video-frame">
        <video controls playsinline preload="metadata" poster="./assets/heang-personal-intro-20260527-poster.jpg">
          <source src="./assets/heang-personal-intro-20260527.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
    <section class="home-feature">
      <div class="feature-copy reveal">
        <p class="eyebrow">CREATIVE ORBIT</p>
        <h2>把创作灵感<br />组织成产品</h2>
        <p>每一个站点都不是展示壳：它要能生成、能管理、能发布，也能让人记住其中的人物与气质。</p>
        ${linkTo("#/about", "认识宇航", "quiet")}
      </div>
      <div class="featured-projects">
        ${projectData
          .slice(0, 3)
          .map(
            (project, index) => `
          <article class="feature-row reveal delay-${index + 1}">
            <span>0${index + 1}</span>
            <div><small>${project.tag}</small><h3>${project.name}</h3><p>${project.text}</p></div>
            <a href="${project.url}" ${project.url.startsWith("http") ? 'target="_blank" rel="noreferrer"' : ""} aria-label="查看 ${project.name}">${icon("arrow")}</a>
          </article>`,
          )
          .join("")}
      </div>
    </section>
    <section class="visual-pair">
      <figure class="studio-scene reveal">
        <img src="./assets/mission-control.png" loading="lazy" alt="宇航在智能工作台中的插画" />
        <figcaption><span>STUDIO 01</span>产品、模型与自动化在同一张星图里协作。</figcaption>
      </figure>
      <section class="journal-panel reveal delay-1">
        <div class="section-title"><p class="eyebrow">RECENT SIGNALS</p><a href="#/news">全部动态 ${icon("arrow")}</a></div>
        ${articles.slice(0, 2).map(renderArticle).join("")}
      </section>
    </section>
  `;
}

function renderProjects() {
  return `
    ${pageIntro("MISSION ARCHIVE", "项目档案", "这里记录正在运行或持续打磨的产品。每一项都对应一个实际问题，以及一条可以长期迭代的解决路径。", `
      <div class="filter-rail" role="group" aria-label="项目分类">
        <button class="active" data-filter="all">全部</button>
        <button data-filter="creative">创作</button>
        <button data-filter="tools">工具</button>
        <button data-filter="infrastructure">基础设施</button>
      </div>`)}
    <section class="project-grid" data-projects>
      ${projectData.map(renderProject).join("")}
    </section>
    <section class="project-callout reveal">
      <img src="./assets/sticker-hello.png" loading="lazy" alt="宇航角色挥手贴纸" />
      <div>
        <p class="eyebrow">NEXT LAUNCH</p>
        <h2>正在继续扩张的创作轨道</h2>
        <p>我在把 AI 生图、内容生产与个人 Agent 工作站连接得更紧。新实验会持续加入这份档案。</p>
      </div>
      ${linkTo("#/about", "开始交流", "primary")}
    </section>
  `;
}

function renderProject(project, index) {
  return `
    <article class="project-card reveal delay-${(index % 3) + 1}" data-kind="${project.kind}">
      <img src="${project.image}" loading="lazy" alt="${project.name} 视觉封面" />
      <div class="project-meta">
        <small>${project.tag}</small>
        <h2>${project.name}</h2>
        <p>${project.text}</p>
        <a href="${project.url}" ${project.url.startsWith("http") ? 'target="_blank" rel="noreferrer"' : ""}>查看项目 ${icon("arrow")}</a>
      </div>
    </article>
  `;
}

function renderNews() {
  return `
    ${pageIntro("FIELD NOTES", "创作日志", "不只发布结果，也记录从想法到上线的判断、试错与落地过程。")}
    <section class="journal-layout">
      <article class="lead-story reveal">
        <img src="./assets/mission-control.png" loading="lazy" alt="宇航工作台主题图" />
        <div>
          <span>FEATURED / VIBECODING</span>
          <h2>星匣画廊：把免费生图变成有惊喜的公开创作现场</h2>
          <p>它并不要求用户先成为提示词专家。随机抽卡遮住生成前的答案，在完成之后再把分享决定交还给创作者。</p>
          ${linkTo("https://xingxia.heang.top", "打开作品", "primary")}
        </div>
      </article>
      <div class="article-stack">${articles.map(renderArticle).join("")}</div>
    </section>
  `;
}

function renderArticle(article) {
  return `
    <article class="article-row reveal">
      <time>${article.date}</time>
      <div><small>${article.category}</small><h3>${article.title}</h3><p>${article.text}</p></div>
      ${icon("arrow")}
    </article>
  `;
}

function renderDocs() {
  const docs = [
    ["飞书文档库（原站入口）", "部署说明与交付文档仍保留在线上。", "https://heang.top/docs.html"],
    ["星匣画廊说明", "随机生图、公开规则与画廊管理流程。", "https://xingxia.heang.top"],
    ["API 接入文档", "模型网关与请求格式的统一入口。", "https://api.heang.top"],
  ];
  return `
    ${pageIntro("KNOWLEDGE BASE", "文档中心", "面向使用与交付的知识索引。用更少寻找时间，把精力放回真正的创作和构建。")}
    <section class="docs-layout">
      <aside class="docs-index reveal">
        <p class="eyebrow">INDEX</p>
        <span class="active">入门与产品</span>
        <span>部署与服务</span>
        <span>创作工作流</span>
        <span>常见问题</span>
        <img src="./assets/sticker-reading.png" loading="lazy" alt="宇航角色阅读贴纸" />
      </aside>
      <div class="docs-cards">
        ${docs
          .map(
            ([name, text, href]) => `
            <a class="doc-card reveal" href="${href}" ${href.startsWith("http") ? 'target="_blank" rel="noreferrer"' : ""}>
              ${icon("book")}<div><h2>${name}</h2><p>${text}</p></div>${icon("arrow")}
            </a>`,
          )
          .join("")}
        <article class="doc-note reveal">
          <p class="eyebrow">PRINCIPLE</p>
          <h2>文档是产品体验的一部分</h2>
          <p>部署说明、使用路径与异常处理，需要和界面本身一样清晰。这也是我对可交付产品的基本要求。</p>
        </article>
      </div>
    </section>
  `;
}

function renderSkills() {
  return `
    ${pageIntro("SKILL CONSTELLATION", "技能星图", "将反复出现的创作与工程工作整理为可调用的能力模块，让每次执行都从更高的位置开始。")}
    <section class="skill-orbit">
      <div class="skill-list">
        ${skills
          .map(
            ([badge, name, text], index) => `
            <article class="skill-card reveal delay-${index % 3}">
              <b>${badge}</b><div><h2>${name}</h2><p>${text}</p></div><a href="#/docs" aria-label="查看 ${name} 文档">${icon("arrow")}</a>
            </article>`,
          )
          .join("")}
      </div>
      <aside class="skill-profile reveal">
        <img src="./assets/avatar.png" loading="lazy" alt="宇航人物头像" />
        <p class="eyebrow">CURATOR</p>
        <h2>宇航的工具轨道</h2>
        <p>技术不是陈列品，只有嵌入真正的工作流程，才会变成可复用的生产力。</p>
        ${linkTo("#/projects", "查看实践", "quiet")}
      </aside>
    </section>
  `;
}

function renderMonitor() {
  const services = [
    ["heang.top", "ONLINE", "个人官网", "12 ms"],
    ["xingxia.heang.top", "ONLINE", "星匣画廊", "34 ms"],
    ["lumiu.heang.top", "ONLINE", "Lumi 工作台", "29 ms"],
    ["api.heang.top", "CHECKING", "模型网关", "--"],
  ];
  return `
    ${pageIntro("ORBIT STATUS", "服务监控", "站点与核心服务的运行窗口。页面只呈现必要信息，让异常更容易被第一时间看见。")}
    <section class="monitor-panel reveal">
      <div class="monitor-head">
        <div><span class="live"><i></i> SYSTEM SIGNAL</span><h2>服务航道</h2></div>
        <p>最近检查 / 2026.05.26 · 本地概念预览</p>
      </div>
      <div class="service-table">
        ${services
          .map(
            ([host, status, name, latency]) => `
          <div class="service-row">
            <div><strong>${host}</strong><span>${name}</span></div>
            <em class="${status === "ONLINE" ? "ok" : "wait"}">${status}</em>
            <code>${latency}</code>
          </div>`,
          )
          .join("")}
      </div>
    </section>
    <section class="metric-band">
      <article class="reveal"><span>UPTIME</span><strong>99.9%</strong><p>稳定性目标</p></article>
      <article class="reveal delay-1"><span>PROJECTS</span><strong>08</strong><p>在线与迭代中</p></article>
      <article class="reveal delay-2"><span>PIPELINES</span><strong>AI</strong><p>生成与发布</p></article>
    </section>
  `;
}

function renderAbout() {
  return `
    <section class="about-hero">
      <div class="about-copy reveal">
        <p class="eyebrow">ABOUT / HEANG</p>
        <h1>宇航<br /><span>贺昂</span></h1>
        <p>我关注个人如何借助 AI 构建真实可运行的产品：能被人使用、能继续维护、也能表达自己的审美和判断。</p>
        <div class="identity-facts">
          <div>${icon("pin")} 中国 · 个人创作者</div>
          <div>${icon("spark")} AI 产品与自动化</div>
          <div>${icon("mail")} heang-agent@qq.com</div>
        </div>
      </div>
      <figure class="portrait reveal delay-1">
        <img src="./assets/avatar.png" loading="lazy" alt="宇航主题人物肖像" />
      </figure>
    </section>
    <section class="about-body">
      <article class="manifesto reveal">
        <p class="eyebrow">MANIFESTO</p>
        <h2>让一个人的想法<br />拥有团队级执行力</h2>
        <p>我把产品原型、生成式创作、系统部署和内容发布连接起来。目标不是把所有事情自动化，而是让精力集中在真正影响作品质量的决策上。</p>
      </article>
      <section class="contact-panel reveal delay-1">
        <p class="eyebrow">CONTACT</p>
        <h2>建立连接</h2>
        <a href="mailto:heang-agent@qq.com">${icon("mail")} heang-agent@qq.com</a>
        <a href="https://qm.qq.com/q/BylTBTqBlm" target="_blank" rel="noreferrer">${icon("link")} 点击链接加入群聊【交流群】</a>
        <a href="https://xingxia.heang.top" target="_blank" rel="noreferrer">${icon("star")} 星匣画廊</a>
        <a href="https://lumiu.heang.top" target="_blank" rel="noreferrer">${icon("link")} Lumi</a>
        <a href="https://x.com/rfdiosuao" target="_blank" rel="noreferrer">${icon("x")} X 平台</a>
        <a href="https://github.com/rfdiosuao" target="_blank" rel="noreferrer">${icon("github")} GitHub</a>
      </section>
    </section>
  `;
}

function bindEvents() {
  const menuButton = document.querySelector("[data-menu]");
  menuButton?.addEventListener("click", () => {
    document.body.classList.toggle("menu-open");
  });
  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", () => document.body.classList.remove("menu-open"));
  });
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      document.querySelectorAll("[data-kind]").forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.kind !== filter;
      });
    });
  });
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("revealed");
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

function render() {
  const key = routeKey();
  const page = pages[key];
  document.title = page.title;
  document.querySelector("#app").innerHTML = layout(key, page.render());
  window.scrollTo({ top: 0, behavior: "auto" });
  bindEvents();
}

function installRegionGate() {
  if (REGION_GATE_PREVIEW) {
    showRegionBlock({
      blocked: true,
      countryCode: "CN",
      countryName: "China",
      checkedAt: Date.now(),
    });
    return;
  }

  const cached = readRegionGateCache();
  if (cached) {
    if (cached.blocked) showRegionBlock(cached);
    return;
  }

  fetch(REGION_GATE_API, { cache: "no-store" })
    .then((response) => {
      if (!response.ok) throw new Error("Region lookup failed");
      return response.json();
    })
    .then((data) => {
      const countryCode = String(data.country_code || data.country || "").toUpperCase();
      const countryName = String(data.country_name || data.country || "");
      const blocked =
        REGION_GATE_BLOCKED_COUNTRIES.has(countryCode) ||
        countryName.toLowerCase() === "china" ||
        countryName === "\u4e2d\u56fd";
      const result = {
        blocked,
        countryCode,
        countryName,
        checkedAt: Date.now(),
      };
      sessionStorage.setItem(REGION_GATE_CACHE_KEY, JSON.stringify(result));
      if (blocked) showRegionBlock(result);
    })
    .catch(() => {
      sessionStorage.removeItem(REGION_GATE_CACHE_KEY);
    });
}

function readRegionGateCache() {
  try {
    const raw = sessionStorage.getItem(REGION_GATE_CACHE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || Date.now() - Number(data.checkedAt || 0) > REGION_GATE_CACHE_MS) {
      sessionStorage.removeItem(REGION_GATE_CACHE_KEY);
      return null;
    }
    return data;
  } catch {
    sessionStorage.removeItem(REGION_GATE_CACHE_KEY);
    return null;
  }
}

function showRegionBlock(data) {
  if (document.querySelector("[data-region-block]")) return;
  document.documentElement.classList.add("region-blocked");
  document.body.classList.add("region-blocked");
  document.querySelector("#app")?.setAttribute("aria-hidden", "true");

  const region = regionText(data);
  const overlay = document.createElement("section");
  overlay.className = "region-block";
  overlay.dataset.regionBlock = "true";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "region-block-title");
  overlay.innerHTML = `
    <div class="region-block-media" aria-hidden="true">
      <img src="./assets/region-lock-portal.png" alt="" />
      <div class="region-block-scrim"></div>
      <div class="region-block-grid"></div>
    </div>
    <div class="region-block-shell">
      <div class="region-block-copy">
        <span class="region-block-kicker">ACCESS / RESTRICTED</span>
        <h1 id="region-block-title"><span>\u8be5\u7f51\u7ad9\u4e0d\u5bf9</span><span>\u56fd\u5185\u8bbf\u95ee</span></h1>
        <p>\u7cfb\u7edf\u68c0\u6d4b\u5230\u5f53\u524d\u8bbf\u95ee IP \u5f52\u5c5e\u4e8e ${region}\uff0c\u56e0\u6b64\u5df2\u6682\u505c\u52a0\u8f7d\u7ad9\u70b9\u5185\u5bb9\u3002</p>
        <div class="region-block-actions">
          <button class="region-block-button primary" type="button" data-region-retry>\u91cd\u65b0\u68c0\u6d4b</button>
          <a class="region-block-button ghost" href="mailto:heang-agent@qq.com">\u8054\u7cfb\u7ad9\u957f</a>
        </div>
        <div class="region-block-meta">
          <span>ipapi.co</span>
          <span>geo gate</span>
          <span>heang.top</span>
        </div>
      </div>
      <aside class="region-block-panel">
        <p class="panel-label">STATUS</p>
        <strong>ACCESS BLOCKED</strong>
        <div class="panel-row">
          <span>Region</span>
          <b>${region}</b>
        </div>
        <div class="panel-row">
          <span>Policy</span>
          <b>CN disabled</b>
        </div>
        <div class="panel-row">
          <span>Mode</span>
          <b>Soft gate</b>
        </div>
      </aside>
    </div>
  `;
  overlay.querySelector("[data-region-retry]")?.addEventListener("click", () => {
    sessionStorage.removeItem(REGION_GATE_CACHE_KEY);
    overlay.remove();
    document.documentElement.classList.remove("region-blocked");
    document.body.classList.remove("region-blocked");
    document.querySelector("#app")?.removeAttribute("aria-hidden");
    installRegionGate();
  });
  document.body.append(overlay);
}

function regionText(data) {
  const code = sanitizeRegionValue(data?.countryCode || "");
  const name = sanitizeRegionValue(data?.countryName || "");
  return [name, code].filter(Boolean).join(" / ") || "\u4e2d\u56fd\u5927\u9646";
}

function sanitizeRegionValue(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return entities[char];
  });
}

window.addEventListener("hashchange", render);
installRegionGate();
render();
