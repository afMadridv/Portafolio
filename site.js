/* =========================================================
   SITIO PRINCIPAL (index.html y cv.html)
   Un tablero arriba y las secciones debajo. Los textos, la foto,
   el orden y los colores salen de config.site (content.js trae los
   de fábrica; el panel los cambia). Reusa de script.js la config,
   los repos de GitHub, los idiomas, el envío del formulario y el CV.
   ========================================================= */
window.siteReady = true; // content.js: el sitio sí cargó, puede animar

const PROJECTS_SHOWN = 8;
const MOTION_KEY = "motion";
const DRAFT_KEY = "site-draft"; // borrador que escribe el panel para la vista previa
const IS_PREVIEW = new URLSearchParams(location.search).get("vista") === "1";

/* ---------- Textos fijos ----------
   Los que se editan en el panel no van aquí, sino en content.js. */
Object.assign(I18N.es, {
  "s.cmd.ph": "escribe un comando",
  "s.proj.empty": "Todavía no hay proyectos publicados.",
  "s.proj.error": "GitHub no respondió. Mira mis proyectos directamente allá.",
  "s.proj.web": "Ver sitio",
  "s.proj.code": "Código",
  "s.proj.case": "Ver caso",
  "s.proj.feat": "Destacado",
  "s.case.role": "Mi papel",
  "s.case.problem": "El problema",
  "s.case.solution": "La solución",
  "s.case.result": "El resultado",
  "s.cmd.goto": "→ {path}",
  "s.cmd.open": "→ abriendo {what}…",
  "s.cmd.unknown": "No conozco “{cmd}”. Estos son los comandos:",
  "s.cmd.lang": "→ idioma: español",
  "s.motion.off": "Pausar animaciones",
  "s.motion.on": "Activar animaciones",
  "s.lg.subject": "Quiero ver una demo de Legajoria",
  "s.lg.play": "Reproducir el video",
  "s.lg.pause": "Pausar el video",
  "s.lg.f0": "Carpetas",
  "s.lg.f1": "Plazos",
  "s.lg.f2": "Audiencias",
  "s.lg.alt0": "Documentos de un proceso en Legajoria, numerados y ordenados en subcarpetas",
  "s.lg.alt1": "Tablero de trámites de Legajoria: vencidos, por vencer, en curso y pausados",
  "s.lg.alt2": "Lista de audiencias de un proceso en Legajoria",
  "s.contact.doneText": "Gracias, {name}. Te respondo a {email} lo antes posible.",
  "s.contact.planB": "Si prefieres, envíamelo desde tu correo:",
  "s.contact.mail": "Abrir mi correo con el mensaje",
  "s.cv.back": "← Volver al sitio",
  "s.cv.print": "Guardar como PDF",
  "s.cv.loading": "Armando el CV…",
});

Object.assign(I18N.en, {
  "s.skip": "Skip to content",
  "s.tb.nav": "Shortcuts",
  "s.tb.lang": "Change language",
  "s.tb.contact": "Contact",
  "s.hero.contact": "Contact me",
  "s.hero.projects": "See projects",
  "s.hero.cv": "View CV",
  "s.tile.lg": "Document portal for notaries and conciliation centers. Folders, deadlines and hearings.",
  "s.lg.demo": "Ask for a demo",
  "s.lg.visit": "Visit legajoria.com",
  "s.lg.subject": "I'd like to see a Legajoria demo",
  "s.lg.video": "Legajoria video",
  "s.lg.seek": "Video progress",
  "s.lg.full": "Full screen",
  "s.lg.play": "Play the video",
  "s.lg.pause": "Pause the video",
  "s.lg.note": "From request to closing in 75 seconds, no sound. The images use made-up data. Video in Spanish.",
  "s.lg.f0": "Folders",
  "s.lg.f1": "Deadlines",
  "s.lg.f2": "Hearings",
  "s.lg.alt0": "Documents of a case in Legajoria, numbered and sorted into subfolders",
  "s.lg.alt1": "Legajoria case board: overdue, due soon, in progress and paused",
  "s.lg.alt2": "List of hearings of a case in Legajoria",
  "s.lg.ins": "Personal insolvency",
  "s.lg.day": "Day",
  "s.lg.of60": "of 60",
  "s.lg.60": "60 business days",
  "s.lg.30": "+ 30 extension",
  "s.lg.law1": "Colombian Laws 1564 of 2012 and 2445 of 2025.",
  "s.lg.con": "Out-of-court conciliation",
  "s.lg.month": "Month",
  "s.lg.of3": "of 3",
  "s.lg.3m": "3 months",
  "s.lg.3x": "+ 3 extension",
  "s.lg.law2": "Colombian Law 2220 of 2022, linked to SICAAC.",
  "s.cmd.title": "Commands",
  "s.cmd.hint": "Tap a command or type it below.",
  "s.cmd.label": "Type a command",
  "s.cmd.ph": "type a command",
  "s.cmd.all": "See all commands",
  "s.cmd.goto": "→ {path}",
  "s.cmd.open": "→ opening {what}…",
  "s.cmd.unknown": "I don't know “{cmd}”. These are the commands:",
  "s.cmd.lang": "→ language: English",
  "s.motion.off": "Pause animations",
  "s.motion.on": "Turn animations on",
  "s.svc.title": "What I do",
  "s.proj.title": "Projects",
  "s.proj.loading": "Loading projects…",
  "s.proj.all": "See all on GitHub",
  "s.proj.empty": "No published projects yet.",
  "s.proj.error": "GitHub did not respond. See my projects there directly.",
  "s.proj.web": "Visit site",
  "s.proj.code": "Code",
  "s.proj.case": "Read case",
  "s.proj.feat": "Featured",
  "s.case.role": "My role",
  "s.case.problem": "The problem",
  "s.case.solution": "The solution",
  "s.case.result": "The result",
  "s.how.title": "How I work",
  "s.about.title": "About me",
  "s.about.skills": "Technologies",
  "s.about.edu": "Education",
  "s.faq.title": "Frequent questions",
  "s.contact.title": "Let's talk about your project",
  "s.contact.lead": "Tell me what you need. I'll reply to the email you leave.",
  "s.contact.sent": "message sent",
  "s.contact.li": "My professional profile",
  "s.contact.gh": "My code",
  "s.contact.doneText": "Thanks, {name}. I'll reply to {email} as soon as I can.",
  "s.contact.planB": "If you prefer, send it from your email:",
  "s.contact.mail": "Open my email with the message",
  "s.cv.back": "← Back to the site",
  "s.cv.print": "Save as PDF",
  "s.cv.loading": "Building the résumé…",
});

