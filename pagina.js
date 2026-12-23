/* =========================================================
   PANEL → WEB DEL PORTAFOLIO → PÁGINA PRINCIPAL
   Edita config.site (ver content.js): foto, textos, secciones,
   colores y CV. Cada campo escribe directo en la config; nada sale
   a la web hasta pulsar Publicar. Mientras tanto, el borrador queda
   en este navegador y lo muestra la vista previa (/?vista=1).
   ========================================================= */
const PAGE_DRAFT_KEY = "site-draft"; // el mismo nombre que lee site.js
const PAGE_SECTIONS = {
  legajoria: "Legajoria",
  servicios: "Qué hago",
  proyectos: "Proyectos",
  "como-trabajo": "Cómo trabajo",
  "sobre-mi": "Sobre mí",
  preguntas: "Preguntas frecuentes",
  contacto: "Contacto",
};

/* Bloques abiertos: se recuerdan al volver a pintar */
const pageOpen = new Set(["foto"]);
let pageBase = null; // huella de lo publicado
let pageDirty = false;
let pageTimer = 0;

const pageGet = (path) => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), config.site);
function pageSet(path, value) {
  const keys = path.split(".");
  const last = keys.pop();
  const box = keys.reduce((o, k) => o[k], config.site);
  box[last] = value;
}

/* ---------- Borrador y aviso de cambios ---------- */
function savePageDraft() {
  readAdminForms();
  const clean = normalizeConfig(config);
  try {
    localStorage.setItem(PAGE_DRAFT_KEY, JSON.stringify(clean));
  } catch (e) {}
  pageDirty = pageBase !== null && stableJson(clean) !== pageBase;
  document.getElementById("page-dirty").hidden = !pageDirty;
}

function pageChanged() {
  clearTimeout(pageTimer);
  pageTimer = setTimeout(savePageDraft, 250);
}

/* Lo que hay ahora es lo publicado */
function pageIsPublished() {
  clearTimeout(pageTimer);
  readAdminForms();
  pageBase = stableJson(normalizeConfig(config));
  savePageDraft();
}

/* ---------- Piezas ---------- */
function pageField(label, path, opts) {
  const o = opts || {};
  const lab = el("label", "field pg-field");
  lab.appendChild(el("span", "", label));
  const input = document.createElement(o.rows ? "textarea" : "input");
  input.className = "input";
  if (o.rows) input.rows = o.rows;
  if (o.max) input.maxLength = o.max;
  if (o.lang) input.lang = o.lang;
  input.dataset.path = path;
  input.value = pageGet(path) || "";
  input.addEventListener("input", () => pageSet(path, input.value));
  lab.appendChild(input);
  return lab;
}

/* El mismo texto en los dos idiomas, lado a lado */
function pagePair(label, path, opts) {
  const row = el("div", "pg-pair");
  row.appendChild(pageField(label + " · español", path + ".es", Object.assign({ lang: "es" }, opts)));
  row.appendChild(pageField(label + " · inglés", path + ".en", Object.assign({ lang: "en" }, opts)));
  return row;
}

function pageCheck(label, path) {
  const lab = el("label", "check");
  const cb = document.createElement("input");
  cb.type = "checkbox";
  cb.checked = !!pageGet(path);
  cb.addEventListener("change", () => pageSet(path, cb.checked));
  lab.appendChild(cb);
  lab.appendChild(el("span", "", label));
  return lab;
}

function pageMini(text, title, off, fn) {
  const b = el("button", "mini", text);
  b.type = "button";
  b.title = title;
  b.setAttribute("aria-label", title);
  b.disabled = off;
  b.addEventListener("click", fn);
  return b;
}

