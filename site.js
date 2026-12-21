/* =========================================================
   SITIO PRINCIPAL (index.html y cv.html)
   Una sola página con forma de ventana de terminal. Reusa de
   script.js la config del panel (Supabase), los repos de GitHub,
   los textos en dos idiomas, el envío del formulario y el CV.
   script.js no arranca el escritorio aquí: <html data-page="site">.
   ========================================================= */

/* Tu foto: súbela al repo (por ejemplo foto.jpg) y pon aquí su
   nombre. Vacío = se ven tus iniciales. */
const PHOTO_URL = "";
const PROJECTS_SHOWN = 6;

/* ---------- Textos del sitio ----------
   Los textos en español salen del propio HTML (data-i18n); aquí
   van los que se arman en JavaScript y todos los de inglés. */
Object.assign(I18N.es, {
  "s.cmd.ph": "escribe un comando",
  "s.cmd.type": "Escribir un comando",
  "s.proj.empty": "Todavía no hay proyectos publicados.",
  "s.proj.error": "GitHub no respondió. Mira mis proyectos directamente allá.",
  "s.proj.web": "Ver sitio",
  "s.proj.code": "Código",
  "s.proj.case": "Ver caso",
  "s.proj.video": "Ver video",
  "s.proj.feat": "Destacado",
  "s.proj.nodesc": "Sin descripción todavía.",
  "s.case.role": "Mi papel",
  "s.case.problem": "El problema",
  "s.case.solution": "La solución",
  "s.case.result": "El resultado",
  "s.cmd.goto": "→ {path}",
  "s.cmd.open": "→ abriendo {what}…",
  "s.cmd.unknown": "Comando no encontrado: {cmd}. Escribe help.",
  "s.cmd.help": "Estos son los comandos. Toca uno o escríbelo.",
  "s.cmd.lang": "→ idioma: español",
  "s.contact.doneText": "Gracias, {name}. Te respondo a {email} lo antes posible.",
  "s.contact.planB": "Si prefieres, envíamelo desde tu correo:",
  "s.contact.mail": "Abrir mi correo con el mensaje",
  "s.cv.title": "Currículum",
  "s.cv.back": "← Volver al sitio",
  "s.cv.print": "Guardar como PDF",
  "s.cv.loading": "Armando el CV…",
});