/* ---------- Comandos ----------
   Uno por sección y cuatro más. Se aceptan los nombres en los dos
   idiomas y los alias, escriba como escriba el visitante. */
const COMMANDS = [
  { name: { es: "whoami", en: "whoami" }, target: "inicio", desc: { es: "Quién soy", en: "Who I am" }, alias: ["inicio", "home", "start"] },
  { name: { es: "legajoria", en: "legajoria" }, target: "legajoria", desc: { es: "Mi portal documental", en: "My document portal" }, alias: ["legajo", "demo"] },
  { name: { es: "servicios", en: "services" }, target: "servicios", desc: { es: "Qué hago", en: "What I do" }, alias: ["que-hago"] },
  { name: { es: "proyectos", en: "projects" }, target: "proyectos", desc: { es: "Lo que he construido", en: "What I have built" }, alias: ["ls"] },
  { name: { es: "como-trabajo", en: "how-i-work" }, target: "como-trabajo", desc: { es: "Paso a paso", en: "Step by step" }, alias: ["proceso", "process"] },
  { name: { es: "sobre-mi", en: "about" }, target: "sobre-mi", desc: { es: "Tecnologías y formación", en: "Skills and education" }, alias: ["skills"] },
  { name: { es: "preguntas", en: "faq" }, target: "preguntas", desc: { es: "Dudas comunes", en: "Common questions" }, alias: [] },
  { name: { es: "contacto", en: "contact" }, target: "contacto", desc: { es: "Escríbeme", en: "Write to me" }, alias: ["mail", "email"] },
  { name: { es: "cv", en: "cv" }, action: "cv", desc: { es: "Abrir mi CV", en: "Open my CV" }, alias: ["resume", "curriculum"] },
  { name: { es: "idioma", en: "language" }, action: "lang", desc: { es: "Switch to English", en: "Cambiar a español" }, alias: ["lang", "en", "es"] },
  { name: { es: "animaciones", en: "motion" }, action: "motion", desc: { es: "Pausar o activar", en: "Pause or resume" }, alias: [] },
  { name: { es: "help", en: "help" }, action: "help", desc: { es: "Ver esta lista", en: "Show this list" }, alias: ["ayuda", "?", "man"] },
];

const $ = (id) => document.getElementById(id);

const norm = (s) =>
  String(s || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/^>\s*/, "")
    .replace(/\s+/g, "-");

const sectionOn = (id) => id === "inicio" || config.site.sections.some((s) => s.id === id && s.on);
/* Solo las secciones a la vista, en el orden que tienen en la página */
function activeCommands() {
  const place = (c) => (c.target === "inicio" ? -1 : config.site.sections.findIndex((s) => s.id === c.target));
  const nav = COMMANDS.filter((c) => c.target && sectionOn(c.target)).sort((a, b) => place(a) - place(b));
  return nav.concat(COMMANDS.filter((c) => !c.target));
}

function findCommand(text) {
  const q = norm(text);
  return activeCommands().find((c) => [c.name.es, c.name.en].concat(c.alias).map(norm).includes(q)) || null;
}

/* Cuenta el uso de comandos en Vercel Analytics (los eventos propios
   solo se ven en los planes de pago; en el gratuito no hace nada) */
function track(name, data) {
  try {
    if (typeof window.va === "function") window.va("event", { name, data });
  } catch (e) {}
}

/* ---------- Movimiento ----------
   Se apaga si el equipo pide menos movimiento, si lo apagas en el
   panel o si el visitante pulsa "Pausar animaciones". */
const systemReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function motionChoice() {
  try {
    return localStorage.getItem(MOTION_KEY);
  } catch (e) {
    return null;
  }
}
const reducedMotion = () => document.documentElement.dataset.motion === "off";

function paintMotion() {
  const choice = motionChoice();
  const off = choice ? choice === "off" : systemReduced() || (config && !config.site.look.motion);
  document.documentElement.dataset.motion = off ? "off" : "on";
  const b = $("motion-btn");
  if (b) {
    b.textContent = t(off ? "s.motion.on" : "s.motion.off");
    b.setAttribute("aria-pressed", String(off));
  }
  if (window.syncLgVideo) window.syncLgVideo(true);
}

function toggleMotion() {
  try {
    localStorage.setItem(MOTION_KEY, reducedMotion() ? "on" : "off");
  } catch (e) {}
  paintMotion();
}

/* ---------- Navegación ---------- */
function goToSection(id, keepFocus) {
  const sec = $(id);
  if (!sec || sec.hidden) return;
  sec.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
  // El foco va al título, para lectores de pantalla y teclado
  const title = sec.querySelector(".sec-title, h1");
  if (title && !keepFocus) {
    if (!title.hasAttribute("tabindex")) title.setAttribute("tabindex", "-1");
    title.focus({ preventScroll: true });
  }
  try {
    history.replaceState(null, "", location.search + "#" + id);
  } catch (e) {}
}

let outTimer = 0;
function sayOut(text, bad) {
  const o = $("dock-out");
  o.textContent = text;
  o.classList.toggle("is-bad", !!bad);
  clearTimeout(outTimer);
  outTimer = setTimeout(() => (o.textContent = ""), bad ? 8000 : 2600);
}