/* Lista con agregar, quitar y mover */
function pageList(path, singular, draw, empty) {
  const box = el("div");
  const paint = (focusLast) => {
    box.replaceChildren();
    const list = pageGet(path);
    const swap = (i, j) => {
      [list[i], list[j]] = [list[j], list[i]];
      paint();
      pageChanged();
    };
    list.forEach((v, i) => {
      const card = el("fieldset", "edit-card pg-item");
      const bar = el("div", "admin-row pg-bar");
      const name = singular + " " + (i + 1);
      bar.appendChild(el("span", "grow", name));
      bar.appendChild(pageMini("▲", "Subir " + name, i === 0, () => swap(i, i - 1)));
      bar.appendChild(pageMini("▼", "Bajar " + name, i === list.length - 1, () => swap(i, i + 1)));
      bar.appendChild(pageMini("✕", "Quitar " + name, false, () => {
        list.splice(i, 1);
        paint();
        pageChanged();
      }));
      card.appendChild(bar);
      draw(path + "." + i).forEach((n) => card.appendChild(n));
      box.appendChild(card);
    });
    const add = el("button", "btn", "+ " + singular);
    add.type = "button";
    add.disabled = list.length >= SITE_MAX_LIST;
    add.addEventListener("click", () => {
      list.push(empty());
      paint(true);
      pageChanged();
    });
    box.appendChild(add);
    if (focusLast) {
      const first = box.querySelector(".pg-item:last-of-type .input");
      if (first) first.focus();
    }
  };
  paint();
  return box;
}

const emptyPair = () => ({ es: "", en: "" });
const emptyBlock = () => ({ title: emptyPair(), text: emptyPair() });
const blockFields = (t1, t2) => (p) => [
  pagePair(t1, p + ".title", { max: 160 }),
  pagePair(t2, p + ".text", { rows: 3, max: 900 }),
];

/* Botón que elige una imagen, la reduce, la sube y avisa */
function imagePicker(label, folder, done) {
  const wrap = el("div", "pg-pick");
  const file = document.createElement("input");
  file.type = "file";
  file.accept = "image/jpeg,image/png,image/webp";
  file.hidden = true;
  const btn = el("button", "btn", label);
  btn.type = "button";
  const note = el("span", "repo-video-note");
  note.setAttribute("role", "status");
  const say = (text, bad) => {
    note.textContent = text;
    note.classList.toggle("is-bad", !!bad);
  };
  btn.addEventListener("click", () => file.click());
  file.addEventListener("change", async () => {
    const f = file.files[0];
    file.value = "";
    if (!f) return;
    if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return say("Usa una imagen JPG, PNG o WebP.", true);
    btn.disabled = true;
    say("Subiendo…");
    try {
      done(await uploadImage(folder, f));
      say("Lista. Falta pulsar Publicar.");
      pageChanged();
    } catch (e) {
      say("No se pudo subir: " + ((e && e.message) || "error desconocido"), true);
    } finally {
      btn.disabled = false;
    }
  });
  wrap.append(btn, file, note);
  return wrap;
}

/* ---------- Bloques del editor ---------- */
function photoEditor() {
  const row = el("div", "pg-photo");
  const img = el("img");
  img.alt = "Tu foto actual";
  const show = () => (img.src = config.site.photo.src);
  show();
  const side = el("div");
  side.appendChild(el("p", "admin-hint", "Se ve entera, sin recorte, sea horizontal o vertical. Se reduce antes de subir y se le quita la información oculta, como el lugar donde se tomó."));
  side.appendChild(imagePicker("Cambiar foto", "foto", (p) => {
    config.site.photo = p;
    show();
  }));
  const back = el("button", "btn", "Volver a la foto inicial");
  back.type = "button";
  back.addEventListener("click", () => {
    config.site.photo = Object.assign({}, DEFAULT_SITE.photo);
    show();
    pageChanged();
  });
  side.appendChild(back);
  row.append(img, side);
  return row;
}

