/* =========================================================
   CONTENIDO DEL SITIO PRINCIPAL
   Lo que se ve en index.html y en el CV: foto, textos, secciones
   y colores. Esto es solo el punto de partida: desde el panel
   (Web del portafolio → Página principal) se cambia todo y lo
   publicado manda sobre lo que diga este archivo.
   Va antes de script.js en las tres páginas.
   ========================================================= */
const DEFAULT_SITE = {
  // Sin recorte: se muestra entera, con su propia proporción
  photo: { src: "foto.webp", w: 1600, h: 1200 },
  name: "Andrés Madrid",
  role: { es: "Desarrollador de software", en: "Software developer" },
  pitch: {
    es: "Construyo software a la medida para que notarías, fundaciones, centros de conciliación y empresas trabajen con menos papel y más control.",
    en: "I build custom software so notaries, foundations, conciliation centers and companies can work with less paper and more control.",
  },
  place: { es: "Colombia · Independiente", en: "Colombia · Independent" },
  badge: { on: false, es: "Recibo proyectos nuevos", en: "Open to new projects" },
  about: [
    {
      es: "Hola, soy Andrés. Desarrollo software desde Colombia y trabajo de forma independiente.",
      en: "Hi, I'm Andrés. I build software from Colombia and work independently.",
    },
    {
      es: "Me especializo en automatizar procesos y manejar datos donde las reglas importan: expedientes, radicación, conciliación e insolvencia.",
      en: "I specialize in automating processes and handling data where rules matter: case files, filing, conciliation and insolvency.",
    },
    {
      es: "Trabajas directo conmigo, sin intermediarios: hablas con quien construye.",
      en: "You work directly with me, no middlemen: you talk to the person who builds it.",
    },
  ],
  services: [
    {
      title: { es: "Software a la medida", en: "Custom software" },
      text: {
        es: "Sistemas web y de escritorio hechos para tu proceso, no al revés. Con usuarios, permisos y datos bien guardados.",
        en: "Web and desktop systems built around your process, not the other way around. With users, permissions and well-kept data.",
      },
    },
    {
      title: { es: "Gestión documental", en: "Document management" },
      text: {
        es: "Expedientes, radicación y archivo digital con trazabilidad. Así nació Legajoria.",
        en: "Case files, filing and digital archives with full traceability. That is how Legajoria was born.",
      },
    },
    {
      title: { es: "Webs y portales", en: "Websites and portals" },
      text: {
        es: "Sitios rápidos y seguros, con un panel para que actualices tu contenido sin depender de nadie.",
        en: "Fast, secure sites with a panel so you can update your content without depending on anyone.",
      },
    },
    {
      title: { es: "Apps y automatización", en: "Apps and automation" },
      text: {
        es: "Apps instalables en el celular, avisos y tareas automáticas que le ahorran horas a tu equipo.",
        en: "Installable phone apps, alerts and automated tasks that save your team hours.",
      },
    },
  ],
  // Mi producto. Los textos salen de legajoria.com
  legajoria: {
    title: { es: "Cada proceso, en orden y a tiempo", en: "Every case, in order and on time" },
    text: {
      es: "Legajoria es mi portal documental para notarías, centros de conciliación y fundaciones. Carpetas, plazos en días hábiles y audiencias en un solo lugar, como servicio mensual.",
      en: "Legajoria is my document portal for notaries, conciliation centers and foundations. Case folders, business-day deadlines and hearings in one place, as a monthly service.",
    },
    // Las tres funciones, en el mismo orden que sus capturas (site.js: LEGAJORIA_SHOTS)
    features: [
      {
        title: { es: "Una carpeta por proceso", en: "One folder per case" },
        text: {
          es: "Anexos numerados, visor para los formatos comunes y acceso según el rol de cada persona.",
          en: "Numbered attachments, a viewer for common formats and access based on each person's role.",
        },
      },
      {
        title: { es: "Ningún vencimiento por sorpresa", en: "No surprise deadlines" },
        text: {
          es: "Un semáforo cuenta los días hábiles colombianos y avisa antes de cada vencimiento.",
          en: "A traffic light counts Colombian business days and warns before every deadline.",
        },
      },
      {
        title: { es: "Audiencias citadas, partes avisadas", en: "Hearings booked, parties notified" },
        text: {
          es: "Calendario de audiencias, avisos en el portal y recordatorio el día antes y el mismo día.",
          en: "A hearing calendar, alerts in the portal and reminders the day before and on the day.",
        },
      },
    ],
    points: [
      { es: "Chat por trámite con clientes y acreedores", en: "Chat per case with clients and creditors" },
      { es: "Expediente completo en PDF o ZIP", en: "The full case file as PDF or ZIP" },
      { es: "Constancias verificables con fecha, IP y código QR", en: "Verifiable records with date, IP and QR code" },
      { es: "Avisos en el celular", en: "Alerts on your phone" },
      { es: "Cinco roles con permisos en el servidor", en: "Five roles with permissions enforced on the server" },
      { es: "Respaldo cifrado cada noche", en: "Encrypted backup every night" },
    ],
  },
  steps: [
    {
      title: { es: "Conversación", en: "Conversation" },
      text: {
        es: "Me cuentas qué necesitas y cómo trabajas hoy. Te digo con franqueza qué se puede hacer.",
        en: "You tell me what you need and how you work today. I tell you honestly what can be done.",
      },
    },
    {
      title: { es: "Cotización", en: "Quote" },
      text: {
        es: "Una propuesta clara: qué se entrega, en cuánto tiempo y cuánto vale. Sin letra pequeña.",
        en: "A clear proposal: what gets delivered, how long it takes and what it costs. No fine print.",
      },
    },
    {
      title: { es: "Avances", en: "Progress" },
      text: {
        es: "Ves el sistema funcionando por partes y lo pruebas antes del final, no solo al terminar.",
        en: "You see the system working in parts and test it before the end, not only when it is finished.",
      },
    },
    {
      title: { es: "Entrega", en: "Delivery" },
      text: {
        es: "Publicado y listo para usar, con tus usuarios creados y una explicación para tu equipo.",
        en: "Published and ready to use, with your users created and a walkthrough for your team.",
      },
    },
    {
      title: { es: "Soporte", en: "Support" },
      text: {
        es: "Mantenimiento, arreglos y mejoras cuando los necesites. Hablas directo con quien lo construyó.",
        en: "Maintenance, fixes and improvements whenever you need them. You talk directly to the person who built it.",
      },
    },
  ],
  faq: [
    {
      title: { es: "¿Cómo empezamos?", en: "How do we start?" },
      text: {
        es: "Escríbeme por el formulario y cuéntame qué necesitas. Te respondo al correo que dejes.",
        en: "Write to me through the form and tell me what you need. I'll reply to the email you leave.",
      },
    },
    {
      title: { es: "¿Cuánto cuesta?", en: "How much does it cost?" },
      text: {
        es: "Depende de lo que necesites. Antes de empezar recibes una cotización con lo que se entrega, el tiempo y el valor.",
        en: "It depends on what you need. Before we start you get a quote with what is delivered, the timeline and the price.",
      },
    },
    {
      title: { es: "¿Puedo ver el avance?", en: "Can I see the progress?" },
      text: {
        es: "Sí. Lo ves funcionando por partes y lo pruebas antes de la entrega final.",
        en: "Yes. You see it working in parts and test it before the final delivery.",
      },
    },
    {
      title: { es: "¿Y si algo falla después?", en: "What if something fails later?" },
      text: {
        es: "Hay mantenimiento, arreglos y mejoras. Hablas directo conmigo, que fui quien lo construyó.",
        en: "There is maintenance, fixes and improvements. You talk directly to me, the person who built it.",
      },
    },
  ],
  // Orden y visibilidad. Contacto no se puede esconder: ahí llevan los botones
  sections: ["legajoria", "servicios", "proyectos", "como-trabajo", "sobre-mi", "preguntas", "contacto"].map((id) => ({ id: id, on: true })),
  look: { theme: "foto", accent: "", motion: true },
  // Perfil formal del CV (/cv)
  cv: {
    es: "Desarrollador de software con sólida formación en ingeniería y experiencia comprobada en el diseño, desarrollo e implementación de sistemas web y de escritorio robustos, seguros y eficientes. Especializado en la automatización de flujos operativos y la gestión de datos bajo marcos normativos y legales estrictos. Destacado por su autonomía técnica, enfoque en la seguridad de la información y capacidad para transformar procesos complejos en soluciones tecnológicas escalables. Basado en Colombia.",
    en: "Software developer with a solid engineering background and proven experience designing, building and deploying robust, secure and efficient web and desktop systems. Specialized in automating operational workflows and managing data under strict regulatory and legal frameworks. Known for technical autonomy, a focus on information security and the ability to turn complex processes into scalable technology solutions. Based in Colombia.",
  },
};