function openDock(open) {
  $("dock-panel").hidden = !open;
  $("dock-help").setAttribute("aria-expanded", String(open));
}

function runCommand(text, fromInput) {
  const raw = String(text || "").trim();
  if (!raw) return openDock(true);
  const c = findCommand(raw);
  if (!c) {
    track("comando_desconocido", { cmd: raw.slice(0, 30) });
    sayOut(t("s.cmd.unknown", { cmd: raw.slice(0, 30) }), true);
    return openDock(true);
  }
  track("comando", { cmd: c.name.es });
  if (c.action === "help") return openDock($("dock-panel").hidden || fromInput);
  openDock(false);
  if (c.target) {
    sayOut(t("s.cmd.goto", { path: "~/" + L(c.name) }));
    goToSection(c.target, fromInput);
  } else if (c.action === "cv") {
    sayOut(t("s.cmd.open", { what: "cv" }));
    location.href = "/cv";
  } else if (c.action === "lang") {
    applyLang(lang === "es" ? "en" : "es");
    sayOut(t("s.cmd.lang"));
  } else if (c.action === "motion") {
    toggleMotion();
  }
}

/* Fichas de la barra (solo secciones) y lista completa del panel */
function renderCommands() {
  const chips = $("dock-chips");
  chips.replaceChildren();
  const all = $("dock-all");
  all.replaceChildren();
  activeCommands().forEach((c) => {
    const make = () => {
      const b = el("button");
      b.type = "button";
      if (c.target) b.dataset.target = c.target;
      b.addEventListener("click", () => runCommand(L(c.name)));
      return b;
    };
    if (c.target) {
      const b = make();
      b.textContent = L(c.name);
      chips.appendChild(b);
    }
    const li = el("li");
    const b = make();
    b.appendChild(el("code", "", L(c.name)));
    b.appendChild(el("span", "", L(c.desc)));
    li.appendChild(b);
    all.appendChild(li);
  });
  document.querySelectorAll(".cmd-name[data-cmd-name]").forEach((n) => {
    const c = COMMANDS.find((x) => x.name.es === n.dataset.cmdName);
    if (c) n.textContent = L(c.name);
  });
  markSection(currentSection, true);
}

function initDock() {
  const input = $("dock-text");
  const past = [];
  let pos = 0;
  $("dock-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value;
    if (v.trim()) {
      past.push(v);
      pos = past.length;
    }
    input.value = "";
    runCommand(v, true);
  });
  input.addEventListener("focus", () => openDock(true));
  // Flechas arriba y abajo: comandos anteriores, como en una terminal
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && past.length) {
      pos = Math.max(0, pos - 1);
      input.value = past[pos];
      e.preventDefault();
    } else if (e.key === "ArrowDown" && past.length) {
      pos = Math.min(past.length, pos + 1);
      input.value = past[pos] || "";
      e.preventDefault();
    }
  });
  $("dock-help").addEventListener("click", () => openDock($("dock-panel").hidden));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("dock-panel").hidden) openDock(false);
  });
  document.addEventListener("pointerdown", (e) => {
    if (!e.target.closest("#dock")) openDock(false);
  });
  $("dock").addEventListener("focusout", (e) => {
    if (e.relatedTarget && !e.relatedTarget.closest("#dock")) openDock(false);
  });
}

/* ---------- Sección actual: resalta su ficha y cambia la ruta ---------- */
let currentSection = "inicio";

function markSection(id, force) {
  if (id === currentSection && !force) return;
  currentSection = id;
  document.querySelectorAll("#dock [data-target]").forEach((b) => {
    const on = b.dataset.target === id;
    b.classList.toggle("is-active", on);
    if (on) b.setAttribute("aria-current", "true");
    else b.removeAttribute("aria-current");
  });
  const c = COMMANDS.find((x) => x.target === id);
  $("tb-path").textContent = "andres@madrid: ~/" + (c && id !== "inicio" ? L(c.name) : "portafolio");
  // La ficha activa a la vista, moviendo solo la barra y no la página
  const box = $("dock-chips");
  const chip = box.querySelector('[data-target="' + id + '"]');
  if (chip) box.scrollTo({ left: chip.offsetLeft - (box.clientWidth - chip.offsetWidth) / 2, behavior: reducedMotion() ? "auto" : "smooth" });
}

function watchScroll() {
  let waiting = false;
  const read = () => {
    waiting = false;
    const line = window.innerHeight * 0.45;
    const secs = [...document.querySelectorAll("main .sec")].filter((s) => !s.hidden);
    const top = secs.filter((s) => s.getBoundingClientRect().top < line).pop();
    markSection(top ? top.id : "inicio");
    $("bits").style.setProperty("--sy", String(Math.round(window.scrollY)));
  };
  window.addEventListener("scroll", () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(read);
  }, { passive: true });
  read();
}

/* ---------- Aparecer al bajar ----------
   Cada [data-rv] entra una vez. Lo que se vuelve a pintar (cambio de
   idioma o de contenido) en una sección ya vista no se anima de nuevo. */
let revealer = null;

function scanReveals() {
  if (!revealer && "IntersectionObserver" in window) {
    revealer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          show(e.target);
          revealer.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
  }
  const show = (n) => {
    n.classList.add("in");
    n.querySelectorAll("[data-count]").forEach(countUp);
    const sec = n.closest(".sec");
    if (sec) sec.dataset.seen = "1";
  };
  document.querySelectorAll("[data-rv]:not(.in), .fig:not(.in)").forEach((n) => {
    if (revealer) revealer.observe(n);
    else show(n);
  });
}