function sectionsEditor() {
  const box = el("div", "admin-list");
  const paint = () => {
    box.replaceChildren();
    const list = config.site.sections;
    const swap = (i, j) => {
      [list[i], list[j]] = [list[j], list[i]];
      paint();
      pageChanged();
    };
    list.forEach((s, i) => {
      const name = PAGE_SECTIONS[s.id] || s.id;
      const row = el("div", "admin-row");
      const lab = el("label", "grow pg-on");
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = s.on;
      cb.disabled = s.id === "contacto"; // ahí llevan los botones
      cb.addEventListener("change", () => (s.on = cb.checked));
      lab.append(cb, el("span", "", name));
      row.appendChild(lab);
      row.appendChild(pageMini("▲", "Subir " + name, i === 0, () => swap(i, i - 1)));
      row.appendChild(pageMini("▼", "Bajar " + name, i === list.length - 1, () => swap(i, i + 1)));
      box.appendChild(row);
    });
  };
  paint();
  return box;
}

function lookEditor() {
  const box = el("div");
  const themes = el("div", "pg-themes");
  themes.setAttribute("role", "radiogroup");
  themes.setAttribute("aria-label", "Paleta");
  SITE_THEMES.forEach((x) => {
    const lab = el("label", "pg-theme");
    const r = document.createElement("input");
    r.type = "radio";
    r.name = "pg-theme";
    r.checked = config.site.look.theme === x.id;
    r.addEventListener("change", () => (config.site.look.theme = x.id));
    const dots = el("span", "pg-dots");
    x.dots.forEach((c) => {
      const d = el("i");
      d.style.background = c;
      dots.appendChild(d);
    });
    lab.append(r, dots, el("strong", "", x.name), el("span", "admin-hint", x.note));
    themes.appendChild(lab);
  });
  box.appendChild(themes);

  const own = el("div", "pg-own");
  const lab = el("label", "check");
  const cb = document.createElement("input");
  cb.type = "checkbox";
  cb.checked = !!config.site.look.accent;
  lab.append(cb, el("span", "", "Usar mi propio color en botones y enlaces"));
  const pick = document.createElement("input");
  pick.type = "color";
  pick.className = "input color";
  pick.value = config.site.look.accent || "#c8352f";
  pick.setAttribute("aria-label", "Color propio");
  const sync = () => {
    pick.hidden = !cb.checked;
    config.site.look.accent = cb.checked ? pick.value : "";
  };
  cb.addEventListener("change", sync);
  pick.addEventListener("input", sync);
  sync();
  own.append(lab, pick);
  box.appendChild(own);
  box.appendChild(el("p", "admin-hint", "Si el color no se alcanza a leer sobre el fondo, la página lo aclara o lo oscurece un poco."));
  box.appendChild(pageCheck("Animaciones y transiciones", "look.motion"));
  return box;
}

const PAGE_BLOCKS = [
  ["foto", "Foto y presentación", () => [
    photoEditor(),
    pageField("Nombre", "name", { max: 80 }),
    pagePair("Cargo", "role", { max: 120 }),
    pagePair("Presentación", "pitch", { rows: 3, max: 500 }),
    pagePair("Debajo de la foto", "place", { max: 120 }),
    pageCheck("Mostrar aviso junto a la foto", "badge.on"),
    pagePair("Texto del aviso", "badge", { max: 60 }),
  ]],
  ["sobre", "Sobre mí", () => [
    el("p", "admin-hint", "Cada mensaje sale como una burbuja. Las tecnologías y los estudios están en las pestañas Habilidades y Educación."),
    pageList("about", "Mensaje", (p) => [pagePair("Texto", p, { rows: 3, max: 900 })], emptyPair),
  ]],
  ["secciones", "Orden de las secciones", () => [
    el("p", "admin-hint", "Quita la marca para esconder una sección. También desaparece de los comandos y del tablero."),
    sectionsEditor(),
  ]],
  ["colores", "Colores y movimiento", () => [lookEditor()]],
  ["servicios", "Qué hago", () => [pageList("services", "Servicio", blockFields("Título", "Descripción"), emptyBlock)]],
  ["legajoria", "Legajoria", () => [
    pagePair("Título", "legajoria.title", { max: 160 }),
    pagePair("Descripción", "legajoria.text", { rows: 3, max: 900 }),
    el("p", "admin-hint", "Las tres funciones van con su captura: carpetas, plazos y audiencias, en ese orden."),
    ...pageGet("legajoria.features").flatMap((v, i) => blockFields("Función " + (i + 1), "Descripción " + (i + 1))("legajoria.features." + i)),
    pageList("legajoria.points", "Punto", (p) => [pagePair("Texto", p, { max: 160 })], emptyPair),
  ]],
  ["pasos", "Cómo trabajo", () => [pageList("steps", "Paso", blockFields("Título", "Descripción"), emptyBlock)]],
  ["preguntas", "Preguntas frecuentes", () => [pageList("faq", "Pregunta", blockFields("Pregunta", "Respuesta"), emptyBlock)]],
  ["cv", "Perfil del CV", () => [pagePair("Perfil", "cv", { rows: 7, max: 2000 })]],
];