Object.assign(I18N.en, {
  "meta.title": "Andrés Madrid · Software developer",
  "s.skip": "Skip to content",
  "s.tb.nav": "Shortcuts",
  "s.tb.lang": "Change language",
  "s.tb.desktop": "Desktop mode",
  "s.tb.contact": "Contact",
  "s.cmd.title": "Commands",
  "s.cmd.hint": "Tap one or type it below.",
  "s.cmd.label": "Type a command",
  "s.cmd.ph": "type a command",
  "s.cmd.type": "Type a command",
  "s.hero.role": "Software developer",
  "s.hero.pitch": "I build custom software so notaries, foundations, conciliation centers and companies can work with less paper and more control: document systems, websites and secure apps.",
  "s.hero.meta": "Colombia · Independent developer",
  "s.hero.contact": "Contact me",
  "s.hero.projects": "See projects",
  "s.hero.cv": "Download CV",
  "s.svc.title": "What I do",
  "s.svc.1.t": "Custom software",
  "s.svc.1.d": "Web and desktop systems built around your process, not the other way around. With users, permissions and well-kept data.",
  "s.svc.2.t": "Document management",
  "s.svc.2.d": "Case files, filing and digital archives with full traceability. That is how Legajo was born, my system for conciliation and insolvency.",
  "s.svc.3.t": "Websites and portals",
  "s.svc.3.d": "Fast, secure sites with a panel so you can update your content without depending on anyone.",
  "s.svc.4.t": "Apps and automation",
  "s.svc.4.d": "Installable phone apps, alerts and automated tasks that save your team hours.",
  "s.proj.title": "Featured projects",
  "s.proj.loading": "Loading projects…",
  "s.proj.all": "See all on GitHub",
  "s.proj.empty": "No published projects yet.",
  "s.proj.error": "GitHub did not respond. See my projects there directly.",
  "s.proj.web": "Visit site",
  "s.proj.code": "Code",
  "s.proj.case": "Read case",
  "s.proj.video": "Watch video",
  "s.proj.feat": "Featured",
  "s.proj.nodesc": "No description yet.",
  "s.case.role": "My role",
  "s.case.problem": "The problem",
  "s.case.solution": "The solution",
  "s.case.result": "The result",
  "s.how.title": "How I work",
  "s.how.1.t": "Conversation",
  "s.how.1.d": "You tell me what you need and how you work today. I tell you honestly what can be done.",
  "s.how.2.t": "Quote",
  "s.how.2.d": "A clear proposal: what gets delivered, how long it takes and what it costs. No fine print.",
  "s.how.3.t": "Development with progress",
  "s.how.3.d": "You see the system working in parts and test it before the end, not only when it is finished.",
  "s.how.4.t": "Delivery",
  "s.how.4.d": "Published and ready to use, with your users created and a walkthrough for your team.",
  "s.how.5.t": "Support",
  "s.how.5.d": "Maintenance, fixes and improvements whenever you need them. You talk directly to the person who built it.",
  "s.about.title": "About me",
  "s.about.b1": "Hi, I'm Andrés. I build software from Colombia and work independently.",
  "s.about.b2": "I specialize in automating processes and handling data where rules matter: case files, filing, conciliation and insolvency.",
  "s.about.b3": "You work directly with me, no middlemen: you talk to the person who builds it.",
  "s.about.skills": "Technologies",
  "s.about.edu": "Education",
  "s.contact.title": "Let's talk about your project",
  "s.contact.lead": "Tell me what you need. I'll reply to the email you leave.",
  "s.contact.sent": "message sent",
  "s.contact.li": "My professional profile",
  "s.contact.gh": "My code",
  "s.contact.doneText": "Thanks, {name}. I'll reply to {email} as soon as I can.",
  "s.contact.planB": "If you prefer, send it from your email:",
  "s.contact.mail": "Open my email with the message",
  "s.foot.desktop": "Open desktop mode",
  "s.cmd.goto": "→ {path}",
  "s.cmd.open": "→ opening {what}…",
  "s.cmd.unknown": "Command not found: {cmd}. Type help.",
  "s.cmd.help": "These are the commands. Tap one or type it.",
  "s.cmd.lang": "→ language: English",
  "s.cv.title": "Résumé",
  "s.cv.back": "← Back to the site",
  "s.cv.print": "Save as PDF",
  "s.cv.loading": "Building the résumé…",
});

/* ---------- Comandos ----------
   Uno por sección y cuatro más. Se aceptan los nombres en los dos
   idiomas y los alias, escriba como escriba el visitante. */
const COMMANDS = [
  { name: { es: "whoami", en: "whoami" }, target: "inicio", desc: { es: "Quién soy", en: "Who I am" }, alias: ["inicio", "home", "start"] },
  { name: { es: "servicios", en: "services" }, target: "servicios", desc: { es: "Qué hago", en: "What I do" }, alias: ["que-hago"] },
  { name: { es: "proyectos", en: "projects" }, target: "proyectos", desc: { es: "Proyectos destacados", en: "Featured projects" }, alias: ["ls"] },
  { name: { es: "como-trabajo", en: "how-i-work" }, target: "como-trabajo", desc: { es: "Cómo trabajo", en: "How I work" }, alias: ["proceso", "process"] },
  { name: { es: "sobre-mi", en: "about" }, target: "sobre-mi", desc: { es: "Tecnologías y formación", en: "Skills and education" }, alias: ["skills"] },
  { name: { es: "contacto", en: "contact" }, target: "contacto", desc: { es: "Escríbeme", en: "Write to me" }, alias: ["mail", "email"] },
  { name: { es: "cv", en: "cv" }, action: "cv", desc: { es: "Abrir mi CV", en: "Open my CV" }, alias: ["resume", "curriculum"] },
  { name: { es: "escritorio", en: "desktop" }, action: "desktop", desc: { es: "Modo escritorio retro", en: "Retro desktop mode" }, alias: [] },
  { name: { es: "idioma", en: "language" }, action: "lang", desc: { es: "Switch to English", en: "Cambiar a español" }, alias: ["lang", "en", "es"] },
  { name: { es: "help", en: "help" }, action: "help", desc: { es: "Ver esta lista", en: "Show this list" }, alias: ["ayuda", "?", "man"] },
];

const norm = (s) =>
  String(s || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/^>\s*/, "")
    .replace(/\s+/g, "-");

function findCommand(text) {
  const q = norm(text);
  return COMMANDS.find((c) => [c.name.es, c.name.en].concat(c.alias).map(norm).includes(q)) || null;
}