/* Un número que sube hasta su valor, como en legajoria.com */
function countUp(b) {
  const end = Number(b.dataset.count);
  if (reducedMotion() || !end) return;
  const t0 = performance.now();
  const step = (now) => {
    const p = Math.min(1, Math.max(0, (now - t0) / 1400));
    b.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  b.textContent = "0";
  requestAnimationFrame(step);
}

/* Marca un nodo recién creado: turno i dentro de su grupo */
function rv(node, i, sec) {
  node.dataset.rv = "";
  node.style.setProperty("--i", String(i));
  if (sec && $(sec).dataset.seen) node.classList.add("in", "still");
  return node;
}

/* ---------- Figuras de píxeles ----------
   Una por sección, dibujadas como el logo. Llegan sueltas y se arman.
   # trazo, o color de marca, + verde. */
const FIGS = {
  servicios: [
    "...##......+...##...",
    "..##......++....##..",
    ".##.......+......##.",
    "##.......++.......##",
    ".##......+.......##.",
    "..##....++......##..",
    "...##...+......##...",
  ],
  proyectos: [
    "##################",
    "#.o.+............#",
    "##################",
    "#................#",
    "#..oooo..++++++..#",
    "#..oooo..........#",
    "#..oooo..++++....#",
    "#................#",
    "##################",
  ],
  "como-trabajo": [
    "..............oooo",
    "..............ooo.",
    "..............oooo",
    "..............#...",
    "..............#...",
    "..........#####...",
    "..........#.......",
    "......#####.......",
    "......#...........",
    "..#####...........",
    "###...............",
  ],
  "sobre-mi": [
    "##################",
    "#................#",
    "#...ooo...+++++..#",
    "#...ooo..........#",
    "#...ooo...++++...#",
    "#................#",
    "#..ooooo..+++++..#",
    "#..ooooo..++.....#",
    "#................#",
    "##################",
  ],
  preguntas: [
    "..######..",
    ".##....##.",
    ".......##.",
    "......##..",
    ".....##...",
    "....##....",
    "....##....",
    "..........",
    "....oo....",
    "....oo....",
  ],
  contacto: [
    "##################",
    "###............###",
    "#..##........##..#",
    "#....##....##....#",
    "#......oooo......#",
    "#......oooo......#",
    "#................#",
    "#................#",
    "##################",
  ],
};

/* Azar repetible: las figuras se dispersan siempre igual */
function seeded(text) {
  let h = 2166136261;
  for (const ch of String(text)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

function svgEl(tag, attrs) {
  const n = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.keys(attrs).forEach((k) => n.setAttribute(k, attrs[k]));
  return n;
}

function drawFigures() {
  document.querySelectorAll(".fig[data-fig]").forEach((box) => {
    const rows = FIGS[box.dataset.fig];
    if (!rows || box.firstChild) return;
    const w = Math.max(...rows.map((r) => r.length));
    const rnd = seeded(box.dataset.fig);
    const svg = svgEl("svg", { viewBox: "0 0 " + w + " " + rows.length, "shape-rendering": "crispEdges" });
    box.style.setProperty("--w", String(w));
    rows.forEach((row, y) =>
      [...row].forEach((ch, x) => {
        if (ch === ".") return;
        const r = svgEl("rect", { x: x, y: y, width: 1.02, height: 1.02, class: ch === "o" ? "px-a" : ch === "+" ? "px-b" : "px" });
        r.style.setProperty("--x", ((rnd() - 0.5) * 22).toFixed(1) + "px");
        r.style.setProperty("--y", ((rnd() - 0.5) * 16).toFixed(1) + "px");
        r.style.setProperty("--d", Math.round(rnd() * 420) + "ms");
        svg.appendChild(r);
      })
    );
    box.appendChild(svg);
  });
}

/* Píxeles sueltos del fondo: a los lados, y entre secciones */
function drawBits() {
  const box = $("bits");
  const rnd = seeded("madrixdev");
  for (let i = 0; i < 26; i++) {
    const b = el("i", i % 7 === 0 ? "bit-a" : i % 5 === 0 ? "bit-b" : "");
    const side = rnd() * 9;
    b.style.left = (i % 2 ? side : 100 - side).toFixed(1) + "%";
    b.style.top = (rnd() * 118).toFixed(1) + "%";
    b.style.setProperty("--z", [6, 8, 12, 18][Math.floor(rnd() * 4)] + "px");
    b.style.setProperty("--k", (0.04 + rnd() * 0.16).toFixed(3));
    b.style.setProperty("--t", (14 + rnd() * 16).toFixed(1) + "s");
    b.style.setProperty("--dx", ((rnd() - 0.5) * 46).toFixed(0) + "px");
    b.style.setProperty("--dy", ((rnd() - 0.5) * 70).toFixed(0) + "px");
    box.appendChild(b);
  }
}

/* Dibujo propio de un proyecto sin imagen: simétrico, sale de su nombre */
function patternFor(name) {
  const rnd = seeded(name);
  const svg = svgEl("svg", { viewBox: "0 0 32 18", "shape-rendering": "crispEdges", class: "pattern", preserveAspectRatio: "xMidYMid slice" });
  for (let y = 4; y < 14; y++) {
    for (let x = 9; x < 16; x++) {
      const p = rnd();
      if (p > 0.46) continue;
      const cls = p < 0.07 ? "px-a" : p < 0.14 ? "px-b" : "px";
      svg.appendChild(svgEl("rect", { x: x, y: y, width: 1.02, height: 1.02, class: cls }));
      svg.appendChild(svgEl("rect", { x: 31 - x, y: y, width: 1.02, height: 1.02, class: cls }));
    }
  }
  return svg;
}

/* ---------- Colores ----------
   La paleta la pone data-theme (site.css). Con un color propio, el del
   botón se oscurece y el de los enlaces se aclara hasta que se lean. */
const lum = (rgb) => {
  const f = rgb.map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2];
};
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
function readable(hex, against, toward) {
  let c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  for (let i = 0; i < 40 && contrast(c, against) < 4.6; i++) c = c.map((v) => Math.round(v + (toward - v) * 0.08));
  return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
}

function paintLook() {
  const root = document.documentElement;
  const look = config.site.look;
  root.dataset.theme = look.theme;
  const own = look.accent;
  root.style.setProperty("--btn", own ? readable(own, [255, 255, 255], 0) : "");
  root.style.setProperty("--btn-h", own ? readable(own, [255, 255, 255], 0) : "");
  root.style.setProperty("--link", own ? readable(own, [27, 24, 22], 255) : "");
}

/* ---------- Orden y visibilidad de las secciones ---------- */
function paintSections() {
  const box = $("secciones");
  config.site.sections.forEach((s) => {
    const sec = $(s.id);
    if (!sec) return;
    const empty =
      (s.id === "servicios" && !config.site.services.length) ||
      (s.id === "como-trabajo" && !config.site.steps.length) ||
      (s.id === "preguntas" && !config.site.faq.length);
    sec.hidden = !s.on || empty;
  });
  // Solo se mueven si cambió el orden: mover un nodo reinicia sus animaciones
  const want = config.site.sections.map((s) => $(s.id)).filter(Boolean);
  if (want.some((sec, i) => box.children[i] !== sec)) box.append(...want);
  document.querySelectorAll("[data-tile]").forEach((n) => (n.hidden = $(n.dataset.tile).hidden));
  document.querySelectorAll("a[data-go]").forEach((a) => {
    if (!a.closest("[data-tile]")) a.hidden = $(a.dataset.go).hidden;
  });
}

/* ---------- Tablero ---------- */
function renderHero() {
  const s = config.site;
  $("hero-name").textContent = s.name;
  $("foot-name").textContent = s.name;
  $("hero-role").textContent = L(s.role);
  $("hero-pitch").textContent = L(s.pitch);
  $("hero-pitch").hidden = !L(s.pitch);
  $("hero-place").textContent = L(s.place);
  const badge = $("hero-badge");
  badge.textContent = L(s.badge);
  badge.hidden = !s.badge.on || !L(s.badge);

  // La foto manda su proporción al cuadro: nunca se recorta
  const img = $("photo");
  const p = s.photo;
  if (img.getAttribute("src") !== p.src) img.src = p.src;
  if (p.w && p.h) {
    img.width = p.w;
    img.height = p.h;
    $("photo-card").style.setProperty("--ratio", (p.w / p.h).toFixed(4));
  }
  img.alt = s.name;

  const list = $("tile-svc");
  list.replaceChildren();
  s.services.slice(0, 4).forEach((v) => list.appendChild(el("li", "", L(v.title))));

  // Cinta de tecnologías: dos filas en sentido contrario. Decorativa:
  // la lista de verdad está en Sobre mí.
  const belt = $("tile-tech");
  belt.replaceChildren();
  belt.setAttribute("aria-hidden", "true");
  const names = config.skills.flatMap((g) => g.items);
  if (names.length) {
    const half = Math.ceil(names.length / 2);
    [names.slice(0, half), names.slice(half).length ? names.slice(half) : names].forEach((part, r) => {
      const long = [];
      while (long.length < 8) long.push(...part);
      const row = el("div", "belt-row" + (r ? " is-back" : ""));
      [0, 1].forEach(() => {
        const g = el("div", "belt-set");
        long.forEach((n) => g.appendChild(el("span", "chip", n)));
        row.appendChild(g);
      });
      belt.appendChild(row);
    });
  }

  const rail = $("tile-steps");
  rail.replaceChildren();
  rail.style.setProperty("--n", String(Math.max(1, s.steps.length)));
  s.steps.forEach((v, i) => {
    const li = el("li", "", L(v.title));
    li.style.setProperty("--i", String(i));
    rail.appendChild(li);
  });
}

/* ---------- Secciones con textos del panel ---------- */
function renderTexts() {
  const s = config.site;
  const fill = (id, sec, items, make) => {
    const box = $(id);
    box.replaceChildren();
    items.forEach((v, i) => box.appendChild(rv(make(v, i), i, sec)));
  };
  const num = (i) => String(i + 1).padStart(2, "0");

  $("t-legajoria").textContent = L(s.legajoria.title);
  $("lg-text").textContent = L(s.legajoria.text);
  fill("lg-feats", "legajoria", s.legajoria.features, (v, i) => {
    const li = el("li", "tile lg-feat");
    const img = el("img");
    img.src = "legajoria/" + LEGAJORIA_SHOTS[i] + ".webp";
    img.alt = t("s.lg.alt" + i);
    img.width = 960;
    img.height = 720;
    img.loading = "lazy";
    img.decoding = "async";
    const box = el("div", "lg-shot");
    box.appendChild(img);
    const body = el("div", "lg-feat-text");
    body.appendChild(el("p", "tile-label", num(i) + " · " + t("s.lg.f" + i)));
    body.appendChild(el("h3", "", L(v.title)));
    body.appendChild(el("p", "", L(v.text)));
    li.append(box, body);
    return li;
  });
  fill("lg-points", "legajoria", s.legajoria.points, (v) => el("li", "", L(v)));

  fill("svc-list", "servicios", s.services, (v) => {
    const li = el("li");
    li.appendChild(el("h3", "", L(v.title)));
    li.appendChild(el("p", "", L(v.text)));
    return li;
  });

  fill("steps-list", "como-trabajo", s.steps, (v, i) => {
    const li = el("li");
    li.appendChild(el("span", "step-n", num(i)));
    const d = el("div");
    d.appendChild(el("h3", "", L(v.title)));
    d.appendChild(el("p", "", L(v.text)));
    li.appendChild(d);
    return li;
  });

  fill("about-list", "sobre-mi", s.about, (v) => el("p", "bubble", L(v)));

  fill("faq-list", "preguntas", s.faq, (v) => {
    const d = el("details");
    d.name = "faq";
    d.appendChild(el("summary", "", L(v.title)));
    d.appendChild(el("p", "", L(v.text)));
    return d;
  });
}

/* ---------- Legajoria ----------
   El video corre solo, sin sonido y en bucle, y solo mientras se ve.
   No arranca solo con las animaciones apagadas, con ahorro de datos o
   con datos móviles: ahí se le da a reproducir. */
const LEGAJORIA_SHOTS = ["documentos", "estados", "audiencias"];

function initLegajoria() {
  $("demo-btn").addEventListener("click", () => {
    const f = $("contact-form");
    f.elements.motive.value = "cotizar";
    f.elements.motive.dispatchEvent(new Event("change"));
    if (!f.elements.subject.value.trim()) f.elements.subject.value = t("s.lg.subject");
    goToSection("contacto", true);
    f.elements.name.focus({ preventScroll: true });
  });

  const fig = $("lg-video");
  const video = fig.querySelector("video");
  const part = (n) => fig.querySelector('[data-v="' + n + '"]');
  const play = part("play");
  const seek = part("seek");
  const net = navigator.connection || {};
  const mayAuto = () => !reducedMotion() && !net.saveData && net.type !== "cellular";
  let choice = null; // lo que decidió el visitante (true = reproducir): se respeta
  let visible = false;

  // Con JavaScript, nuestros controles en lugar de los del navegador
  video.controls = false;
  fig.querySelector(".lg-ctrl").hidden = false;
  fig.classList.add("is-ready");

  const mmss = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  const paint = () => {
    const d = video.duration || 75;
    seek.max = String(d);
    seek.value = String(video.currentTime);
    seek.style.setProperty("--p", (100 * video.currentTime) / d + "%");
    part("time").textContent = video.currentTime ? mmss(video.currentTime) + " / " + mmss(d) : mmss(d);
    fig.classList.toggle("is-playing", !video.paused);
    play.setAttribute("aria-label", t(video.paused ? "s.lg.play" : "s.lg.pause"));
  };
  const start = () => video.play().catch(() => {}); // el navegador puede negarse: queda el botón
  const toggle = () => {
    choice = video.paused;
    if (choice) start();
    else video.pause();
  };
  ["play", "pause", "timeupdate", "loadedmetadata"].forEach((e) => video.addEventListener(e, paint));
  play.addEventListener("click", toggle);
  video.addEventListener("click", toggle);
  seek.addEventListener("input", () => {
    video.currentTime = Number(seek.value);
    paint();
  });
  part("full").addEventListener("click", () => {
    const ask = video.requestFullscreen || video.webkitEnterFullscreen;
    if (ask) ask.call(video);
  });
  // Encender o apagar las animaciones manda sobre lo elegido antes
  window.syncLgVideo = (motionChanged) => {
    if (motionChanged) choice = null;
    paint();
    if (visible && (choice === null ? mayAuto() : choice)) start();
    else video.pause();
  };
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      window.syncLgVideo();
    }, { threshold: 0.35 }).observe(video);
  }
  paint();
}

