/* =========================================================
   FORMULARIO DE CONTACTO — envío directo
   Función de Vercel (Node). El formulario de la página principal
   llega aquí: se guarda en la Bandeja del panel
   (tabla fl_messages) y te llega al correo con Brevo. El visitante
   no sale del portafolio ni abre su correo. No usa cookies.

   Variables de entorno: ver api/_lib.js. Sin proveedor de correo
   ni base de datos responde 503 y la página ofrece abrir el correo.
   ========================================================= */
const crypto = require("crypto");
const { BRAND, SITE_URL, reply, esc, stamp, canSendMail, sendMail, canUseDb, db, brandEmail } = require("./_lib");
const { pushAll } = require("./_push");

const LIMITS = { name: 80, email: 120, subject: 120, message: 4000 };
const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;

/* Formatos de correo: cada motivo del formulario lleva su etiqueta en
   el asunto, su titular y los datos extra que pide. */
const EXTRA_MAX = 160;
const MOTIVES = {
  cotizar: {
    tag: "Cotización",
    accent: "#ff7f6e",
    title: "Quieren cotizar un proyecto",
    rows: [],
  },
  colaborar: {
    tag: "Colaboración",
    accent: "#93cf9b",
    title: "Quieren colaborar contigo",
    rows: [["collabArea", "En qué"], ["link", "Enlace"]],
  },
  empleo: {
    tag: "Empleo",
    accent: "#cbbde6",
    title: "Tienes una oferta de empleo",
    rows: [["company", "Empresa"], ["link", "Vacante"]],
  },
  otro: { tag: "Contacto", accent: "#f6f0e8", title: "Tienes un mensaje nuevo", rows: [] },
};

/* Freno contra envíos en ráfaga: 5 mensajes cada 10 minutos por
   IP. Vive en la memoria de la función, así que es aproximado
   (cada instancia lleva su cuenta), pero corta a un bot simple. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

function tooMany(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((at) => now - at < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) {
    for (const [key, list] of hits) {
      if (now - list[list.length - 1] > WINDOW_MS) hits.delete(key);
    }
  }
  return recent.length > MAX_PER_WINDOW;
}

/* El freno que sí comparten todas las instancias: lo que ya entró a la
   Bandeja en esos 10 minutos. Protege la cuota diaria de Brevo si el
   ataque viene de muchas IP. Si la base no responde, no estorba. */
const MAX_ALL = 20;
const MAX_SAME_EMAIL = 3;
async function inboxBusy(email) {
  if (!canUseDb()) return false;
  try {
    const since = new Date(Date.now() - WINDOW_MS).toISOString();
    const rows = (await db("fl_messages?select=email&created_at=gte." + encodeURIComponent(since) + "&limit=" + MAX_ALL)) || [];
    return rows.length >= MAX_ALL || rows.filter((r) => r.email === email).length >= MAX_SAME_EMAIL;
  } catch (e) {
    console.error("Freno sin revisar:", e.message);
    return false;
  }
}

const MAX_BODY = 20000;
async function readBody(req) {
  // Un formulario HTML de otra web no puede mandar JSON sin permiso (CORS)
  if (!/^application\/json\b/i.test(req.headers["content-type"] || "")) return null;
  if (Number(req.headers["content-length"]) > MAX_BODY) return null;
  try {
    if (req.body && typeof req.body === "object") return JSON.stringify(req.body).length > MAX_BODY ? null : req.body;
    if (typeof req.body === "string") return req.body.length > MAX_BODY ? null : JSON.parse(req.body);
  } catch (e) {
    return null;
  }
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > MAX_BODY) return null;
  }
  try {
    return JSON.parse(raw || "{}");
  } catch (e) {
    return null;
  }
}

/* Solo se acepta desde el propio sitio: el navegador siempre manda
   Origin en un POST, y tiene que coincidir con el host que responde.
   Así ninguna otra web puede usar este formulario como relevo. */
function sameOrigin(req) {
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  try {
    return new URL(req.headers.origin).host === host;
  } catch (e) {
    return false;
  }
}

// Texto de una línea: sin saltos ni caracteres de control
const line = (v) => String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
const text = (v) =>
  String(v == null ? "" : v)
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "")
    .trim();

function validate(body) {
  const data = {
    name: line(body.name),
    email: line(body.email),
    subject: line(body.subject),
    message: text(body.message),
  };
  for (const field of Object.keys(LIMITS)) {
    if (!data[field] || data[field].length > LIMITS[field]) return { field };
  }
  if (!EMAIL_RE.test(data.email)) return { field: "email" };
  data.motive = Object.hasOwn(MOTIVES, body.motive) ? body.motive : "otro";
  data.extra = {};
  MOTIVES[data.motive].rows.forEach(([key]) => {
    const v = line(body[key]).slice(0, EXTRA_MAX);
    if (v) data.extra[key] = v;
  });
  return { data };
}

/* ---------------------------------------------------------
   El correo que recibes: formato exclusivo de la marca, con el
   motivo en el asunto, en la etiqueta y en el color.
   --------------------------------------------------------- */