/* Cuenta el uso de comandos en Vercel Analytics (los eventos propios
   solo se ven en los planes de pago; en el gratuito no hace nada) */
function track(name, data) {
  try {
    if (typeof window.va === "function") window.va("event", { name, data });
  } catch (e) {}
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function sayOut(text, bad) {
  document.querySelectorAll(".cmd-out").forEach((o) => {
    o.textContent = text;
    o.classList.toggle("is-bad", !!bad);
  });
}

function goToSection(id, keepFocus) {
  const sec = document.getElementById(id);
  if (!sec) return;
  sec.classList.add("in");
  sec.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
  // El foco va al título, para lectores de pantalla y teclado
  const title = sec.querySelector(".sec-title, h1");
  if (title && !keepFocus) {
    if (!title.hasAttribute("tabindex")) title.setAttribute("tabindex", "-1");
    title.focus({ preventScroll: true });
  }
  try {
    history.replaceState(null, "", "#" + id);
  } catch (e) {}
}

function runCommand(text, fromInput) {
  const raw = String(text || "").trim();
  if (!raw) return;
  const c = findCommand(raw);
  if (!c) {
    track("comando_desconocido", { cmd: raw.slice(0, 30) });
    sayOut(t("s.cmd.unknown", { cmd: raw.slice(0, 30) }), true);
    flashList();
    return;
  }
  track("comando", { cmd: c.name.es });
  if (c.target) {
    sayOut(t("s.cmd.goto", { path: "~/" + L(c.name) }));
    goToSection(c.target, fromInput);
  } else if (c.action === "cv") {
    sayOut(t("s.cmd.open", { what: "cv" }));
    location.href = "/cv";
  } else if (c.action === "desktop") {
    sayOut(t("s.cmd.open", { what: L(c.name) }));
    location.href = "/escritorio";
  } else if (c.action === "lang") {
    applyLang(lang === "es" ? "en" : "es");
    sayOut(t("s.cmd.lang"));
  } else if (c.action === "help") {
    sayOut(t("s.cmd.help"));
    flashList();
  }
}

function flashList() {
  document.querySelectorAll("#cmd-list a, #cmd-list button, #cmdbar-chips button").forEach((b, i) => {
    b.classList.remove("is-flash");
    void b.offsetWidth;
    if (!reducedMotion()) setTimeout(() => b.classList.add("is-flash"), i * 30);
  });
}

/* Lista de la izquierda y fichas de la barra del celular. Son <a> o
   <button> de verdad: una notaría no tiene por qué escribir comandos. */
function renderCommands() {
  const list = document.getElementById("cmd-list");
  if (list) {
    list.replaceChildren();
    COMMANDS.forEach((c) => {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.cmd = c.name.es;
      if (c.target) b.dataset.target = c.target;
      b.appendChild(el("code", "", L(c.name)));
      b.appendChild(el("span", "", L(c.desc)));
      b.addEventListener("click", () => runCommand(L(c.name)));
      li.appendChild(b);
      list.appendChild(li);
    });
  }
  const chips = document.getElementById("cmdbar-chips");
  if (chips) {
    chips.replaceChildren();
    COMMANDS.forEach((c) => {
      const b = el("button", "", L(c.name));
      b.type = "button";
      b.dataset.cmd = c.name.es;
      if (c.target) b.dataset.target = c.target;
      b.setAttribute("aria-label", L(c.name) + ": " + L(c.desc));
      b.addEventListener("click", () => runCommand(L(c.name)));
      chips.appendChild(b);
    });
  }
  document.querySelectorAll(".cmd-name[data-cmd-name]").forEach((n) => {
    const c = findCommand(n.dataset.cmdName);
    if (c) n.textContent = L(c.name);
  });
}

function bindCommandInput(formId, inputId) {
  const form = document.getElementById(formId);
  const input = document.getElementById(inputId);
  if (!form || !input) return;
  const history = [];
  let pos = 0;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value;
    if (v.trim()) {
      history.push(v);
      pos = history.length;
    }
    input.value = "";
    runCommand(v, true);
  });
  // Flechas arriba y abajo: comandos anteriores, como en una terminal
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && history.length) {
      pos = Math.max(0, pos - 1);
      input.value = history[pos];
      e.preventDefault();
    } else if (e.key === "ArrowDown" && history.length) {
      pos = Math.min(history.length, pos + 1);
      input.value = history[pos] || "";
      e.preventDefault();
    }
  });
}