/* ---------- whoami se escribe una vez al entrar ---------- */
function typeHero() {
  const out = $("hero-typed");
  if (reducedMotion()) return;
  const word = out.textContent;
  out.textContent = "";
  let i = 0;
  const tick = () => {
    out.textContent = word.slice(0, ++i);
    if (i < word.length) setTimeout(tick, 85);
  };
  setTimeout(tick, 350);
}

/* ---------- Proyectos ----------
   Imagen de cada tarjeta: la captura del panel; si no, el video del
   proyecto (se mueve al pasar el cursor); si no, un dibujo propio. */
const canHover = () => window.matchMedia("(hover: hover)").matches;
let mediaWatcher = null;

function lazyVideo(v, src) {
  const load = () => {
    v.preload = "metadata";
    // Un cuadro del medio, con algo que ver: el primero suele salir en negro
    v.addEventListener("loadedmetadata", () => (v.currentTime = Math.min(12, v.duration * 0.3 || 0)), { once: true });
    v.addEventListener("seeked", () => v.classList.add("is-ready"), { once: true });
    v.src = src;
  };
  if (!("IntersectionObserver" in window)) return load();
  if (!mediaWatcher) {
    mediaWatcher = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          mediaWatcher.unobserve(e.target);
          e.target.loadPreview();
        }),
      { rootMargin: "300px 0px" }
    );
  }
  v.loadPreview = load;
  mediaWatcher.observe(v);
}

