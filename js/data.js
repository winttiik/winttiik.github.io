/* =========================================================
   ДАННЫЕ САЙТА — редактируй здесь
   ---------------------------------------------------------
   Единственный файл, который нужно менять для обновления
   контента. Проекты подтянуты с GitHub (winttiik).
   ========================================================= */

/* ---- GitHub ---- */
const GITHUB_USER = "winttiik";
const GITHUB_URL  = "https://github.com/" + GITHUB_USER;

/* ---- ПРОЕКТЫ ----
   Поля:
   title  — название
   desc   — короткое описание
   tags   — стек / технологии (массив)
   type   — категория для фильтра: "web" | "bot" | "backend" | "tool"
   image  — путь к скрину, напр. "assets/gift-sniper.png" (или null → заглушка)
   repo   — ссылка на репозиторий (или null)
   demo   — ссылка на живое демо (или null)
*/
const PROJECTS = [
  {
    title: "Gift Sniper — Mini App",
    desc: "Telegram Mini App для арбитража подарков: ловит лоты дешевле флора на другом маркете и показывает готовые к перепродаже сделки. Живой веб-интерфейс прямо в Telegram.",
    tags: ["Python", "FastAPI", "React", "TypeScript", "Tailwind"],
    type: "web",
    image: "assets/gifts.png",
    repo: GITHUB_URL + "/gift-sniper/tree/main/gift-sniper",
    demo: null,
  },
  {
    title: "NFT-сканер (nftbot)",
    desc: "Арбитражный сканер-алертер Telegram-подарков на Python/asyncio: следит за флорами маркетов в реальном времени и присылает алерты о выгодных лотах.",
    tags: ["Python", "asyncio", "Telegram"],
    type: "bot",
    image: "assets/scanner.png",
    repo: GITHUB_URL + "/gift-sniper",
    demo: null,
  },
  {
    title: "Портфолио-сайт",
    desc: "Этот самый сайт — моё минималистичное портфолио на чистом HTML/CSS/JS. Адаптив под телефон, анимации, живые часы и переключение RU/EN, без единой библиотеки.",
    tags: ["HTML", "CSS", "JavaScript"],
    type: "web",
    image: null, // здесь красивая заглушка с инициалами
    repo: GITHUB_URL + "/winttiik.github.io",
    demo: "https://winttiikk.duckdns.org",
  },
  {
    title: "NOIR — стритвир-бренд",
    desc: "Концепт интернет-магазина монохромного стритвира: витрина товаров, корзина, адаптив, анимации. Демо-проект.",
    tags: ["HTML", "CSS", "JavaScript", "UI"],
    type: "web",
    image: "assets/demo-noir.svg",
    repo: GITHUB_URL + "/winttiik.github.io/tree/main/demos/noir",
    demo: "https://winttiikk.duckdns.org/demos/noir/",
  },
  {
    title: "ATELIER — fashion store",
    desc: "Светлый минималистичный магазин одежды: editorial-вёрстка, serif-типографика, каталог. Демо-проект.",
    tags: ["HTML", "CSS", "JavaScript", "UI"],
    type: "web",
    image: "assets/demo-atelier.svg",
    repo: GITHUB_URL + "/winttiik.github.io/tree/main/demos/atelier",
    demo: "https://winttiikk.duckdns.org/demos/atelier/",
  },
  {
    title: "ВЕРВА — укр. streetwear",
    desc: "Концепт украинского бренда одежды с орнаментами-вышивкой: витрина, корзина, украинский язык. Демо-проект.",
    tags: ["HTML", "CSS", "JavaScript", "UI"],
    type: "web",
    image: "assets/demo-verva.svg",
    repo: GITHUB_URL + "/winttiik.github.io/tree/main/demos/verva",
    demo: "https://winttiikk.duckdns.org/demos/verva/",
  },
  // Новые репозитории добавляй сюда такими же блоками ↑
];

/* ---- ФИЛЬТРЫ проектов (показываются, если проектов много) ---- */
const FILTERS = [
  { id: "all", label: "Все" },
  { id: "web", label: "Сайты · апы" },
  { id: "bot", label: "Боты" },
];

/* ---- НАВЫКИ ---- */
const SKILLS = [
  { icon: "Py", name: "Языки",      tags: ["Python", "TypeScript", "JavaScript"] },
  { icon: "⚡",  name: "Бэкенд",     tags: ["FastAPI", "Python", "REST", "WebSocket"] },
  { icon: "⚛",  name: "Фронтенд",   tags: ["React", "TypeScript", "Vite", "CSS"] },
  { icon: "✈",  name: "Telegram",   tags: ["Bot API", "Mini Apps", "aiogram"] },
  { icon: "⚙",  name: "Инструменты", tags: ["Git", "Docker", "Linux"] },
  { icon: "✦",  name: "Прочее",     tags: ["Арбитраж", "Парсинг", "API-интеграции"] },
];