/* Nombre, descripción y captura de cada repo de GitHub. En el panel
   (pestaña Proyectos) se cambian; lo escrito allá manda sobre esto.
   La captura solo sale si el proyecto no tiene video ni otra imagen. */
const PROJECT_TEXTS = {
  Servimantosmv: {
    title: "Servimantos",
    es: "Sitio y portal de una empresa de impermeabilización y acabados. Los técnicos arman desde el celular el informe de cada obra, con fotos, y sale en PDF numerado. El portal guarda el historial, administra las obras de la web y ayuda con la contabilidad: lee facturas, sugiere cuentas y exporta a Excel.",
    en: "Website and portal for a waterproofing and finishes company. Technicians build each job report from their phone, with photos, and it comes out as a numbered PDF. The portal keeps the history, manages the projects shown on the site and helps with accounting: it reads invoices, suggests accounts and exports to Excel.",
  },
  DistriElectronicDelCaribe: {
    title: "DistriElectronic del Caribe",
    es: "Portal donde los técnicos llenan los cinco formatos de servicio de la empresa (actividades, UPS, plantas, aires y CCTV) con fotos y firma en pantalla. El PDF sale sobre la plantilla original. Tiene historial con buscador, copia en ZIP, avisos al celular, edición entre dos personas y llamadas de voz.",
    en: "Portal where technicians fill in the company's five service forms (activities, UPS, power plants, air conditioning and CCTV) with photos and on-screen signatures. The PDF comes out on the original template. It has searchable history, ZIP backup, phone alerts, two-person editing and voice calls.",
  },
  FileReduzee: {
    title: "FileReduzee",
    es: "Comprime y convierte imágenes, PDF, documentos, audio y video sin subirlos a ningún servidor: todo pasa dentro del navegador, con WebAssembly. Nunca devuelve un archivo más pesado que el original.",
    en: "Compresses and converts images, PDFs, documents, audio and video without uploading them to any server: everything happens inside the browser, with WebAssembly. It never returns a file larger than the original.",
  },
  AmGn: {
    title: "Jardín interactivo",
    es: "Un jardín digital hecho como regalo: cada nota es una flor que se abre en vivo en el celular de la otra persona. Tiene galería de dibujos, música, cielo de día y de noche, corazones y comentarios. Se instala como app y envía avisos.",
    en: "A digital garden made as a gift: every note is a flower that blooms live on the other person's phone. It has a drawing gallery, music, a day and night sky, hearts and comments. It installs as an app and sends alerts.",
  },
  UCBAM: {
    title: "UCBAM",
    es: "Editor de collages en el navegador. Recorta fotos a mano alzada o punto por punto, y trabaja con capas, pincel y texto. Trae medidas listas para Instagram, YouTube, 4K y A4, y exporta en PNG o JPG hasta 4K. Las fotos no salen del equipo.",
    en: "A collage editor in the browser. Cut out photos freehand or point by point, and work with layers, brush and text. It has ready-made sizes for Instagram, YouTube, 4K and A4, and exports PNG or JPG up to 4K. Photos never leave your device.",
    cover: { src: "proyectos/ucbam.webp", w: 1280, h: 720 },
  },
  smessence: {
    title: "Smessence",
    es: "Tienda de perfumería con 148 fragancias y 9 combos. Cada una tiene su página con perfil olfativo y frasco dibujado en vectores. Trae buscador, carrito y un portal para administrar el catálogo; un generador en Node arma las 157 páginas.",
    en: "Perfume store with 148 fragrances and 9 bundles. Each one has its own page with a scent profile and a vector-drawn bottle. It has search, a cart and a portal to manage the catalog; a Node generator builds the 157 pages.",
    cover: { src: "proyectos/smessence.webp", w: 1280, h: 720 },
  },
  Portafolio: {
    title: "Madrixdev",
    es: "Este sitio y su panel privado. Afuera, un tablero que se recorre con comandos. Adentro, la gestión de mi trabajo: proyectos, cotizaciones en PDF, mensajes, suscripciones y un monitor que avisa si una web se cae.",
    en: "This site and its private panel. Outside, a board you can navigate with commands. Inside, the management of my work: projects, PDF quotes, messages, subscriptions and a monitor that warns me if a site goes down.",
    cover: { src: "proyectos/madrixdev.webp", w: 1280, h: 720 },
  },
};