function renderPageEditor() {
  const root = document.getElementById("page-editor");
  root.replaceChildren();
  PAGE_BLOCKS.forEach(([id, title, make]) => {
    const d = el("details", "pg-block");
    d.open = pageOpen.has(id);
    d.addEventListener("toggle", () => (d.open ? pageOpen.add(id) : pageOpen.delete(id)));
    d.appendChild(el("summary", "", title));
    const body = el("div", "pg-body");
    make().forEach((n) => body.appendChild(n));
    d.appendChild(body);
    root.appendChild(d);
  });
}

/* ---------- Proyectos: nombre, descripción y captura propios ----------
   Lo llama renderAdminRepos (admin.js) para cada repo. */
function repoPageFields(repo) {
  const det = el("details", "repo-case-edit");
  det.appendChild(el("summary", "", "Nombre, descripción y captura en la web"));
  const store = (key, val) => {
    const all = config.projects.texts;
    const c = (all[repo.name] = all[repo.name] || { title: "", es: "", en: "" });
    c[key] = val;
    if (!c.title.trim() && !c.es.trim() && !c.en.trim()) delete all[repo.name];
  };
  const cur = config.projects.texts[repo.name] || {};
  det.appendChild(el("p", "admin-hint", "En gris está lo que ya sale en la web. Escribe solo si quieres cambiarlo."));
  [
    ["title", "Nombre", 80, 1, projectTitle({ name: repo.name })],
    ["es", "Descripción (español)", 400, 4, projectBase(repo.name).es || repo.description || ""],
    ["en", "Descripción (inglés)", 400, 4, projectBase(repo.name).en || ""],
  ].forEach(([key, label, max, rows, ph]) => {
    const lab = el("label", "field");
    lab.appendChild(el("span", "", label));
    const ta = document.createElement("textarea");
    ta.className = "input";
    ta.rows = rows;
    ta.maxLength = max;
    ta.placeholder = ph;
    ta.value = cur[key] || "";
    ta.addEventListener("input", () => store(key, ta.value));
    lab.appendChild(ta);
    det.appendChild(lab);
  });

  const img = el("img", "pg-cover");
  img.alt = "Captura de " + repo.name;
  const drop = el("button", "btn", "Quitar captura");
  drop.type = "button";
  const show = () => {
    const c = config.projects.covers[repo.name];
    img.hidden = drop.hidden = !c;
    if (c) img.src = c.src;
  };
  drop.addEventListener("click", () => {
    delete config.projects.covers[repo.name];
    show();
    pageChanged();
  });
  det.append(img, imagePicker("Subir captura", "proyecto-" + repo.name, (c) => {
    config.projects.covers[repo.name] = c;
    show();
  }), drop);
  show();
  return det;
}

function initPageEditor() {
  const body = document.getElementById("admin-panel-body");
  ["input", "change"].forEach((ev) => body.addEventListener(ev, pageChanged));
  document.getElementById("page-preview").addEventListener("click", () => {
    savePageDraft();
    window.open("/?vista=1", "vista-previa");
  });
  // Cerrar la pestaña con cambios sin publicar: el navegador pregunta
  window.addEventListener("beforeunload", (e) => {
    if (pageDirty) e.preventDefault();
  });
}