/* ---------- Sección actual: resalta su comando y cambia la ruta de la barra ---------- */
function watchSections() {
  const secs = [...document.querySelectorAll("main .sec")];
  const path = document.getElementById("tb-path");
  const mark = (id) => {
    document.querySelectorAll("[data-target]").forEach((b) => b.classList.toggle("is-active", b.dataset.target === id));
    const c = COMMANDS.find((x) => x.target === id);
    if (path) path.textContent = "andres@madrid: ~/" + (c && id !== "inicio" ? L(c.name) : "portafolio");
    // La ficha activa a la vista en la barra del celular
    const chip = document.querySelector('#cmdbar-chips [data-target="' + id + '"]');
    if (chip && chip.scrollIntoView && window.matchMedia("(max-width: 960px)").matches) {
      chip.scrollIntoView({ inline: "nearest", block: "nearest", behavior: reducedMotion() ? "auto" : "smooth" });
    }
  };
  if (!("IntersectionObserver" in window)) return;
  let current = "";
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("in");
      });
      // La sección cuyo borde superior está más cerca de la barra
      const top = secs
        .map((s) => [s, s.getBoundingClientRect().top])
        .filter(([, y]) => y < window.innerHeight * 0.45)
        .pop();
      const id = top ? top[0].id : secs[0].id;
      if (id !== current) {
        current = id;
        mark(id);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: [0, 0.15, 0.5] }
  );
  secs.forEach((s, i) => {
    if (i > 0 && !reducedMotion()) s.classList.add("reveal");
    io.observe(s);
  });
  window.addEventListener("scroll", () => {
    const top = secs.filter((s) => s.getBoundingClientRect().top < window.innerHeight * 0.45).pop();
    const id = top ? top.id : secs[0].id;
    if (id !== current) {
      current = id;
      mark(id);
    }
  }, { passive: true });
  mark("inicio");
}

/* ---------- whoami se escribe una vez al entrar ---------- */
function typeHero() {
  const out = document.getElementById("hero-typed");
  if (!out || reducedMotion()) return;
  const word = out.textContent;
  out.textContent = "";
  let i = 0;
  const tick = () => {
    out.textContent = word.slice(0, ++i);
    if (i < word.length) setTimeout(tick, 85);
  };
  setTimeout(tick, 250);
}

/* ---------- Proyectos ---------- */
const prettyName = (name) => {
  const s = String(name || "").replace(/[-_]+/g, " ").trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
};

function projectCard(r) {
  const card = el("article", "card proj");
  const head = el("div", "proj-head");
  head.appendChild(el("h3", "", prettyName(r.name)));
  const tags = el("div", "proj-tags");
  if (isFeatured(r.name)) tags.appendChild(el("span", "tag tag-feat", t("s.proj.feat")));
  if (r.language) tags.appendChild(el("span", "tag", r.language));
  head.appendChild(tags);
  card.appendChild(head);
  card.appendChild(el("p", "", r.description || t("s.proj.nodesc")));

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
    card.appendChild(d);
  }
  const video = repoVideo(r.name);
  if (video) {
    const d = el("details");
    d.appendChild(el("summary", "", t("s.proj.video")));
    d.addEventListener("toggle", () => {
      if (d.open && !d.querySelector(".video-box")) d.appendChild(videoPlayer(video, "", prettyName(r.name)));
    });
    card.appendChild(d);
  }

  const links = el("div", "proj-links");
  const web = safeUrl(r.homepage);
  if (web && /^https?:/i.test(web)) {
    const a = el("a", "", t("s.proj.web"));
    a.href = web;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    links.appendChild(a);
  }
  const code = safeUrl(r.html_url);
  if (code) {
    const a = el("a", "", t("s.proj.code"));
    a.href = code;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    links.appendChild(a);
  }
  card.appendChild(links);
  return card;
}

let reposReady = false;

function renderProjects() {
  const box = document.getElementById("proj-list");
  if (!box) return;
  box.replaceChildren();
  if (!reposReady) return box.appendChild(el("p", "muted", t("s.proj.loading")));
  const list = visibleRepos().slice(0, PROJECTS_SHOWN);
  if (!list.length) return box.appendChild(el("p", "muted", t(reposError ? "s.proj.error" : "s.proj.empty")));
  list.forEach((r) => box.appendChild(projectCard(r)));
}