function renderEmail(d, opts) {
  const site = opts.site;
  const when = stamp(opts.date || new Date());
  const lang = opts.lang === "en" ? "Inglés" : "Español";
  const first = d.name.split(/\s+/)[0];
  const motive = MOTIVES[d.motive] || MOTIVES.otro;
  const extra = d.extra || {};
  const extraRows = motive.rows.filter(([key]) => extra[key]);
  const extraValue = (key) =>
    /^https?:\/\//i.test(extra[key])
      ? '<a href="' + esc(extra[key]) + '" style="color:' + motive.accent + ';">' + esc(extra[key]) + "</a>"
      : esc(extra[key]);
  const replyHref = "mailto:" + d.email + "?subject=" + encodeURIComponent("Re: " + d.subject);

  const html = brandEmail({
    tag: motive.tag,
    accent: motive.accent,
    title: motive.title,
    lead: first + " te escribió desde tu portafolio.",
    preview: d.message.replace(/\s+/g, " ").slice(0, 110),
    rows: [
      ["De", "<strong>" + esc(d.name) + "</strong>"],
      ["Correo", '<a href="mailto:' + esc(d.email) + '" style="color:' + motive.accent + ';">' + esc(d.email) + "</a>"],
      ["Asunto", esc(d.subject)],
      ...extraRows.map(([key, label]) => [label, extraValue(key)]),
      ["Recibido", esc(when)],
      ["Idioma", lang],
    ],
    bodyTitle: "Mensaje",
    body: esc(d.message).replace(/\n/g, "<br>"),
    actions: [
      [replyHref, "Responder a " + first, true],
      [site + "/admin.html#bandeja", "Abrir bandeja", false],
    ],
    foot: esc(BRAND) + " · Si respondes a este correo, le llega a " + esc(d.name) + ".",
  });

  const plain = [
    motive.title + " · " + BRAND,
    "",
    "De:       " + d.name,
    "Correo:   " + d.email,
    "Motivo:   " + motive.tag,
    "Asunto:   " + d.subject,
    ...extraRows.map(([key, label]) => (label + ":").padEnd(10) + extra[key]),
    "Recibido: " + when + " (hora de Colombia)",
    "Idioma:   " + lang,
    "",
    d.message,
    "",
    "Si respondes a este correo, le llega a " + d.name + ".",
  ].join("\n");

  return { html, text: plain };
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return reply(res, 405, { ok: false, error: "method" });
  }
  if (!sameOrigin(req)) return reply(res, 403, { ok: false, error: "origin" });

  const body = await readBody(req);
  if (!body || typeof body !== "object" || Array.isArray(body)) return reply(res, 400, { ok: false, error: "body" });

  // Trampas para bots: el campo invisible lleno o un envío más
  // rápido de lo que tarda una persona en escribir. Se responde
  // "ok" para que el bot no sepa que lo pillaron.
  if (body.website || !(Number(body.elapsed) >= 2500)) return reply(res, 200, { ok: true });

  // Las dos cabeceras las pone Vercel; lo que mande el visitante se descarta
  const ip = String(req.headers["x-real-ip"] || req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "local";
  if (tooMany(ip)) return reply(res, 429, { ok: false, error: "rate" });

  const checked = validate(body);
  if (!checked.data) return reply(res, 400, { ok: false, error: "invalid", field: checked.field });

  if (!canSendMail() && !canUseDb()) return reply(res, 503, { ok: false, error: "not_configured" });

  const d = checked.data;
  if (await inboxBusy(d.email)) return reply(res, 429, { ok: false, error: "rate" });
  const mail = renderEmail(d, { site: SITE_URL, lang: body.lang });
  const motive = MOTIVES[d.motive] || MOTIVES.otro;

  // Primero a la Bandeja: si el correo falla, el mensaje no se pierde
  const id = crypto.randomUUID();
  let saved = false;
  if (canUseDb()) {
    try {
      await db("fl_messages", {
        method: "POST",
        body: {
          id,
          motive: d.motive,
          name: d.name,
          email: d.email,
          subject: d.subject,
          message: d.message,
          extra: d.extra,
          lang: body.lang === "en" ? "en" : "es",
        },
      });
      saved = true;
    } catch (e) {
      console.error("Mensaje sin guardar:", e.message);
    }
  }

  // Si el correo no sale, el motivo queda visible en la Bandeja
  let sent = false;
  let mailError = canSendMail() ? "" : "No hay proveedor de correo configurado en Vercel";
  if (canSendMail()) {
    try {
      await sendMail({
        subject: "[" + motive.tag + "] " + d.subject + " — " + d.name,
        html: mail.html,
        text: mail.text,
        replyEmail: d.email,
        replyName: d.name,
      });
      sent = true;
    } catch (e) {
      mailError = e.message;
      console.error("Correo sin enviar:", e.message);
    }
  }
  if (saved && mailError) {
    try {
      await db("fl_messages?id=eq." + id, { method: "PATCH", body: { mail_error: mailError.slice(0, 500) } });
    } catch (e) {
      console.error("Motivo sin guardar:", e.message);
    }
  }

  if (saved || sent) {
    await pushAll({ title: motive.tag + " · " + d.name, body: d.subject, url: "/admin.html#bandeja", tag: "mensaje-" + id });
    return reply(res, 200, { ok: true });
  }
  return reply(res, 502, { ok: false, error: "send_failed" });
};

module.exports.renderEmail = renderEmail;