/* ---- КОНТАКТЫ ----
   type: "email" | "github" | "telegram" | "discord" | "link"
*/
const CONTACTS = [
  { type: "email",    label: "Почта",    value: "winttiik@gmail.com", href: "mailto:winttiik@gmail.com" },
  { type: "telegram", label: "Telegram", value: "@winttiik",               href: "https://t.me/winttiik" },
  { type: "github",   label: "GitHub",   value: "@" + GITHUB_USER,         href: GITHUB_URL },
];

/* =========================================================
   ПЕРЕВОДЫ (RU / EN)
   ========================================================= */
const I18N = {
  ru: {
    "nav.projects": "Проекты", "nav.skills": "Навыки", "nav.about": "Обо мне", "nav.contact": "Контакты",
    "hero.eyebrow": "// vibe-coder · full-stack",
    "hero.hi": "Привет, я", "hero.name": "Винтик.", "hero.role": "Full-stack разработчик.",
    "hero.sub": "Вайб-кодер: беру идею и довожу её до рабочего продукта. Собираю Telegram-ботов, мини-аппы и веб-приложения — бэкенд на Python и FastAPI, фронтенд на React и TypeScript.",
    "hero.cta.works": "Мои работы", "hero.cta.contact": "Связаться со мной",
    "projects.kicker": "01 — Портфолио", "projects.title": "Мои работы",
    "projects.desc": "Проекты, которые я собрал. Всё лежит на GitHub — заходи, смотри код.",
    "skills.kicker": "02 — Стек", "skills.title": "Навыки", "skills.desc": "Инструменты, с которыми я работаю каждый день.",
    "about.kicker": "03 — Обо мне", "about.title": "Немного о себе",
    "about.p1": "Меня зовут Вадим, мне 17, живу в Украине. Я вайб-кодер: беру идею и довожу её до рабочего продукта — Telegram-боты, мини-аппы и веб-приложения, от сканеров до полноценных интерфейсов.",
    "about.p2": "Бэкенд пишу на Python с FastAPI, фронтенд — на React и TypeScript. Ценю скорость, чистый код и хороший UX. Всегда открыт к интересным задачам и коллаборациям.",
    "about.cta": "Давай поработаем",
    "about.field.name": "Имя", "about.field.age": "Возраст", "about.field.loc": "Локация", "about.field.ua": "Украина 🇺🇦",
    "about.field.role": "Роль", "about.field.stack": "Стек", "about.field.status": "Статус", "about.field.open": "Открыт к заказам",
    "contact.kicker": "04 — Контакты", "contact.title": "Связаться со мной", "contact.desc": "Есть идея или проект? Напиши — отвечаю быстро.",
    "footer.made": "собрано с вайбом", "footer.top": "Наверх ↑",
    "projects.more": "Весь код на GitHub",
  },
  en: {
    "nav.projects": "Projects", "nav.skills": "Skills", "nav.about": "About", "nav.contact": "Contact",
    "hero.eyebrow": "// vibe-coder · full-stack",
    "hero.hi": "Hi, I'm", "hero.name": "Vintik.", "hero.role": "Full-stack developer.",
    "hero.sub": "Vibe-coder: I take an idea and ship it as a working product. I build Telegram bots, mini apps and web apps — backend in Python & FastAPI, frontend in React & TypeScript.",
    "hero.cta.works": "My work", "hero.cta.contact": "Get in touch",
    "projects.kicker": "01 — Portfolio", "projects.title": "My Work",
    "projects.desc": "Projects I've built. It's all on GitHub — come check out the code.",
    "skills.kicker": "02 — Stack", "skills.title": "Skills", "skills.desc": "The tools I work with every day.",
    "about.kicker": "03 — About", "about.title": "A bit about me",
    "about.p1": "My name is Vadim, I'm 17 and based in Ukraine. I'm a vibe-coder: I take an idea and ship it as a working product — Telegram bots, mini apps and web apps, from scanners to full interfaces.",
    "about.p2": "I write backend in Python with FastAPI, and frontend in React and TypeScript. I value speed, clean code and good UX. Always open to interesting work and collaborations.",
    "about.cta": "Let's work together",
    "about.field.name": "Name", "about.field.age": "Age", "about.field.loc": "Location", "about.field.ua": "Ukraine 🇺🇦",
    "about.field.role": "Role", "about.field.stack": "Stack", "about.field.status": "Status", "about.field.open": "Open to work",
    "contact.kicker": "04 — Contact", "contact.title": "Get in touch", "contact.desc": "Got an idea or a project? Drop me a line — I reply fast.",
    "footer.made": "built with vibe", "footer.top": "Back to top ↑",
    "projects.more": "All code on GitHub",
  },
};