/* ---------- Tecnologías y formación (del panel) ---------- */
function renderAbout() {
  const sk = document.getElementById("skills-list");
  if (sk) {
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
  }
  const ed = document.getElementById("edu-list");
  if (ed) {
    ed.replaceChildren();
    config.education.forEach((e) => {
      const li = el("li");
      li.appendChild(el("strong", "", L(e.title)));
      li.appendChild(el("span", "", L(e.place)));
      li.appendChild(el("small", "", [L(e.when), L(e.state)].filter(Boolean).join(" · ")));
      ed.appendChild(li);
    });
  }
}

/* ---------- Foto ---------- */
function paintPhoto() {
  if (!PHOTO_URL) return;
  const box = document.getElementById("avatar");
  const img = document.createElement("img");
  img.src = PHOTO_URL;
  img.alt = "Andrés Madrid";
  img.width = 168;
  img.height = 168;
  img.decoding = "async";
  img.addEventListener("load", () => box.replaceChildren(img));
}

/* ---------- Formulario de contacto ----------
   El mismo envío que el escritorio (postContact → api/contact.js):
   llega a tu correo y a la Bandeja del panel. */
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

/* ---------- Política de tratamiento de datos ---------- */
function initLegal() {
  const dlg = document.getElementById("legal-dlg");
  if (!dlg) return;
  const open = () => {
    const item = LEGAL_ITEMS.find((i) => i.id === "legal-data");
    document.getElementById("legal-text").textContent = item ? L(item.text) : "";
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
function onSiteLang() {
  document.querySelectorAll("[data-i18n-placeholder]").forEach((n) => (n.placeholder = t(n.dataset.i18nPlaceholder)));
  const btn = document.getElementById("lang-btn");
  if (btn) btn.textContent = lang === "es" ? "EN" : "ES";
  if (document.body.dataset.view === "cv") return renderCvPage();
  renderCommands();
  renderProjects();
  renderAbout();
}

function onSiteConfig() {
  if (document.body.dataset.view === "cv") return renderCvPage();
  renderProjects();
  renderAbout();
}

/* ---------- CV (cv.html) ---------- */
function renderCvPage() {
  const root = document.getElementById("cv-root");
  if (!root || !config) return;
  buildCv(root);
}

/* ---------- Arranque ---------- */
document.addEventListener("DOMContentLoaded", async () => {
  document.documentElement.classList.add("js");
  harvestBaseLang(); // el HTML manda: antes de traducir nada
  const year = document.getElementById("foot-year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Config publicada en el panel; si no hay red, la última vista o la de fábrica
  let data = await fetchRemoteData();
  if (data === undefined) data = cachedRemoteData();
  else cacheRemoteData(data);
  config = await configFromData(data);
  lastRemote = stableJson(config);

  let startLang = DEFAULT_LANG;
  try {
    startLang = localStorage.getItem(LANG_KEY) || DEFAULT_LANG;
  } catch (e) {}
  applyLang(startLang);

  document.getElementById("lang-btn").addEventListener("click", () => applyLang(lang === "es" ? "en" : "es"));
  initAnalytics();
  // Lo que publiques en el panel se ve al volver a la pestaña
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") refreshRemote();
  });

  if (document.body.dataset.view === "cv") {
    document.getElementById("print-btn").addEventListener("click", () => window.print());
    await loadRepos();
    renderCvPage();
    return;
  }

  paintPhoto();
  bindCommandInput("cmd-form", "cmd-text");
  bindCommandInput("cmdbar-form", "cmdbar-text");
  const kb = document.getElementById("cmdbar-kb");
  kb.addEventListener("click", () => {
    const f = document.getElementById("cmdbar-form");
    f.hidden = !f.hidden;
    kb.setAttribute("aria-expanded", String(!f.hidden));
    if (!f.hidden) document.getElementById("cmdbar-text").focus();
  });
  // Los botones que llevan a una sección pasan por el mismo camino que los comandos
  document.querySelectorAll("[data-cmd-link]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const c = findCommand(a.dataset.cmdLink);
      if (c && c.target) goToSection(c.target);
    });
  });
  initContact();
  initLegal();
  typeHero();
  watchSections();
  if (location.hash) {
    const id = location.hash.slice(1);
    if (document.getElementById(id)) setTimeout(() => goToSection(id), 60);
  }

  await loadRepos();
  reposReady = true;
  renderProjects();
});