function projectMedia(r) {
  const name = projectTitle(r);
  const box = el("div", "media");
  const video = repoVideo(r.name);
  const cover = (config.projects.covers || {})[r.name] || (video ? null : projectBase(r.name).cover);
  const saving = navigator.connection && navigator.connection.saveData;

  if (cover) {
    const img = el("img");
    img.src = cover.src;
    img.alt = name;
    img.loading = "lazy";
    img.decoding = "async";
    if (cover.w && cover.h) {
      img.width = cover.w;
      img.height = cover.h;
    }
    box.appendChild(img);
  } else {
    box.appendChild(patternFor(r.name));
  }
  if (!video) return box;

  let still = null;
  if (!cover && video.kind === "file" && !saving) {
    still = el("video", "still");
    still.muted = true;
    still.loop = true;
    still.playsInline = true;
    still.preload = "none";
    still.tabIndex = -1;
    still.setAttribute("aria-hidden", "true");
    lazyVideo(still, video.src);
    box.appendChild(still);
  }
  const play = el("button", "media-play");
  play.type = "button";
  play.setAttribute("aria-label", t("app.projects.play", { name: name }));
  play.appendChild(el("span", "media-tri"));
  play.addEventListener("click", () => {
    if (video.kind === "frame") {
      const p = videoPlayer(video, "", name);
      box.replaceChildren(p);
      p.querySelector("button").click();
      return;
    }
    const v = el("video", "full");
    v.src = video.src;
    v.controls = true;
    v.autoplay = true;
    v.playsInline = true;
    box.replaceChildren(v);
    v.focus();
  });
  box.appendChild(play);
  if (still) {
    box.addEventListener("pointerenter", () => {
      if (canHover() && !reducedMotion() && still.isConnected) still.play().catch(() => {});
    });
    box.addEventListener("pointerleave", () => still.pause());
  }
  return box;
}