/* Paletas. Los colores viven en site.css ([data-theme]); aquí van el
   nombre y las muestras que enseña el panel. */
const SITE_THEMES = [
  { id: "foto", name: "De tu foto", note: "Blanco cálido, verde hoja y coral", dots: ["#f6f0e8", "#93cf9b", "#ff7f6e", "#c8352f"] },
  { id: "original", name: "Terminal", note: "Los colores de antes", dots: ["#f2f2f2", "#6fdc6f", "#ff5a5a", "#c62828"] },
  { id: "azul", name: "Azul sobrio", note: "Más institucional", dots: ["#eef2f7", "#8fd0c4", "#7db4ff", "#2b62c4"] },
];

const SITE_MAX_LIST = 12;

/* Una foto solo puede ser un archivo del propio sitio o una dirección https */
function cleanImage(v) {
  const src = String((v && v.src) || "").trim();
  if (!/^https:\/\/[a-z0-9]+\.supabase\.co\/storage\/[^\s"'<>]+$/i.test(src) && !/^[\w-][\w./-]*\.(webp|jpe?g|png)$/i.test(src)) return null;
  const n = (x) => Math.min(8000, Math.max(0, Math.round(Number(x) || 0)));
  return { src: src, w: n(v.w), h: n(v.h) };
}

/* Rellena lo que falte y recorta lo que sobre, para que nada de lo
   que se publique pueda romper la página */
function normalizeSite(raw) {
  const base = JSON.parse(JSON.stringify(DEFAULT_SITE));
  if (!raw || typeof raw !== "object") return base;
  const has = (o, k) => o && typeof o === "object" && k in o;
  const text = (v, max) => String(v == null ? "" : v).trim().slice(0, max);
  const pair = (v, max) => {
    const es = text(typeof v === "string" ? v : v && v.es, max);
    return { es: es, en: text(v && v.en, max) };
  };
  const list = (k, fn, ok) => (Array.isArray(raw[k]) ? raw[k].slice(0, SITE_MAX_LIST).map(fn).filter(ok) : base[k]);
  const block = (v) => ({ title: pair(v && v.title, 160), text: pair(v && v.text, 900) });

  const lg = raw.legajoria || {};
  const look = raw.look || {};
  const known = base.sections.map((s) => s.id);
  // Orden publicado y, al final, las secciones nuevas que traiga el código
  const seen = new Set();
  const sections = (Array.isArray(raw.sections) ? raw.sections : [])
    .filter((s) => s && known.includes(s.id) && !seen.has(s.id) && seen.add(s.id))
    .map((s) => ({ id: s.id, on: s.id === "contacto" || s.on !== false }));
  base.sections.forEach((s) => {
    if (!seen.has(s.id)) sections.push(s);
  });

  return {
    photo: has(raw, "photo") ? cleanImage(raw.photo) || base.photo : base.photo,
    name: text(raw.name, 80) || base.name,
    role: has(raw, "role") && pair(raw.role, 120).es ? pair(raw.role, 120) : base.role,
    pitch: has(raw, "pitch") ? pair(raw.pitch, 500) : base.pitch,
    place: has(raw, "place") ? pair(raw.place, 120) : base.place,
    badge: has(raw, "badge") ? Object.assign({ on: raw.badge && raw.badge.on === true }, pair(raw.badge, 60)) : base.badge,
    about: list("about", (v) => pair(v, 900), (v) => v.es),
    services: list("services", block, (v) => v.title.es),
    legajoria: has(raw, "legajoria")
      ? {
          title: pair(lg.title, 160),
          text: pair(lg.text, 900),
          features: Array.isArray(lg.features) ? lg.features.slice(0, 3).map(block).filter((v) => v.title.es) : base.legajoria.features,
          points: (Array.isArray(lg.points) ? lg.points : []).slice(0, SITE_MAX_LIST).map((v) => pair(v, 160)).filter((v) => v.es),
        }
      : base.legajoria,
    steps: list("steps", block, (v) => v.title.es),
    faq: list("faq", block, (v) => v.title.es),
    sections: sections,
    look: {
      theme: SITE_THEMES.some((x) => x.id === look.theme) ? look.theme : base.look.theme,
      accent: /^#[0-9a-f]{6}$/i.test(look.accent || "") ? look.accent.toLowerCase() : "",
      motion: look.motion !== false,
    },
    cv: has(raw, "cv") && pair(raw.cv, 2000).es ? pair(raw.cv, 2000) : base.cv,
  };
}

/* Esconde lo que va a entrar animado desde antes del primer pintado.
   Si site.js no llegara a cargar, a los 4 s se muestra todo igual. */
if (document.documentElement.dataset.page === "site") {
  document.documentElement.classList.add("js");
  setTimeout(() => {
    if (!window.siteReady) document.documentElement.classList.remove("js");
  }, 4000);
}
