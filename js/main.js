/* =========================================================
   YernaD — main.js
   ========================================================= */
(() => {
  "use strict";

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  let lang = localStorage.getItem("lang") || "ru";

  /* ---------- reveal-on-scroll observer (defined early so any
       render function called below can safely use it) ---------- */
  let revealObserver = null;
  function observeReveals(root = document) {
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("in"); revealObserver.unobserve(en.target); }
        });
      }, { threshold: 0.12 });
    }
    $$(".reveal:not(.in)", root).forEach((el) => revealObserver.observe(el));
  }

  /* ---------- SVG icons for contacts ---------- */
  const ICONS = {
    email:    '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="m22 6-10 7L2 6"/>',
    github:   '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    telegram: '<path d="m22 2-7 20-4-9-9-4 20-7z"/><path d="M22 2 11 13"/>',
    discord:  '<path d="M7.5 7.5s2-1 4.5-1 4.5 1 4.5 1M6 17s1.5 1 3 1l1-2M18 17s-1.5 1-3 1l-1-2"/><ellipse cx="9" cy="12" rx="1" ry="1.5"/><ellipse cx="15" cy="12" rx="1" ry="1.5"/><path d="M6 17c-1.5-2-2.5-5-2-9 1-1 3-1.5 3-1.5M18 17c1.5-2 2.5-5 2-9-1-1-3-1.5-3-1.5"/>',
    link:     '<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  };
  const arrowSVG = '<svg class="contact-card__arrow" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>';
  const repoSVG  = '<svg viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>';
  const demoSVG  = '<svg viewBox="0 0 24 24"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';

  /* =========================================================
     CLOCK + DATE
     ========================================================= */
  const clockDate = $("#clockDate");
  const clockTime = $("#clockTime");
  function tick() {
    const now = new Date();
    const loc = lang === "ru" ? "ru-RU" : "en-US";
    clockDate.textContent = now.toLocaleDateString(loc, { day: "numeric", month: "long", year: "numeric" });
    clockTime.textContent = now.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
  }
  tick();
  setInterval(tick, 1000);

  /* =========================================================
     NAV: scroll state, scrollspy, smooth scroll, burger
     ========================================================= */
  const nav   = $("#nav");
  const links = $(".nav__links");
  const burger = $("#burger");

  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // smooth scroll
  $$("[data-scroll]").forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || !id.startsWith("#")) return;
      const target = $(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      links.classList.remove("open");
      burger.classList.remove("open");
    });
  });

  // burger
  burger.addEventListener("click", () => {
    links.classList.toggle("open");
    burger.classList.toggle("open");
  });

  // scrollspy
  const sections = ["projects", "skills", "about", "contact"].map((id) => $("#" + id)).filter(Boolean);
  const navLinks = $$(".nav__links a");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));

  /* =========================================================
     RENDER: projects
     ========================================================= */
  const grid = $("#projectsGrid");
  function projectCard(p) {
    const media = p.image
      ? `<img src="${p.image}" alt="${p.title}" loading="lazy" />`
      : `<div class="card__ph">${p.title.slice(0, 2).toUpperCase()}</div>`;
    const badge = { web: "WEB", backend: "API", bot: "BOT", tool: "TOOL" }[p.type] || "APP";
    const tags = p.tags.map((t) => `<span class="tag">${t}</span>`).join("");
    const repo = p.repo ? `<a class="card__link" href="${p.repo}" target="_blank" rel="noopener">${repoSVG}<span>Код</span></a>` : "";
    const demo = p.demo ? `<a class="card__link" href="${p.demo}" target="_blank" rel="noopener">${demoSVG}<span>Демо</span></a>` : "";
    return `
      <article class="card reveal" data-type="${p.type}">
        <div class="card__media"><span class="card__badge">${badge}</span>${media}</div>
        <div class="card__body">
          <h3 class="card__title">${p.title}</h3>
          <p class="card__desc">${p.desc}</p>
          <div class="card__tags">${tags}</div>
          <div class="card__links">${repo}${demo}</div>
        </div>
      </article>`;
  }
  function ghCard() {
    return `
      <a class="card card--gh reveal" href="${GITHUB_URL}" target="_blank" rel="noopener">
        <div class="card__body card__body--center">
          <div class="gh-cta-icon">${repoSVG}</div>
          <h3 class="card__title" data-i18n="projects.more">${I18N[lang]["projects.more"]}</h3>
          <p class="card__desc">github.com/${GITHUB_USER}</p>
          <span class="card__link">${lang === "ru" ? "Открыть →" : "Open →"}</span>
        </div>
      </a>`;
  }
  function renderProjects(filter = "all") {
    const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);
    grid.innerHTML = list.map(projectCard).join("") + ghCard();
    observeReveals(grid);
  }

  // filters
  const filtersBox = $("#filters");
  filtersBox.innerHTML = FILTERS.map((f, i) =>
    `<button class="filter ${i === 0 ? "active" : ""}" data-filter="${f.id}">${f.label}</button>`
  ).join("");
  filtersBox.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    $$(".filter", filtersBox).forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
  if (PROJECTS.length < 4) filtersBox.style.display = "none";
  renderProjects();

  /* =========================================================
     RENDER: skills
     ========================================================= */
  $("#skillsGrid").innerHTML = SKILLS.map((s) => `
    <div class="skill reveal">
      <div class="skill__icon">${s.icon}</div>
      <div class="skill__name">${s.name}</div>
      <div class="skill__tags">${s.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
    </div>`).join("");

  /* =========================================================
     RENDER: contacts
     ========================================================= */
  $("#contactGrid").innerHTML = CONTACTS.map((c) => {
    const icon = ICONS[c.type] || ICONS.link;
    return `
      <a class="contact-card reveal" href="${c.href}" ${c.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>
        ${arrowSVG}
        <div class="contact-card__icon"><svg viewBox="0 0 24 24">${icon}</svg></div>
        <span class="contact-card__label">${c.label}</span>
        <span class="contact-card__value">${c.value}</span>
      </a>`;
  }).join("");

  // github button in hero
  const gh = $("#githubBtn");
  if (gh) gh.href = GITHUB_URL;

  /* =========================================================
     REVEAL on scroll — re-scan any nodes not yet observed
     ========================================================= */
  observeReveals();

  /* =========================================================
     CURSOR GLOW
     ========================================================= */
  const glow = $(".cursor-glow");
  if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("mousemove", (e) => {
      glow.style.opacity = "1";
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    }, { passive: true });
  }

  /* =========================================================
     STATS counter
     ========================================================= */
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const target = +el.dataset.count;
      const suffix = el.textContent.includes("+") ? "+" : "";
      let cur = 0;
      const step = Math.max(1, Math.ceil(target / 40));
      const t = setInterval(() => {
        cur += step;
        if (cur >= target) { cur = target; clearInterval(t); }
        el.textContent = cur + suffix;
      }, 28);
      counterObs.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach((el) => counterObs.observe(el));

  /* =========================================================
     LANGUAGE toggle
     ========================================================= */
  const langBtn = $("#langToggle");
  const langLabel = $("#langLabel");
  function applyLang() {
    const dict = I18N[lang];
    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] != null) el.textContent = dict[key];
    });
    document.documentElement.lang = lang;
    langLabel.textContent = lang.toUpperCase();
    localStorage.setItem("lang", lang);
    tick();
  }
  langBtn.addEventListener("click", () => {
    lang = lang === "ru" ? "en" : "ru";
    applyLang();
  });
  applyLang();

  /* ---- year ---- */
  $("#year").textContent = new Date().getFullYear();
})();