function projectCard(r) {
  const card = el("article", "tile proj" + (isFeatured(r.name) ? " is-featured" : ""));
  card.appendChild(projectMedia(r));
  const body = el("div", "proj-body");
  const head = el("div", "proj-head");
  head.appendChild(el("h3", "", projectTitle(r)));
  if (isFeatured(r.name)) head.appendChild(el("span", "tag tag-feat", t("s.proj.feat")));
  if (r.language) head.appendChild(el("span", "tag", r.language));
  body.appendChild(head);
  const text = projectText(r);
  if (text) body.appendChild(el("p", "", text));

  const c = repoCase(r.name);
  if (c && CASE_FIELDS.some((f) => c[f] && L(c[f]))) {
    const d = el("details");
    d.appendChild(el("summary", "", t("s.proj.case")));
    const dl = el("dl", "case");
    CASE_FIELDS.forEach((f) => {
      if (!c[f] || !L(c[f])) return;
      dl.appendChild(el("dt", "", t("s.case." + f)));
      dl.appendChild(el("dd", "", L(c[f])));
    });
    d.appendChild(dl);
    body.appendChild(d);
  }

  const links = el("div", "proj-links");
  const add = (url, key) => {
    if (!url || !/^https?:/i.test(url)) return;
    const a = el("a", "", t(key));
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", t(key) + ": " + projectTitle(r));
    links.appendChild(a);
  };
  add(safeUrl(r.homepage), "s.proj.web");
  add(safeUrl(r.html_url), "s.proj.code");
  body.appendChild(links);
  card.appendChild(body);
  return card;
}

let reposReady = false;

function renderProjects() {
  const box = $("proj-list");
  box.replaceChildren();
  if (!reposReady) return box.appendChild(el("p", "muted", t("s.proj.loading")));
  const list = visibleRepos().slice(0, PROJECTS_SHOWN);
  if (!list.length) return box.appendChild(el("p", "muted", t(reposError ? "s.proj.error" : "s.proj.empty")));
  list.forEach((r, i) => box.appendChild(rv(projectCard(r), i % 2)));
  scanReveals();
}

/* ---------- Tecnologías y formación (del panel) ---------- */
function renderAbout() {
  const sk = $("skills-list");
  sk.replaceChildren();
  config.skills.forEach((g) => {
    const grp = el("div", "skill-group");
    grp.appendChild(el("p", "", L(g)));
    const chips = el("div", "chips");
    g.items.forEach((name) => {
      const chip = el("span", "chip", name);
      const note = skillNote(name);
      if (note) chip.title = note;
      chips.appendChild(chip);
    });
    grp.appendChild(chips);
    sk.appendChild(grp);
  });
  const ed = $("edu-list");
  ed.replaceChildren();
  config.education.forEach((e) => {
    const li = el("li");
    li.appendChild(el("strong", "", L(e.title)));
    li.appendChild(el("span", "", L(e.place)));
    li.appendChild(el("small", "", [L(e.when), L(e.state)].filter(Boolean).join(" · ")));
    ed.appendChild(li);
  });
}

/* ---------- Formulario de contacto ----------
   postContact (script.js) → api/contact.js: llega a tu correo y a la Bandeja del panel. */
const EXTRA_BY_MOTIVE = { cotizar: [], colaborar: ["collabArea", "link"], empleo: ["company", "link"], otro: [] };
const REQUIRED = ["name", "email", "subject", "message"];
const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;

function initContact() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const openedAt = Date.now();
  const motive = form.elements.motive;
  const status = document.getElementById("form-status");
  const sendBtn = document.getElementById("send-btn");
  const msg = form.elements.message;
  const count = document.getElementById("msg-count");

  const paintMotive = () => {
    const show = EXTRA_BY_MOTIVE[motive.value] || [];
    form.querySelectorAll("[data-extra]").forEach((f) => (f.hidden = !show.includes(f.dataset.extra)));
  };
  motive.addEventListener("change", paintMotive);
  paintMotive();
  const paintCount = () => (count.textContent = msg.value.length + " / 4000");
  msg.addEventListener("input", paintCount);
  paintCount();

  const setErr = (name, text) => {
    const input = form.elements[name];
    const err = document.getElementById("err-" + name);
    if (input) input.setAttribute("aria-invalid", text ? "true" : "false");
    if (err) {
      err.textContent = text || "";
      err.hidden = !text;
      if (input) input.setAttribute("aria-describedby", text ? err.id : "");
    }
  };
  // Se valida al salir del campo, no mientras se escribe
  REQUIRED.forEach((name) => {
    form.elements[name].addEventListener("blur", () => {
      if (form.elements[name].value.trim()) setErr(name, check(name));
    });
  });
  const check = (name) => {
    const v = form.elements[name].value.trim();
    if (!v) return t("app.contact.invalid");
    if (name === "email" && !EMAIL_RE.test(v)) return t("app.contact.invalid");
    return "";
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.hidden = true;
    let first = null;
    REQUIRED.forEach((name) => {
      const err = check(name);
      setErr(name, err);
      if (err && !first) first = form.elements[name];
    });
    if (first) return first.focus();

    const data = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      subject: form.elements.subject.value.trim(),
      message: msg.value.trim(),
      motive: motive.value,
    };
    (EXTRA_BY_MOTIVE[data.motive] || []).forEach((id) => (data[id] = form.elements[id].value.trim()));

    sendBtn.disabled = true;
    const label = sendBtn.textContent;
    sendBtn.textContent = t("app.contact.sending");
    const result = await postContact(
      Object.assign({}, data, { website: form.elements.website.value, lang, elapsed: Date.now() - openedAt })
    );
    sendBtn.disabled = false;
    sendBtn.textContent = label;

    if (result.ok) {
      track("contacto_enviado", { motivo: data.motive });
      document.getElementById("done-text").textContent = t("s.contact.doneText", { name: data.name.split(/\s+/)[0], email: data.email });
      form.reset();
      paintMotive();
      paintCount();
      form.hidden = true;
      document.getElementById("form-done").hidden = false;
      document.getElementById("another-btn").focus();
      return;
    }
    if (result.field && form.elements[result.field]) {
      setErr(result.field, t("app.contact.invalid"));
      form.elements[result.field].focus();
      return;
    }
    // Plan B: el mismo mensaje en el correo del visitante, ya escrito
    status.replaceChildren(document.createTextNode(t("app.contact.fail." + result.reason) + " " + t("s.contact.planB") + " "));
    const a = el("a", "", t("s.contact.mail"));
    const body = t("app.contact.greet") + "\n\n" + data.message + "\n\n— — —\n" + data.name + "\n" + data.email;
    a.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("[" + t("app.contact.motive." + data.motive) + "] " + data.subject) + "&body=" + encodeURIComponent(body);
    status.appendChild(a);
    status.hidden = false;
  });

  document.getElementById("another-btn").addEventListener("click", () => {
    document.getElementById("form-done").hidden = true;
    form.hidden = false;
    form.elements.name.focus();
  });
}

/* ---------- Textos legales: datos, términos, derechos y normas ---------- */
function initLegal() {
  const dlg = document.getElementById("legal-dlg");
  if (!dlg) return;
  const show = (id) => {
    const tabs = $("legal-tabs");
    tabs.replaceChildren();
    LEGAL_ITEMS.forEach((it) => {
      const b = el("button", "", L(it.name));
      b.type = "button";
      b.setAttribute("aria-pressed", String(it.id === id));
      b.addEventListener("click", () => {
        show(it.id);
        $("legal-tabs").querySelector('[aria-pressed="true"]').focus();
      });
      tabs.appendChild(b);
    });
    $("legal-text").textContent = L(LEGAL_ITEMS.find((it) => it.id === id).text);
    dlg.scrollTop = 0;
  };
  const open = () => {
    show("legal-data");
    if (dlg.showModal) dlg.showModal();
    else dlg.setAttribute("open", "");
  };
  ["policy-btn", "policy-btn-2"].forEach((id) => {
    const b = document.getElementById(id);
    if (b) b.addEventListener("click", open);
  });
  document.getElementById("legal-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close(); // clic fuera del cuadro
  });
}

/* ---------- Idioma y config: script.js llama a estas dos ---------- */
const IS_CV = () => document.body.dataset.view === "cv";

function paintTitle() {
  const s = config.site;
  document.title = IS_CV() ? "CV · " + s.name : s.name + " · " + L(s.role);
}

function paintSite() {
  paintTitle();
  if (IS_CV()) return renderCvPage();
  paintLook();
  paintSections();
  renderHero();
  renderTexts();
  renderAbout();
  renderCommands();
  renderProjects();
  paintMotion();
  scanReveals();
}

function onSiteLang() {
  document.querySelectorAll("[data-i18n-placeholder]").forEach((n) => (n.placeholder = t(n.dataset.i18nPlaceholder)));
  const btn = $("lang-btn");
  if (btn) btn.textContent = lang === "es" ? "EN" : "ES";
  paintSite();
}

const onSiteConfig = paintSite;

/* ---------- CV (cv.html) ---------- */
function renderCvPage() {
  const root = $("cv-root");
  if (root && config) buildCv(root);
}

/* ---------- Vista previa del panel (?vista=1) ----------
   Pinta el borrador guardado en este navegador y lo sigue en vivo
   mientras escribes en el panel. No publica nada. */
function readDraft() {
  try {
    const raw = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
    return raw ? normalizeConfig(raw) : null;
  } catch (e) {
    return null;
  }
}

function followDraft() {
  $("draft-bar").hidden = false;
  window.addEventListener("storage", (e) => {
    if (e.key !== DRAFT_KEY) return;
    const next = readDraft();
    if (next) applyConfig(next);
  });
}

/* ---------- Arranque ---------- */
document.addEventListener("DOMContentLoaded", async () => {
  harvestBaseLang(); // el HTML manda: antes de traducir nada
  const year = $("foot-year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Lo publicado, pero sin hacer esperar: si hay copia de una visita
  // anterior se pinta ya; si no, se espera un momento a Supabase.
  const draft = IS_PREVIEW && !IS_CV() ? readDraft() : null;
  const remote = draft ? null : fetchRemoteData();
  let data = cachedRemoteData();
  if (remote && data === undefined) {
    data = await Promise.race([remote, new Promise((r) => setTimeout(r, IS_CV() ? 3000 : 900))]);
  }
  config = draft || (await configFromData(data));
  lastRemote = stableJson(config);

  let startLang = DEFAULT_LANG;
  try {
    startLang = localStorage.getItem(LANG_KEY) || DEFAULT_LANG;
  } catch (e) {}

  if (!IS_CV()) {
    drawFigures();
    drawBits();
    document.documentElement.dataset.motion = "on";
  }
  applyLang(startLang);

  $("lang-btn").addEventListener("click", () => applyLang(lang === "es" ? "en" : "es"));
  initAnalytics();
  if (draft) followDraft();
  else {
    remote.then(receiveRemote);
    // Lo que publiques en el panel se ve al volver a la pestaña
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") refreshRemote();
    });
  }

  if (IS_CV()) {
    $("print-btn").addEventListener("click", () => window.print());
    await loadRepos();
    renderCvPage();
    return;
  }

  initDock();
  initLegajoria();
  // Los enlaces que llevan a una sección van por el mismo camino que los comandos
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-go]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    goToSection(a.dataset.go);
  });
  $("motion-btn").addEventListener("click", toggleMotion);
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", paintMotion);
  initContact();
  initLegal();
  typeHero();
  watchScroll();
  if (location.hash) {
    const id = location.hash.slice(1);
    if ($(id)) setTimeout(() => goToSection(id), 60);
  }

  await loadRepos();
  reposReady = true;
  renderProjects();
});
