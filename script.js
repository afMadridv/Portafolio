/* =========================================================
   PIEZAS COMPARTIDAS
   Lo que usan a la vez el sitio (index.html y cv.html, con site.js)
   y el panel (admin.html, con admin.js): la configuración publicada,
   los idiomas, los repos de GitHub, los videos, el CV y el envío del
   formulario. Los textos y la foto de fábrica están en content.js.

   De dónde sale la configuración, de más a menos prioritario:
     1. Supabase   -> lo publicado desde el panel (supabase/schema.sql)
     2. la copia de la última visita, si Supabase no responde
     3. DEFAULT_CONFIG -> lo que trae el código
   ========================================================= */

/* <html data-page>: "admin" es el panel; "site", el sitio y el CV */
const IS_ADMIN_PAGE = document.documentElement.dataset.page === "admin";

const EMAIL = "mvandres08@gmail.com";
const GITHUB_USER = "afMadridv";

/* Supabase. La clave "publishable" está hecha para ir en la web:
   solo deja hacer lo que permiten las reglas RLS de
   supabase/schema.sql (leer todos, publicar solo tú).
   La clave secreta (sb_secret_… / service_role) NUNCA va aquí. */
const SUPABASE_URL = "https://mfhyxbekkiugplawbddt.supabase.co";
const SUPABASE_KEY = "sb_publishable_jRkmQGoUTw182zPQu7lBhw_soW0SQJv";
// Si cambias la versión, cambia también el SRI y la ruta en el CSP de vercel.json
const SUPABASE_JS = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.117.2/dist/umd/supabase.js";
const SUPABASE_JS_SRI = "sha384-Rj26LVGvoeRVR6+mwQmFfcR3QOBEwT+ZmuCWpuiqeTzJpCs0ER4ITAWGb4Hiy3Ok";
const CFG_TABLE = "site_config";
const CFG_ROW = "desktop"; // nombre de la fila en la base; viene de cuando esto era un escritorio

const CFG_CACHE_KEY = "desktop-cache"; // última configuración publicada, por si no hay red
const GH_CACHE_KEY = "gh-repos";
const GH_CACHE_TTL = 60 * 60 * 1000; // 1 hora
const LANG_KEY = "lang";
const DEFAULT_LANG = "es";

let lang = DEFAULT_LANG;
let config = null;
let allRepos = [];
let reposError = false;

/* =========================================================
   ICONOS DE PÍXELES
   Los usa el panel (barra de abajo y carpetas de Sitios). Cada icono
   se escribe como texto: una letra por píxel, según esta paleta. El
   punto es transparente y las filas pueden quedarse cortas.
   ========================================================= */
const PAL = {
  ".": null,
  k: "#000000", // contorno
  D: "#2e2e2e", // sombra dura
  d: "#585858", // gris oscuro
  K: "#6e6e6e", // gris hundido
  g: "#808080", // gris medio
  G: "#a8a8a8", // gris claro
  c: "#c6c6c6", // gris del chrome
  C: "#e4e4e4", // casi blanco
  w: "#ffffff", // blanco
  b: "#000080", // azul barra de título
  B: "#0a3fd0", // azul
  s: "#2f6fb0", // azul medio
  S: "#6aa8e0", // azul claro
  n: "#b8dcff", // azul pálido
  o: "#a06f00", // ocre (sombra de carpeta)
  y: "#e8b23c", // amarillo carpeta
  Y: "#ffd977", // amarillo claro
  W: "#fff0c0", // amarillo muy claro
  q: "#8a0f0f", // rojo oscuro
  r: "#cc1f1f", // rojo
  R: "#ff6b6b", // rojo claro
  e: "#127c12", // verde
  E: "#5cc45c", // verde claro
  p: "#d6d6e8", // plata azulada
  t: "#128080", // verde azulado
  m: "#f0c9a0", // piel
  M: "#c98f63", // piel en sombra
  N: "#001a5c", // azul noche
  O: "#e07b1a", // naranja
  h: "#6b3e12", // marrón
  x: "#0b4f0b", // verde oscuro
  v: "#5b2a9a", // morado
  V: "#b38bea", // lila
  Q: "#4a0606", // rojo muy oscuro
  l: "#f4f4f4", // blanco hueso
};

const PIXELS = {
  folder: [
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "...kkkkkkkkkkkkkk...............................",
    "..kooooooooooooook..............................",
    "..koYYYYYYYYYYYYYYk.............................",
    "..koooooooooooooooYk............................",
    "..kooooooooooooooooYkkkkkkkkkkkkkkkkkkkkkkkk....",
    "..koooooooooooooooooYoooooooooooooooooooooook...",
    "..kooooooooooooooooooooooooooooooooooooooooook..",
    "..kWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWkD.",
    "..kYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYkD.",
    "..kYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYkD.",
    "..kYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYkD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoookD.",
    "..kYoooooooooooooooooooooooooooooooooooooooookD.",
    "..kYoooooooooooooooooooooooooooooooooooooooookD.",
    "..kYoooooooooooooooooooooooooooooooooooooooookD.",
    "...kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkDD.",
    "....DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD..",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
  ],
  mail: [
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "....kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk....",
    "...kGCwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwCGk...",
    "...kwGCCwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwCCGwkD..",
    "...kwwwGCwwwwwwwwwwwwwwwwwwwwwwwwwrwrwrCrwwwkD..",
    "...kwwwwGCCwwwwwwwwwwwwwwwwwwwwwwwrrrrrrrwwwkD..",
    "...kwwwwwwGCwwwwwwwwwwwwwwwwwwwwwwrRRRRRrwwwkD..",
    "...kwwwwwwwGCCwwwwwwwwwwwwwwwwwwwwrRwwwRrwwwkD..",
    "...kwwwwwwwwwGCwwwwwwwwwwwwwwwwwwCrRwwwRrwwwkD..",
    "...kwwwwwwwwwwGCCwwwwwwwwwwwwwwCCGrRwwwRrwwwkD..",
    "...kwwwwwwwwwwwGGCwwwwwwwwwwwwCGGwrRRRRRrwwwkD..",
    "...kwwwwwwwwwwwwwGCCwwwwwwwwCCGwwwrRRRRRrwwwkD..",
    "...kwwwwwwwwwwwwwwGGCwwwwwwCGGwwwwrrrrrrrwwwkD..",
    "...kwwwwwwwwwwwwwwwwGCCwwCCGwwwwwwrwrwrwrwwwkD..",
    "...kwwwwwwwwwwwwwwwwwGGCCGGwwwwwwwwwwwwwwwwwkD..",
    "...kwwwwwwwwwwwwwwwwwwwGGwwwwwwwwwwwwwwwwwwwkD..",
    "...kwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwkD..",
    "...kwwwwwwwwwwwwwwwwCwwwwwwCwwwwwwwwwwwwwwwwkD..",
    "...kwwwwwwwwwwwwwwwCwwwwwwwwCwwwwwwwwwwwwwwwkD..",
    "...kwwwwwwwwwwwwwCCwwwwwwwwwwCCwwwwwwwwwwwwwkD..",
    "...kwwwwwwwwwwwwCwwwwwwwwwwwwwwCwwwwwwwwwwwwkD..",
    "...kwwwwwwwwwwwCwwwwwwwwwwwwwwwwCwwwwwwwwwwwkD..",
    "...kwwwwwwwwwwCwwwwwwwwwwwwwwwwwwCwwwwwwwwwwkD..",
    "...kwwwwwwwwCCwwwwwwwwwwwwwwwwwwwwCCwwwwwwwwkD..",
    "...kwwwwggggggggggggwwwwwwwwwwwwwwwwCwwwwwwwkD..",
    "...kCwwwwwCwwwwwwwwwwwwwwwwwwwwwwwwwwCwwwwwwkD..",
    "...kCCwwgggggggggwwwwwwwwwwwwwwwwwwwwwCwwwwwkD..",
    "...kCCCwCwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwCwwwwkD..",
    "...kCCCCwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwCCwwkD..",
    "...kCCCCCwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwCwkD..",
    "...kCCCCCCwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwCkD..",
    "....kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkDD..",
    ".....DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD...",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
    "................................................",
  ],
  globe: [
    "................................................",
    "................................................",
    "................................................",
    "..................kkkkkkkkkkkk..................",
    "...............kkkssssssssBBBBkkk...............",
    "..............kssSSSSsssSssSBBBBbk..............",
    "............kkSSSSSSSSSsSsssSBBBBBkk............",
    "...........ksSSSSSSSSSSSSssssSBBBSBbk...........",
    "..........kSSSSSSESESSSSSssssSeeeeSbbk..........",
    ".........kSSSSEEESEEESSSSsseeeSeeeeSSbk.........",
    "........kSSSEEEEESEEEEESSsseeeSeeeeeSbNk........",
    ".......ksSSEEEEnnnEEEEEESsEeeeSSeeeeeSNNk.......",
    ".......kSSSEEEEnnnEEEEESSsEeeeeSeeeeeSSNkD......",
    "......ksSSEEEEnESEEEEEESSsEeeeeSeeeeeeSNNk......",
    ".....ksSSSEEEEEESEEEEESSSEEEEEESEEEEESSSNNk.....",
    ".....ksSSSEEEEESEEEESSSsSEeeeeeBSeeebbbSNNkD....",
    ".....ksSSEEEEEESEESSSSssSEeeeeBBSBBBbbbSNNkD....",
    "....kssSSEEEEEESEESSSSssSeeeeeBBSBBBbbbSSNNk....",
    "....kssSSEEEEEESESSSSsssSseeeBBBSBBBbbNNSNNkD...",
    "....kssSSSEEEEESESSSssssSseeeeBBSBBbbbNNSNNkD...",
    "....kssSSSEEEEESESssssssSseeeeeBSBBbbbNNSNNkD...",
    "....kssSsSEEEEESEsssssssSBBeeeeeSBbexNNNSNNkD...",
    "....kssSsssEEEESEEssssssSBBeeeeeSeexxxNNSNNkD...",
    "....kBSSSSSEEEESEEESSSSSSSSEEEEESEEEEESSSSNkD...",
    "....kBsSsssEEEESeeeesBBBSBBeeeeeSexxxxxNSNNkD...",
    "....kBBSsssseeeSeeeeeBBBSBBeeeeeSxxxxxxxSNNkD...",
    "....kBBSsssseeeSeeeeeBBBSBBeeeeeSxxxxxxxSNNkD...",
    "....kBBSBBBseeeSeeeeBBBBSBBBeeeeSxxxxxxNSNNkD...",
    "....kBBSSBBBBeeSeeeeBBBBSBBBeeexSxxxxxNSSNNkD...",
    ".....kBBSBBBBeeSeeeeBBBBSBBbeexxSxxxxxNSNNkDD...",
    ".....kBBSBBBBeeSeeeeBBBBSBbbexxxSxxxxNNSNNkD....",
    ".....kbBSSBBBBeeSeeBBBBBSbbbbxxSxxxxNNSSNNkD....",
    "......kbSSSSSSEESESSSSSSSSSSSEESEEESSSSSNkDD....",
    ".......kbSSBBBBeSBBBbbbbSbbNNNxSxxNNNSSNkDD.....",
    ".......kNbSbbBBBSSbbbbbbSNNNNNSSxNNNNSNNkD......",
    "........kNbSbbbbbSbbbbbNSNNNNNSxNNNNSNNkDD......",
    ".........kNSSbbbbSbbNNNNSNNNNNSNNNNSSNkDD.......",
    "..........kNNSNNNNSNNNNNSNNNNSNNNNSNNkDD........",
    "...........kNNSNNNSNNNNNSNNNNSNNNSNNkDD.........",
    "............kkNNNNNSNNNNSNNNSNNNNNkkDD..........",
    ".............DkNNNNNSNNNSNNSNNNNNkDDD...........",
    "...............kkkNNNNNNSNNNNNkkkDD.............",
    "................DDkkkkkkgkkkkkDDDD..............",
    ".................kkkkkkkgkkkkkkk................",
    "...............kkGGGGGGGGGGGGGGGkk..............",
    "..............kgggggggggggggggggggk.............",
    "..............kgggggggggggggggggggkD............",
    "...............kkkkkkkkkkkkkkkkkkkDD............",
  ],
  pdf: [
    "................................................",
    "................................................",
    ".........kkkkkkkkkkkkkkkkkkkkk..................",
    "........kwwwwwwwwwwwwwwwwwwwwgk.................",
    "........kwwwwwwwwwwwwwwwwwwwwgkD................",
    "........kwwwwwwwwwwwwwwwwwwwwgGk................",
    "........kwwwwwwwwwwwwwwwwwwwwgGGk...............",
    "........kwwwwGGGGGGGGGGwwwwwwgGGGk..............",
    "........kwwwwwwwwwwwwwwwwwwwwgGGGGk.............",
    "....kkkkkwwwwwwwwwwwwwwwwwwwwgGGGGGk............",
    "...kRRRRRRRRRRRRRRRRRRRRRRRRRgGGGGGGkk..........",
    "...krrrrrrrrrrrrrrrrrrrrrrrrrgggggggggk.........",
    "...krrrrrrrrrrrrrrrrrrrrrrrrrwwwwwwwwwkD........",
    "...krrwwwrwwrrwwwrrrrrrrrrrrrwwwwwCCCCkD........",
    "...krrwrwrwrwrwrrrrrrrrrrrrrrwwwwwCCCCkD........",
    "...krrwwwrwrwrwwrrrrrrrrrrrrrwwwwwCCCCkD........",
    "...krrwrrrwrwrwrrrrrrrrrrrrrrwwwwwCCCCkD........",
    "...krrwrrrwwrrwrrrrrrrrrrrrrrwwwwwCCCCkD........",
    "...krrrrrrrrrrrrrrrrrrrrrrrrrwwwwwCCCCkD........",
    "...krrrrrrrrrrrrrrrrrrrrrrrrrwwwwwCCCCkD........",
    "...kqqqqqqqqqqqqqqqqqqqqqqqqqwwwwwCCCCkD........",
    "....kkkkkwwwwwwwwwwwwwwwwwwwwwwwwwCCCCkD........",
    ".....DDDkwwwwwwwwwwwwwwwwwwwwwwwwwCCCCkD........",
    "........kwwwwwwwwwwwwwwwwwwwwwwwwwCCCCkD........",
    "........kwwwwgggggggggggggggggggggggCCkD........",
    "........kwwwwwwwwwwwwwwwwwwwwwwwwwCCCCkD........",
    "........kwwwwwwwwwwwwwwwwwwwwwwwwwCCCCkD........",
    "........kwwwwgggggggggggggggggggggggggkD........",
    "........kwwwwwwwwwwwwwwwwwwwwwwwwwCCCCkD........",
    "........kwwwwwwwwwwwwwwwwwwwwwwwwwCCCCkD........",
    "........kwwwwwwwwwwwwwwwwwwwwwwwwwCCCCkD........",
    "........kwwwwgggggggggggggggggggggCCCCkD........",
    "........kwwwwwwwwwwwwwwwwwwwwwwwwwCCCCkD........",
    "........kwwwwwwwwwwwwwwwwwwwwwwwwwCCCCkD........",
    "........kwwwwgggggggggggggggggggggggggkD........",
    "........kwwwwwwwwwwwwwwwwwwwwwwwwwCCCCkD........",
    "........kwwwwwwwwwwwwwwwwwwwwwwwwwCCCCkD........",
    "........kwwwwggggggggggggggggggggggggCkD........",
    "........kwwwwwwwwwwwwwwwwwwwwwwwwwCCCCkD........",
    "........kwwwwwwwwwwwwwwwwwwwwwwwwwCCCCkD........",
    "........kwwwwgggggggggggggggggwwwwCCCCkD........",
    "........kwwwwwwwwwwwwwwwwwwwwwwwwwCCCCkD........",
    "........kwwwwwwwwwwwwwwwwwwwwwwwwwCCCCkD........",
    "........kwwwwwwwwwwwwwwwwwwwwwwwwwCCCCkD........",
    ".........kkkkkkkkkkkkkkkkkkkkkkkkkkkkkDD........",
    "..........DDDDDDDDDDDDDDDDDDDDDDDDDDDDD.........",
    "................................................",
    "................................................",
  ],
};

function pixelSvg(rows) {
  const size = Math.max(rows.length, ...rows.map((r) => r.length));
  let out =
    '<svg viewBox="0 0 ' + size + " " + size +
    '" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">';
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (!PAL[ch]) {
        x++;
        continue;
      }
      let len = 1;
      while (x + len < row.length && row[x + len] === ch) len++;
      out +=
        '<rect x="' + x + '" y="' + y + '" width="' + len +
        '" height="1" fill="' + PAL[ch] + '"/>';
      x += len;
    }
  });
  return out + "</svg>";
}

/* =========================================================
   CONTENIDO DE FÁBRICA
   Punto de partida: desde el panel se cambia y manda lo publicado.
   ========================================================= */
const SKILLS = [
  { es: "Frontend", en: "Frontend", items: ["JavaScript", "HTML/CSS"] },
  { es: "Backend", en: "Backend", items: ["Java", "Python"] },
  { es: "Bases de datos", en: "Databases", items: ["MySQL", "PostgreSQL"] },
  {
    es: "Herramientas",
    en: "Tools",
    items: ["Git y GitHub", "Claude", "VS Code", "Figma", "Vercel"],
  },
];

/* Qué hago con cada tecnología. Sale debajo de su nombre en la
   sección Sobre mí y en el CV. La clave es el nombre tal cual
   aparece en SKILLS (o en el portal): si no está aquí, sale solo
   el nombre. */
const SKILL_NOTES = {
  JavaScript: {
    es: "Interfaces dinámicas, manipulación eficiente del DOM y lógica de cliente optimizada sin frameworks pesados.",
    en: "Dynamic interfaces, efficient DOM manipulation and optimized client logic without heavy frameworks.",
  },
  "HTML/CSS": {
    es: "Estructura semántica e interfaces adaptables (responsive), limpias y pensadas para una buena experiencia de usuario.",
    en: "Semantic structure and clean, responsive interfaces built for a good user experience.",
  },
  Java: {
    es: "Aplicaciones nativas y de escritorio robustas, con orientación a objetos y lógica de negocio bien estructurada.",
    en: "Robust native and desktop applications, object-oriented with well-structured business logic.",
  },
  Python: {
    es: "Automatización de procesos, scripts de soporte y procesamiento eficiente de datos.",
    en: "Process automation, support scripts and efficient data processing.",
  },
  PostgreSQL: {
    es: "Modelado relacional avanzado, funciones de servidor (RPC), triggers y seguridad por filas (RLS).",
    en: "Advanced relational modeling, server functions (RPC), triggers and row-level security (RLS).",
  },
  MySQL: {
    es: "Bases de datos locales y corporativas, optimización de consultas complejas, respaldo y recuperación.",
    en: "Local and corporate databases, complex query tuning, backup and recovery.",
  },
  "Git y GitHub": {
    es: "Control de versiones profesional, flujos colaborativos y repositorios e historiales bien organizados.",
    en: "Professional version control, collaborative workflows and well-organized repositories and history.",
  },
  Claude: {
    es: "Asistencia de IA usada con criterio para acelerar la construcción, la depuración y la arquitectura.",
    en: "AI assistance used deliberately to speed up building, debugging and architecture work.",
  },
  "VS Code": {
    es: "Entornos de desarrollo configurados a la medida.",
    en: "Development environments tailored to each project.",
  },
  Figma: {
    es: "Maquetación y diseño de interfaces antes de programarlas.",
    en: "Interface layout and design before coding them.",
  },
  Vercel: {
    es: "Despliegue continuo de aplicaciones en la nube.",
    en: "Continuous deployment of applications to the cloud.",
  },
};

const skillNote = (name) => (SKILL_NOTES[name] ? L(SKILL_NOTES[name]) : "");

const EDUCATION = [
  {
    title: { es: "Ingeniería de Sistemas", en: "Systems Engineering" },
    place: { es: "Universidad de la Costa", en: "Universidad de la Costa" },
    when: { es: "2025 - Presente", en: "2025 - Present" },
    state: { es: "En curso", en: "In progress" },
  },
  {
    title: {
      es: "Técnico en Desarrollo de Software y Aplicaciones Móviles",
      en: "Technician in Software and Mobile App Development",
    },
    place: {
      es: "Corporación Bolivariana del Norte",
      en: "Corporación Bolivariana del Norte",
    },
    when: { es: "2022 - 2024", en: "2022 - 2024" },
    state: { es: "Finalizado", en: "Completed" },
  },
];

/* =========================================================
   LEGAL
   Cuadro "Tratamiento de datos": política de datos, términos,
   cómo ejercer los derechos de habeas data y normas que aplican
   (Colombia, Ley 1581 de 2012). Si cambias algo, actualiza la
   fecha de LEGAL_DATE.
   ========================================================= */
const LEGAL_DATE = { es: "22 de diciembre de 2026", en: "December 22, 2026" };
/* Los textos se escriben en líneas cortas para leerlos aquí, pero
   en la página cada párrafo debe fluir: una línea que sigue la
   frase anterior (minúscula, paréntesis, número o sangría) se une
   a ella. Títulos, listas y líneas tras ".", ":" o ";" no se unen. */
const legalText = (...rows) =>
  rows
    .reduce((out, row) => {
      const prev = out[out.length - 1];
      const follows =
        prev &&
        row &&
        /[a-záéíóúñ]/.test(prev) &&
        (/^\s{2,}\S/.test(row) ||
          (!/[.:;]$/.test(prev) && /^([a-záéíóúñ(]|\d+(?![\d.]))/.test(row)));
      if (follows) out[out.length - 1] = prev + " " + row.trim();
      else out.push(row);
      return out;
    }, [])
    .join("\n");
const LEGAL_ITEMS = [
  {
    id: "legal-data",
    name: { es: "Tratamiento de datos", en: "Data processing" },
    text: {
      es: legalText(
        "POLÍTICA DE TRATAMIENTO DE DATOS",
        "Última actualización: " + LEGAL_DATE.es,
        "",
        "1. RESPONSABLE",
        "Andrés Felipe Madrid Villar, persona natural, Colombia.",
        "Correo: " + EMAIL,
        "Sitio: andresmadrid.vercel.app",
        "",
        "2. QUÉ DATOS SE RECOGEN",
        "- Formulario de Contacto: el nombre, correo, asunto y mensaje que escribas.",
        "- Analítica: Vercel Web Analytics cuenta visitas de forma agregada y",
        "  anónima, sin cookies.",
        "No se piden datos sensibles ni se recogen a sabiendas datos de menores.",
        "",
        "3. PARA QUÉ SE USAN",
        "Solo para leer y responder tu mensaje. No se venden, no se ceden y no se",
        "usan para publicidad ni listas de correo.",
        "",
        "4. DÓNDE QUEDAN",
        "El mensaje queda en mi panel privado (Supabase, solo yo tengo acceso) y se",
        "envía a mi correo por medio de Brevo (Francia), donde queda en mi bandeja",
        "de Gmail (Google). Es una transferencia internacional necesaria para que el",
        "mensaje llegue.",
        "Otros proveedores del sitio: Vercel (alojamiento), Supabase (configuración",
        "del sitio), GitHub (lista pública de",
        "proyectos), Legajoria (el video de ese producto), Google Fonts y jsDelivr (tipografías y librerías). Si pulsas",
        "▶ en el video de un proyecto, se carga el reproductor de YouTube (modo",
        "sin cookies de rastreo) o Vimeo, con sus propias políticas. Como en",
        "cualquier web, al cargar la página tu navegador se conecta a ellos y pueden",
        "ver tu dirección IP.",
        "",
        "5. CUÁNTO TIEMPO",
        "Los mensajes se conservan mientras sirvan para la conversación y como",
        "máximo 2 años, salvo que pidas antes que se borren.",
        "",
        "6. TU NAVEGADOR",
        "El sitio no usa cookies. Guarda en el almacenamiento local de tu navegador",
        "tus preferencias (idioma y animaciones) y una copia del contenido",
        "del sitio para cargar más rápido. Puedes borrarlo desde la configuración",
        "del navegador.",
        "",
        "7. AUTORIZACIÓN",
        "Al enviar el formulario autorizas este tratamiento, conforme a la Ley 1581",
        "de 2012. Puedes revocar la autorización cuando quieras.",
        "",
        "8. TUS DERECHOS",
        "Conocer, actualizar, rectificar y suprimir tus datos, revocar la",
        "autorización y acudir a la SIC. Cómo hacerlo: pestaña \"Ejercer mis derechos\".",
        "",
        "9. SEGURIDAD",
        "Conexión cifrada (HTTPS), claves fuera del código, reglas de acceso en la",
        "base de datos y filtros contra spam.",
        "",
        "10. CAMBIOS",
        "Si esta política cambia, se actualiza la fecha de arriba."
      ),
      en: legalText(
        "DATA PROCESSING POLICY",
        "Last updated: " + LEGAL_DATE.en,
        "",
        "1. CONTROLLER",
        "Andrés Felipe Madrid Villar, private individual, Colombia.",
        "Email: " + EMAIL,
        "Site: andresmadrid.vercel.app",
        "",
        "2. WHAT DATA IS COLLECTED",
        "- Contact form: the name, email, subject and message you write.",
        "- Analytics: Vercel Web Analytics counts visits in an aggregated,",
        "  anonymous way, without cookies.",
        "No sensitive data is requested and no data from minors is knowingly collected.",
        "",
        "3. WHAT IT IS USED FOR",
        "Only to read and answer your message. It is not sold, not shared and not",
        "used for advertising or mailing lists.",
        "",
        "4. WHERE IT ENDS UP",
        "The message stays in my private panel (Supabase, only I have access) and is",
        "sent to my email through Brevo (France), where it stays in my Gmail (Google)",
        "inbox. This international transfer is needed for the message to arrive.",
        "Other providers: Vercel (hosting), Supabase (site configuration),",
        "GitHub (public project list), Legajoria (that product's video), Google Fonts and jsDelivr",
        "(fonts and libraries). If you press ▶ on a project video, the YouTube",
        "(privacy-enhanced mode) or Vimeo player loads, under their own policies.",
        "As with any website, your browser connects to them",
        "when the page loads and they can see your IP address.",
        "",
        "5. HOW LONG",
        "Messages are kept while they are useful for the conversation and for 2",
        "years at most, unless you ask for them to be deleted sooner.",
        "",
        "6. YOUR BROWSER",
        "The site uses no cookies. It keeps your preferences (language and",
        "animations) and a copy of the site's content in your browser's local",
        "storage to load faster. You can clear it from your browser settings.",
        "",
        "7. CONSENT",
        "By sending the form you authorize this processing, under Colombian Law",
        "1581 of 2012. You can withdraw your consent at any time.",
        "",
        "8. YOUR RIGHTS",
        "Access, update, correct and delete your data, withdraw consent and go to",
        "the SIC. How: \"Exercise my rights\" tab.",
        "",
        "9. SECURITY",
        "Encrypted connection (HTTPS), keys kept out of the code, access rules in",
        "the database and spam filters.",
        "",
        "10. CHANGES",
        "If this policy changes, the date above is updated."
      ),
    },
  },
  {
    id: "legal-terms",
    name: { es: "Términos de uso", en: "Terms of use" },
    text: {
      es: legalText(
        "TÉRMINOS DE USO",
        "Última actualización: " + LEGAL_DATE.es,
        "",
        "1. QUÉ ES ESTE SITIO",
        "Un portafolio personal con fines informativos y profesionales. Al usarlo",
        "aceptas estos términos.",
        "",
        "2. PROPIEDAD INTELECTUAL",
        "Los textos, el diseño, los iconos de píxeles y el código del sitio son",
        "de Andrés Madrid, salvo que se indique otra cosa. El código de cada proyecto",
        "se rige por la licencia de su repositorio en GitHub. Las marcas de terceros",
        "(GitHub, LinkedIn, entre otras) pertenecen a sus dueños.",
        "",
        "3. USO PERMITIDO",
        "Puedes navegar, ver los proyectos y escribirme. No está permitido:",
        "- intentar entrar al panel de administración sin autorización;",
        "- alterar, saturar o atacar el sitio o sus servicios;",
        "- usar el formulario para spam o contenido ilícito;",
        "- copiar el sitio para hacerte pasar por su autor.",
        "",
        "4. ENLACES EXTERNOS",
        "Los enlaces a otros sitios se ofrecen por comodidad; no respondo por su",
        "contenido ni por sus políticas.",
        "",
        "5. SIN GARANTÍAS",
        "El sitio se ofrece tal cual y la información de los proyectos puede",
        "cambiar. En la medida que la ley lo permita, no respondo por daños",
        "derivados de su uso.",
        "",
        "6. LEY APLICABLE",
        "Estos términos se rigen por las leyes de la República de Colombia.",
        "",
        "7. CONTACTO",
        EMAIL
      ),
      en: legalText(
        "TERMS OF USE",
        "Last updated: " + LEGAL_DATE.en,
        "",
        "1. WHAT THIS SITE IS",
        "A personal portfolio for informational and professional purposes. By",
        "using it you accept these terms.",
        "",
        "2. INTELLECTUAL PROPERTY",
        "The site's text, design, pixel icons and code belong to Andrés Madrid",
        "unless stated otherwise. Each project's code is governed by the license in",
        "its GitHub repository. Third-party trademarks (GitHub, LinkedIn,",
        "among others) belong to their owners.",
        "",
        "3. ALLOWED USE",
        "You may browse, view the projects and write to me. It is not allowed to:",
        "- try to enter the admin panel without authorization;",
        "- alter, overload or attack the site or its services;",
        "- use the form for spam or unlawful content;",
        "- copy the site to impersonate its author.",
        "",
        "4. EXTERNAL LINKS",
        "Links to other sites are provided for convenience; I am not responsible",
        "for their content or policies.",
        "",
        "5. NO WARRANTIES",
        "The site is provided as is and project information may change. To the",
        "extent permitted by law, I am not liable for damages arising from its use.",
        "",
        "6. GOVERNING LAW",
        "These terms are governed by the laws of the Republic of Colombia.",
        "",
        "7. CONTACT",
        EMAIL
      ),
    },
  },
  {
    id: "legal-rights",
    name: { es: "Ejercer mis derechos", en: "Exercise my rights" },
    text: {
      es: legalText(
        "EJERCER MIS DERECHOS (HABEAS DATA)",
        "",
        "Como titular de tus datos puedes:",
        "- conocer qué datos tuyos tengo;",
        "- actualizarlos o rectificarlos;",
        "- pedir que se borren;",
        "- revocar la autorización que diste;",
        "- pedir prueba de esa autorización;",
        "- saber qué uso se les ha dado;",
        "- quejarte ante la Superintendencia de Industria y Comercio (SIC),",
        "  después de haber hecho tu solicitud aquí.",
        "",
        "CÓMO HACERLO",
        "1. Escribe a " + EMAIL + " con el asunto \"Habeas data\".",
        "2. Incluye tu nombre, el correo con el que me escribiste, qué pides y, si",
        "   es un reclamo, los hechos que lo motivan.",
        "3. Es gratis. Puedo pedirte que respondas desde el mismo correo para",
        "   confirmar que eres el titular.",
        "",
        "PLAZOS (LEY 1581 DE 2012)",
        "- Consultas: respuesta en máximo 10 días hábiles, prorrogables 5 días",
        "  hábiles más con aviso.",
        "- Reclamos (corregir, borrar, revocar): máximo 15 días hábiles,",
        "  prorrogables 8 días hábiles más con aviso.",
        "Si al reclamo le falta información te la pediré; si no llega en 2 meses,",
        "se entiende que desististe."
      ),
      en: legalText(
        "EXERCISE MY RIGHTS (HABEAS DATA)",
        "",
        "As the owner of your data you can:",
        "- know what data of yours I hold;",
        "- update or correct it;",
        "- ask for it to be deleted;",
        "- withdraw the consent you gave;",
        "- ask for proof of that consent;",
        "- know how it has been used;",
        "- complain to Colombia's Superintendence of Industry and Commerce (SIC),",
        "  after making your request here.",
        "",
        "HOW",
        "1. Write to " + EMAIL + " with the subject \"Habeas data\".",
        "2. Include your name, the email you wrote to me from, what you are asking",
        "   for and, for a complaint, the facts behind it.",
        "3. It is free. I may ask you to reply from the same email to confirm you",
        "   are the owner of the data.",
        "",
        "DEADLINES (LAW 1581 OF 2012)",
        "- Queries: answered within 10 business days, extendable by 5 more with",
        "  notice.",
        "- Complaints (correct, delete, withdraw): within 15 business days,",
        "  extendable by 8 more with notice.",
        "If a complaint is missing information I will ask for it; if it does not",
        "arrive within 2 months, the request is considered withdrawn."
      ),
    },
  },
  {
    id: "legal-framework",
    name: { es: "Marco legal", en: "Legal framework" },
    text: {
      es: legalText(
        "MARCO LEGAL",
        "",
        "Este sitio y el tratamiento de datos se rigen por:",
        "",
        "- Constitución Política de Colombia, artículos 15 (intimidad y habeas",
        "  data) y 20 (información).",
        "- Ley 1581 de 2012: protección de datos personales.",
        "- Decreto 1377 de 2013, compilado en el Decreto 1074 de 2015:",
        "  autorización, políticas de tratamiento y transferencias.",
        "- Ley 527 de 1999: comercio electrónico y validez de los mensajes de datos.",
        "- Ley 1273 de 2009: delitos informáticos.",
        "- Ley 23 de 1982 y Decisión Andina 351 de 1993: derechos de autor.",
        "",
        "Autoridad de protección de datos: Superintendencia de Industria y Comercio (SIC), www.sic.gov.co.",
        "",
        "Para visitantes de la Unión Europea, el sitio sigue además los principios",
        "del RGPD: datos mínimos, una sola finalidad y conservación limitada."
      ),
      en: legalText(
        "LEGAL FRAMEWORK",
        "",
        "This site and its data processing are governed by:",
        "",
        "- Political Constitution of Colombia, articles 15 (privacy and habeas",
        "  data) and 20 (information).",
        "- Law 1581 of 2012: personal data protection.",
        "- Decree 1377 of 2013, compiled in Decree 1074 of 2015: consent,",
        "  processing policies and transfers.",
        "- Law 527 of 1999: electronic commerce and validity of data messages.",
        "- Law 1273 of 2009: computer crimes.",
        "- Law 23 of 1982 and Andean Decision 351 of 1993: copyright.",
        "",
        "Data protection authority: Superintendence of Industry and Commerce",
        "(SIC), www.sic.gov.co.",
        "",
        "For visitors from the European Union, the site also follows the GDPR",
        "principles: minimal data, a single purpose and limited retention."
      ),
    },
  },
];

const DEFAULT_CONFIG = {
  projects: { selected: [], videos: {}, featured: [], cases: {}, texts: {}, covers: {} },
  site: DEFAULT_SITE, // content.js
  skills: SKILLS,
  education: EDUCATION,
};

/* =========================================================
   IDIOMAS
   El HTML manda en español: harvestBaseLang() copia al
   diccionario lo escrito en la página antes de traducir.
   El inglés sale de I18N.en y se mantiene a mano.
   ========================================================= */
const I18N = {
  es: {
    "meta.title": "Andres Madrid | Desarrollador de Software Full-Stack",
    "app.projects.case.role": "Mi rol",
    "app.projects.case.problem": "Problema",
    "app.projects.case.solution": "Solución",
    "app.projects.case.result": "Resultado",
    "app.projects.case.stack": "Stack",
    "admin.repos.featured": "Destacado (sale primero)",
    "admin.repos.case": "Caso de estudio",
    "admin.repos.ph.role": "Ej.: Desarrollador full-stack, único desarrollador",
    "admin.repos.ph.problem": "Qué problema tenía el cliente o el usuario",
    "admin.repos.ph.solution": "Qué construiste y cómo",
    "admin.repos.ph.result": "Qué cambió: tiempo ahorrado, usuarios, procesos…",
    "app.projects.play": "Reproducir el video de {name}",
    "app.projects.playHint": "Ver video del proyecto",
    "app.cv.profile": "Perfil",
    "app.cv.skills": "Habilidades",
    "app.cv.education": "Educación",
    "app.cv.projects": "Proyectos",
    "admin.sk.name.es": "Grupo (español)",
    "admin.sk.name.en": "Grupo (inglés)",
    "admin.sk.items": "Tecnologías, separadas por coma",
    "admin.ed.title.es": "Título (español)",
    "admin.ed.title.en": "Título (inglés)",
    "admin.ed.place": "Centro",
    "admin.ed.when.es": "Años (español)",
    "admin.ed.when.en": "Años (inglés)",
    "admin.ed.state.es": "Estado (español)",
    "admin.ed.state.en": "Estado (inglés)",
    "admin.remove": "Quitar",
    "app.contact.name": "Nombre",
    "app.contact.email": "Tu email",
    "app.contact.motive": "¿Para qué me escribes?",
    "app.contact.motive.cotizar": "Cotizar un proyecto",
    "app.contact.motive.colaborar": "Colaborar",
    "app.contact.motive.empleo": "Oferta de empleo",
    "app.contact.motive.otro": "Otra cosa",
    "app.contact.x.collabArea": "En qué quieres colaborar",
    "app.contact.x.company": "Empresa",
    "app.contact.x.link": "Enlace",
    "app.contact.subject": "Asunto",
    "app.contact.message": "Mensaje",
    "app.contact.send": "Enviar mensaje",
    "app.contact.privacy": "Al enviar aceptas que use tus datos solo para responderte. Sin cookies ni listas de correo.",
    "app.contact.policy": "Tratamiento de datos",
    "app.contact.sending": "Enviando mensaje…",
    "app.contact.done": "¡Mensaje enviado!",
    "app.contact.another": "Escribir otro",
    "app.contact.close": "Cerrar",
    "app.contact.invalid": "Revisa este campo: falta o no es válido.",
    "app.contact.fail.off": "El envío directo no está disponible ahora mismo.",
    "app.contact.fail.network": "No hubo conexión con el servidor.",
    "app.contact.fail.server": "El servidor de correo no respondió.",
    "app.contact.fail.busy": "Se enviaron muchos mensajes seguidos desde aquí.",
    "app.contact.greet": "Hola, Andrés:",
    "admin.title": "Panel de administración",
    "admin.gate": "Entra con tu cuenta de Supabase. Lo que publiques lo ven todos al instante.",
    "admin.email": "Correo",
    "admin.pass": "Contraseña",
    "admin.enter": "Entrar",
    "admin.checking": "Comprobando…",
    "admin.badlogin": "Correo o contraseña incorrectos.",
    "admin.notadmin": "Esta cuenta no tiene permiso para publicar.",
    "admin.offline": "No se pudo conectar con Supabase. Revisa la conexión.",
    "admin.logout": "Cerrar sesión",
    "admin.tab.repos": "Proyectos",
    "admin.repos.hint": "Marca los repos que quieres mostrar en Proyectos (sin nada marcado, salen todos). Para anclar un video, pega su enlace de YouTube o Vimeo, o sube el archivo.",
    "admin.repos.wait": "Los repos aún no han cargado.",
    "admin.reset": "Restablecer",
    "admin.export": "Descargar copia",
    "admin.save": "Publicar",
    "admin.saving": "Publicando…",
    "admin.saved": "Publicado: ya lo ven todos.",
    "admin.saveFail": "No se pudo publicar: {msg}",
    "admin.resetAsk": "¿Volver a los proyectos, habilidades y educación de fábrica? La foto y los textos de la página principal se conservan. Se publica para todos al instante.",
    "admin.count": "{r} repos marcados · {f} destacados · {v} videos",
    "admin.repos.video": "Video de {name}",
    "admin.repos.videoPh": "Video: enlace de YouTube o Vimeo, o sube un archivo (opcional)",
    "admin.repos.videoOk": "Video listo. Pulsa Publicar.",
    "admin.repos.videoBad": "Enlace no válido: usa YouTube, Vimeo o sube el archivo aquí",
    "admin.repos.upload": "Subir video desde el PC",
    "admin.repos.uploading": "Subiendo {mb} MB… no cierres el panel.",
    "admin.repos.uploaded": "Video subido. Pulsa Publicar para que lo vean todos.",
    "admin.repos.uploadType": "Formato no válido: usa .mp4, .webm u .ogg.",
    "admin.repos.uploadBig": "El video pesa {mb} MB; el máximo es 50 MB. Comprímelo o súbelo a YouTube.",
    "admin.repos.uploadFail": "No se pudo subir: {msg}",
    "admin.exported": "Descargada. Es una copia de seguridad: lo publicado vive en Supabase.",
  },

  en: {
    "meta.title": "Andres Madrid | Full-Stack Software Developer",
    "app.projects.case.role": "My role",
    "app.projects.case.problem": "Problem",
    "app.projects.case.solution": "Solution",
    "app.projects.case.result": "Result",
    "app.projects.case.stack": "Stack",
    "admin.repos.featured": "Featured (shows first)",
    "admin.repos.case": "Case study",
    "admin.repos.ph.role": "E.g.: Full-stack developer, sole developer",
    "admin.repos.ph.problem": "What problem the client or user had",
    "admin.repos.ph.solution": "What you built and how",
    "admin.repos.ph.result": "What changed: time saved, users, processes…",
    "app.projects.play": "Play the video of {name}",
    "app.projects.playHint": "Watch the project video",
    "app.cv.profile": "Profile",
    "app.cv.skills": "Skills",
    "app.cv.education": "Education",
    "app.cv.projects": "Projects",
    "admin.tab.skills": "Skills",
    "admin.tab.edu": "Education",
    "admin.sk.hint": "Each group shows in About me, the technologies belt and the résumé. Separate technologies with commas.",
    "admin.sk.add": "+ Group",
    "admin.sk.name.es": "Group (Spanish)",
    "admin.sk.name.en": "Group (English)",
    "admin.sk.items": "Technologies, comma-separated",
    "admin.ed.hint": "Each entry shows as a row in About me and the résumé.",
    "admin.ed.add": "+ Entry",
    "admin.ed.title.es": "Title (Spanish)",
    "admin.ed.title.en": "Title (English)",
    "admin.ed.place": "School",
    "admin.ed.when.es": "Years (Spanish)",
    "admin.ed.when.en": "Years (English)",
    "admin.ed.state.es": "Status (Spanish)",
    "admin.ed.state.en": "Status (English)",
    "admin.remove": "Remove",
    "app.contact.name": "Name",
    "app.contact.email": "Your email",
    "app.contact.motive": "Why are you writing?",
    "app.contact.motive.cotizar": "Get a quote",
    "app.contact.motive.colaborar": "Collaborate",
    "app.contact.motive.empleo": "Job offer",
    "app.contact.motive.otro": "Something else",
    "app.contact.x.collabArea": "What you'd like to collaborate on",
    "app.contact.x.company": "Company",
    "app.contact.x.link": "Link",
    "app.contact.subject": "Subject",
    "app.contact.message": "Message",
    "app.contact.send": "Send message",
    "app.contact.privacy": "By sending, you agree I use your details only to reply. No cookies, no mailing lists.",
    "app.contact.policy": "Data processing",
    "app.contact.sending": "Sending message…",
    "app.contact.done": "Message sent!",
    "app.contact.another": "Write another",
    "app.contact.close": "Close",
    "app.contact.invalid": "Check this field: it's missing or not valid.",
    "app.contact.fail.off": "Direct sending isn't available right now.",
    "app.contact.fail.network": "Couldn't reach the server.",
    "app.contact.fail.server": "The mail server didn't respond.",
    "app.contact.fail.busy": "Too many messages were sent from here in a row.",
    "app.contact.greet": "Hi Andrés,",
    "admin.title": "Admin panel",
    "admin.gate": "Sign in with your Supabase account. Whatever you publish shows for everyone instantly.",
    "admin.email": "Email",
    "admin.pass": "Password",
    "admin.enter": "Sign in",
    "admin.checking": "Checking…",
    "admin.badlogin": "Wrong email or password.",
    "admin.notadmin": "This account isn't allowed to publish.",
    "admin.offline": "Couldn't reach Supabase. Check your connection.",
    "admin.logout": "Sign out",
    "admin.tab.repos": "Projects",
    "admin.repos.hint": "Tick the repos you want in Projects (with none ticked, all of them show). To pin a video, paste its YouTube or Vimeo link, or upload the file.",
    "admin.repos.wait": "Repos have not loaded yet.",
    "admin.reset": "Reset",
    "admin.export": "Download a copy",
    "admin.save": "Publish",
    "admin.saving": "Publishing…",
    "admin.saved": "Published: everyone sees it now.",
    "admin.saveFail": "Couldn't publish: {msg}",
    "admin.resetAsk": "Go back to the factory projects, skills and education? The home page photo and texts are kept. It's published for everyone instantly.",
    "admin.count": "{r} repos ticked · {f} featured · {v} videos",
    "admin.repos.video": "Video for {name}",
    "admin.repos.videoPh": "Video: YouTube or Vimeo link, or upload a file (optional)",
    "admin.repos.videoOk": "Video ready. Press Publish.",
    "admin.repos.videoBad": "Invalid link: use YouTube, Vimeo or upload the file here",
    "admin.repos.upload": "Upload video from PC",
    "admin.repos.uploading": "Uploading {mb} MB… keep the panel open.",
    "admin.repos.uploaded": "Video uploaded. Press Publish so everyone sees it.",
    "admin.repos.uploadType": "Invalid format: use .mp4, .webm or .ogg.",
    "admin.repos.uploadBig": "The video is {mb} MB; the limit is 50 MB. Compress it or upload it to YouTube.",
    "admin.repos.uploadFail": "Upload failed: {msg}",
    "admin.exported": "Downloaded. It's a backup: the published version lives in Supabase.",
  },
};

function t(key, vars) {
  let str = (I18N[lang] && I18N[lang][key]) || I18N[DEFAULT_LANG][key] || key;
  if (vars) {
    Object.keys(vars).forEach((k) => {
      str = str.split("{" + k + "}").join(vars[k]);
    });
  }
  return str;
}

/* Devuelve el texto en el idioma activo de un {es, en} */
function L(value) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[lang] || value[DEFAULT_LANG] || "";
}

function harvestBaseLang() {
  const base = I18N[DEFAULT_LANG];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    base[el.dataset.i18n] = el.textContent.trim().replace(/\s+/g, " ");
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    base[el.dataset.i18nTitle] = el.title;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    base[el.dataset.i18nAria] = el.getAttribute("aria-label");
  });
  base["meta.title"] = document.title;
}
function applyLang(next) {
  lang = I18N[next] ? next : DEFAULT_LANG;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch (e) {}

  document.documentElement.lang = lang;
  document.title = t("meta.title");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });

  if (IS_ADMIN_PAGE) onAdminLang();
  else onSiteLang();
}

/* =========================================================
   CONFIGURACIÓN
   ========================================================= */
const cloneDefaults = () => JSON.parse(JSON.stringify(DEFAULT_CONFIG));

/* Rellena lo que falte para que una configuración vieja o a medias
   no rompa la página. Lo que no conoce, lo descarta. */
function normalizeConfig(raw) {
  const base = cloneDefaults();
  if (!raw || typeof raw !== "object") return base;

  const out = {
    projects: { selected: [], videos: {}, featured: [], cases: {}, texts: {}, covers: {} },
    site: normalizeSite(raw.site),
    skills: base.skills,
    education: base.education,
  };
  if (raw.projects && Array.isArray(raw.projects.selected)) {
    out.projects.selected = raw.projects.selected;
  }
  // Video anclado a cada repo: { "nombre-repo": "https://youtu.be/…" }.
  // Solo se guardan los que videoSource() sabe reproducir.
  const vids = raw.projects && raw.projects.videos;
  if (vids && typeof vids === "object") {
    Object.keys(vids).forEach((name) => {
      const url = String(vids[name] || "").trim();
      if (videoSource(url)) out.projects.videos[name] = url;
    });
  }
  // Destacados (salen primero) y caso de estudio de cada repo
  if (raw.projects && Array.isArray(raw.projects.featured)) {
    out.projects.featured = raw.projects.featured.map(String).filter(Boolean);
  }
  const cases = raw.projects && raw.projects.cases;
  if (cases && typeof cases === "object") {
    Object.keys(cases).forEach((name) => {
      const c = cases[name] || {};
      const clean = {};
      CASE_FIELDS.forEach((f) => {
        const v = c[f] || {};
        const es = String(v.es || "").trim().slice(0, 1200);
        const en = String(v.en || "").trim().slice(0, 1200);
        if (es || en) clean[f] = { es: es, en: en };
      });
      if (Object.keys(clean).length) out.projects.cases[name] = clean;
    });
  }
  // Nombre y descripción propios de cada repo, en vez de los de GitHub
  const texts = raw.projects && raw.projects.texts;
  if (texts && typeof texts === "object") {
    Object.keys(texts).forEach((name) => {
      const c = texts[name] || {};
      const clean = {
        title: String(c.title || "").trim().slice(0, 80),
        es: String(c.es || "").trim().slice(0, 400),
        en: String(c.en || "").trim().slice(0, 400),
      };
      if (clean.title || clean.es || clean.en) out.projects.texts[name] = clean;
    });
  }
  // Captura de cada proyecto
  const covers = raw.projects && raw.projects.covers;
  if (covers && typeof covers === "object") {
    Object.keys(covers).forEach((name) => {
      const img = cleanImage(covers[name]);
      if (img) out.projects.covers[name] = img;
    });
  }
  const obj = (v) => (v && typeof v === "object" ? v : { es: String(v || "") });
  if (Array.isArray(raw.skills) && raw.skills.length) {
    out.skills = raw.skills
      .filter((g) => g && Array.isArray(g.items))
      .map((g) => ({
        es: String(g.es || ""),
        en: String(g.en || g.es || ""),
        items: g.items.map(String).filter(Boolean),
      }));
  }
  if (Array.isArray(raw.education) && raw.education.length) {
    out.education = raw.education
      .filter((e) => e && e.title)
      .map((e) => ({
        title: obj(e.title),
        place: obj(e.place),
        when: obj(e.when),
        state: obj(e.state),
      }));
  }
  return out;
}

/* "{}" o vacío en Supabase = contenido de fábrica */
const isBlank = (data) => !data || typeof data !== "object" || !Object.keys(data).length;

/* Lo publicado en Supabase, por REST: una petición, sin librería,
   para no retrasar el arranque. Devuelve el JSON tal cual,
   o undefined si no hubo respuesta. */
async function fetchRemoteData() {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 3000);
  try {
    const res = await fetch(
      SUPABASE_URL + "/rest/v1/" + CFG_TABLE + "?id=eq." + CFG_ROW + "&select=data",
      { headers: { apikey: SUPABASE_KEY }, cache: "no-store", signal: ctrl.signal }
    );
    if (!res.ok) return undefined;
    const rows = await res.json();
    return rows.length ? rows[0].data || {} : {};
  } catch (e) {
    return undefined;
  } finally {
    clearTimeout(timer);
  }
}

function cacheRemoteData(data) {
  try {
    localStorage.setItem(CFG_CACHE_KEY, JSON.stringify(data || {}));
  } catch (e) {}
}

function cachedRemoteData() {
  try {
    const raw = localStorage.getItem(CFG_CACHE_KEY);
    return raw ? JSON.parse(raw) : undefined;
  } catch (e) {
    return undefined;
  }
}

/* Del JSON publicado a una configuración lista para pintar */
const configFromData = (data) => (isBlank(data) ? cloneDefaults() : normalizeConfig(data));

/* ---------------------------------------------------------
   Cliente de Supabase (supabase-js desde jsDelivr, con SRI).
   Solo la usa el panel: las visitas no la descargan.
   --------------------------------------------------------- */
let sbClient = null;
let sbLoading = null;

function getSupabase() {
  if (sbClient) return Promise.resolve(sbClient);
  if (!sbLoading) {
    sbLoading = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = SUPABASE_JS;
      s.integrity = SUPABASE_JS_SRI;
      s.crossOrigin = "anonymous";
      s.onload = () => {
        try {
          sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
            auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
          });
          resolve(sbClient);
        } catch (e) {
          reject(e);
        }
      };
      s.onerror = () => {
        sbLoading = null; // se podrá reintentar
        s.remove();
        reject(new Error("supabase-js no cargó"));
      };
      document.head.appendChild(s);
    });
  }
  return sbLoading;
}

/* JSON con las claves ordenadas: Postgres (jsonb) devuelve las
   claves en otro orden, y así dos configs iguales comparan igual */
function stableJson(v) {
  if (Array.isArray(v)) return "[" + v.map(stableJson).join(",") + "]";
  if (v && typeof v === "object") {
    return "{" + Object.keys(v).sort().map((k) => JSON.stringify(k) + ":" + stableJson(v[k])).join(",") + "}";
  }
  return JSON.stringify(v === undefined ? null : v);
}
/* Huella de la última versión publicada que vio esta pestaña. Solo
   se aplica lo que llega si es distinto: así no se pisan cambios
   del portal aún sin publicar cada vez que se vuelve a la pestaña. */
let lastRemote = null;

/* Cambia la configuración por otra y repinta lo que dependa de ella */
function applyConfig(next) {
  if (stableJson(next) === stableJson(normalizeConfig(config))) return false;
  config = next;
  if (IS_ADMIN_PAGE) adminWebRefresh();
  else onSiteConfig();
  return true;
}

/* Llega una versión publicada (al cargar, en vivo o al volver a la pestaña) */
async function receiveRemote(data) {
  if (data === undefined) return;
  cacheRemoteData(data);
  const next = await configFromData(data);
  const mark = stableJson(next);
  if (mark === lastRemote) return;
  lastRemote = mark;
  applyConfig(next);
}

async function refreshRemote() {
  receiveRemote(await fetchRemoteData());
}

/* Publica la config para todos. Necesita sesión de admin.
   Devuelve la config tal como la verán las visitas. */
async function publishData(data) {
  const sb = await getSupabase();
  const { error } = await sb.from(CFG_TABLE).upsert({ id: CFG_ROW, data: data });
  if (error) throw error;
  cacheRemoteData(data);
  const next = await configFromData(data);
  lastRemote = stableJson(next); // el aviso en vivo de este cambio ya no hace nada
  return next;
}

/* =========================================================
   PIEZAS SUELTAS
   ========================================================= */
/* Solo enlaces http(s) y mailto: una URL "javascript:" guardada en
   la config o en un repo nunca llega a ejecutarse */
function safeUrl(u) {
  try {
    const url = new URL(String(u || ""), location.href);
    return /^(https?|mailto):$/.test(url.protocol) ? url.href : "";
  } catch (e) {
    return "";
  }
}

/* Atajo para crear un nodo con clase y texto */
function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
}

/* Manda el formulario de contacto a la función de Vercel
   (api/contact.js). Devuelve { ok: true } o { ok: false, reason }
   con reason = invalid | busy | off | server | network.
   En local no hay función: responde 404 y se va al plan B. */
async function postContact(payload) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) return { ok: true };
    if (res.status === 400 && data.field) return { ok: false, reason: "invalid", field: data.field };
    if (res.status === 429) return { ok: false, reason: "busy" };
    if ([404, 405, 501, 503].includes(res.status)) return { ok: false, reason: "off" };
    return { ok: false, reason: "server" };
  } catch (e) {
    return { ok: false, reason: "network" };
  } finally {
    clearTimeout(timer);
  }
}

/* =========================================================
   CURRÍCULUM
   Se arma con los mismos datos del sitio: si cambias
   habilidades o educación en el portal, el CV cambia solo.
   ========================================================= */
function buildCv(root) {
  root.innerHTML = "";

  const head = el("header", "cv-head");
  head.appendChild(el("h1", "cv-name", config.site.name));
  head.appendChild(el("p", "cv-role", L(config.site.role)));
  const contact = el("p", "cv-contact");
  contact.textContent =
    "Colombia · " + EMAIL +
    " · linkedin.com/in/andrés-felipe-madrid-villar · github.com/" + GITHUB_USER;
  head.appendChild(contact);
  root.appendChild(head);

  const section = (titleKey) => {
    const s = el("section", "cv-sec");
    s.appendChild(el("h2", "", t(titleKey)));
    root.appendChild(s);
    return s;
  };

  // Perfil: el texto formal del CV, no el de Sobre mí
  section("app.cv.profile").appendChild(el("p", "", L(config.site.cv)));

  const sk = section("app.cv.skills");
  const skl = el("ul", "cv-skills");
  config.skills.forEach((g) => {
    const li = el("li");
    li.appendChild(el("strong", "", L(g)));
    const sub = el("ul", "cv-skill-list");
    g.items.forEach((name) => {
      const item = el("li");
      item.appendChild(el("b", "", name));
      const note = skillNote(name);
      if (note) item.appendChild(document.createTextNode(": " + note));
      sub.appendChild(item);
    });
    li.appendChild(sub);
    skl.appendChild(li);
  });
  sk.appendChild(skl);

  const ed = section("app.cv.education");
  config.education.forEach((e) => {
    const row = el("div", "cv-row");
    const left = el("div");
    left.appendChild(el("strong", "", L(e.title)));
    left.appendChild(el("span", "", L(e.place)));
    row.appendChild(left);
    row.appendChild(el("span", "cv-when", L(e.when) + " · " + L(e.state)));
    ed.appendChild(row);
  });

  const repos = visibleRepos().slice(0, 6);
  if (repos.length) {
    const pr = section("app.cv.projects");
    repos.forEach((r) => {
      const row = el("div", "cv-proj");
      row.appendChild(el("strong", "", projectTitle(r)));
      if (r.language) row.appendChild(el("span", "cv-lang", r.language));
      const desc = projectText(r);
      if (desc) row.appendChild(el("p", "", desc));
      row.appendChild(el("span", "cv-url", (r.homepage || r.html_url).replace(/^https?:\/\//, "")));
      pr.appendChild(row);
    });
  }
}

/* ---------------------------------------------------------
   VIDEOS DE LOS PROYECTOS
   Se anclan desde el portal (pestaña Proyectos). Valen:
   YouTube (watch, youtu.be, shorts, embed), Vimeo y archivos
   .mp4/.webm/.ogg subidos en el panel o del propio sitio.
   YouTube va por youtube-nocookie.com y el reproductor solo se
   carga al pulsar ▶: antes se ve la imagen del repo.
   --------------------------------------------------------- */
function videoSource(url) {
  if (!url) return null;
  let u;
  try {
    u = new URL(url, location.href);
  } catch (e) {
    return null;
  }
  if (!/^https?:$/.test(u.protocol)) return null;
  const host = u.hostname.replace(/^www\.|^m\./, "");
  let id = "";
  if (host === "youtu.be") id = u.pathname.slice(1);
  else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    id = u.searchParams.get("v") || (u.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/) || [])[1] || "";
  }
  if (id) {
    return /^[\w-]{6,20}$/.test(id)
      ? { kind: "frame", src: "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0" }
      : null;
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const vid = (u.pathname.match(/(\d{6,})/) || [])[1];
    return vid ? { kind: "frame", src: "https://player.vimeo.com/video/" + vid + "?autoplay=1" } : null;
  }
  // Archivos: solo del propio sitio o subidos en el panel (lo mismo que deja pasar el CSP)
  const own = u.origin === location.origin || u.origin === SUPABASE_URL;
  if (own && /\.(mp4|webm|ogg)$/i.test(u.pathname)) return { kind: "file", src: u.href };
  return null;
}

/* Subida de videos desde el portal a Supabase Storage. El límite
   de 50 MB es el del plan gratuito (y el del bucket). */
const VIDEO_BUCKET = "project-videos";
const VIDEO_MAX_BYTES = 50 * 1024 * 1024;
const VIDEO_TYPES = { "video/mp4": "mp4", "video/webm": "webm", "video/ogg": "ogg" };

async function uploadVideo(repoName, f) {
  const sb = await getSupabase();
  const slug = repoName.toLowerCase().replace(/[^a-z0-9-]+/g, "-");
  const path = slug + "/" + Date.now() + "." + VIDEO_TYPES[f.type];
  const { error } = await sb.storage
    .from(VIDEO_BUCKET)
    .upload(path, f, { contentType: f.type, cacheControl: "31536000", upsert: false });
  if (error) throw error;
  return sb.storage.from(VIDEO_BUCKET).getPublicUrl(path).data.publicUrl;
}

/* Fotos y capturas: se reducen aquí mismo antes de subir. Al volver a
   dibujarlas se pierde la información oculta del archivo (el lugar
   donde se tomó, el celular…): no llega a la web. */
const IMAGE_BUCKET = "site-media";
const IMAGE_SIDE = 1600;

async function shrinkImage(f) {
  const bmp = await createImageBitmap(f, { imageOrientation: "from-image" });
  const k = Math.min(1, IMAGE_SIDE / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(bmp.width * k));
  c.height = Math.max(1, Math.round(bmp.height * k));
  const g = c.getContext("2d");
  g.imageSmoothingQuality = "high";
  g.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  const make = (type) => new Promise((r) => c.toBlob(r, type, 0.86));
  let blob = await make("image/webp");
  // Safari no sabe crear WebP y devuelve PNG: entonces, JPEG
  if (!blob || blob.type !== "image/webp") blob = await make("image/jpeg");
  if (!blob) throw new Error("no se pudo leer la imagen");
  return { blob: blob, w: c.width, h: c.height };
}

async function uploadImage(folder, f) {
  const img = await shrinkImage(f);
  const sb = await getSupabase();
  const slug = folder.toLowerCase().replace(/[^a-z0-9-]+/g, "-");
  const path = slug + "/" + Date.now() + (img.blob.type === "image/webp" ? ".webp" : ".jpg");
  const { error } = await sb.storage
    .from(IMAGE_BUCKET)
    .upload(path, img.blob, { contentType: img.blob.type, cacheControl: "31536000", upsert: false });
  if (error) throw error;
  return { src: sb.storage.from(IMAGE_BUCKET).getPublicUrl(path).data.publicUrl, w: img.w, h: img.h };
}

function repoVideo(name) {
  const vids = config.projects.videos || {};
  return vids[name] ? videoSource(vids[name]) : null;
}

/* Reproductor 16:9 con fachada: imagen + botón ▶ hasta que se pulsa */
function videoPlayer(source, poster, title) {
  const box = el("div", "video-box");
  const start = el("button", "video-start");
  start.type = "button";
  start.setAttribute("aria-label", t("app.projects.play", { name: title }));
  if (poster) start.style.backgroundImage = 'url("' + poster.replace(/["\\]/g, encodeURIComponent) + '")';
  start.appendChild(el("span", "video-play", "▶"));
  start.appendChild(el("span", "video-hint", t("app.projects.playHint")));
  start.addEventListener("click", () => {
    let media;
    if (source.kind === "frame") {
      media = document.createElement("iframe");
      media.src = source.src;
      media.title = title;
      media.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      media.allowFullscreen = true;
      media.referrerPolicy = "strict-origin-when-cross-origin";
    } else {
      media = document.createElement("video");
      media.src = source.src;
      media.controls = true;
      media.autoplay = true;
      media.playsInline = true;
    }
    media.className = "video-media";
    box.replaceChildren(media);
    if (media.focus) media.focus();
  });
  box.appendChild(start);
  return box;
}
/* =========================================================
   PROYECTOS DESDE GITHUB
   API pública, sin token: 60 peticiones/hora por IP. Nunca
   metas un token aquí, este archivo lo puede leer cualquiera.
   ========================================================= */
/* Los marcados en el portal (o todos), con los destacados primero */
function visibleRepos() {
  const sel = config.projects.selected;
  const list =
    !sel || !sel.length
      ? allRepos.slice()
      : sel.map((n) => allRepos.find((r) => r.name === n)).filter(Boolean);
  const feat = config.projects.featured || [];
  const rank = (r) => (feat.includes(r.name) ? feat.indexOf(r.name) : feat.length);
  return list.sort((a, b) => rank(a) - rank(b));
}

const isFeatured = (name) => (config.projects.featured || []).includes(name);

/* El repo de perfil (usuario/usuario) solo trae el README de GitHub:
   no es un proyecto, no sale en el portafolio */
const isProfileRepo = (r) => r.name.toLowerCase() === GITHUB_USER.toLowerCase();

/* Caso de estudio de cada proyecto, editable en el portal */
const CASE_FIELDS = ["role", "problem", "solution", "result"];
const repoCase = (name) => (config.projects.cases || {})[name] || null;

/* Nombre y descripción de un proyecto: los del panel; si no, los de
   PROJECT_TEXTS (content.js); si no, los de GitHub */
const projectOwn = (name) => (config.projects.texts || {})[name] || {};
const projectBase = (name) => PROJECT_TEXTS[name] || {};
function projectTitle(r) {
  const own = projectOwn(r.name).title || projectBase(r.name).title;
  if (own) return own;
  const s = String(r.name || "").replace(/[-_]+/g, " ").trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}
const projectText = (r) =>
  L({ es: projectOwn(r.name).es || "", en: projectOwn(r.name).en || "" }) || L(projectBase(r.name)) || r.description || "";

async function loadRepos() {
  try {
    const cached = JSON.parse(localStorage.getItem(GH_CACHE_KEY) || "null");
    if (
      cached && cached.user === GITHUB_USER && Array.isArray(cached.data) &&
      Date.now() - cached.at < GH_CACHE_TTL
    ) {
      allRepos = cached.data.filter((r) => !isProfileRepo(r));
      return;
    }
  } catch (e) {}

  try {
    const res = await fetch(
      "https://api.github.com/users/" + GITHUB_USER + "/repos?per_page=100&sort=updated"
    );
    if (!res.ok) throw new Error("GitHub " + res.status);
    const data = await res.json();
    allRepos = data
      .filter((r) => !r.fork && !r.archived && !isProfileRepo(r))
      .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
    try {
      localStorage.setItem(
        GH_CACHE_KEY,
        JSON.stringify({ user: GITHUB_USER, at: Date.now(), data: allRepos })
      );
    } catch (e) {}
  } catch (e) {
    reposError = true;
  }
}

/* =========================================================
   ANALÍTICA
   Vercel Web Analytics: sin cookies. Solo carga en la web
   publicada; hay que activarla una vez en el panel de Vercel
   (proyecto → Analytics → Enable), si no la ruta da 404.
   ========================================================= */
function initAnalytics() {
  // En local no: ni hay analítica ni se quiere contar uno mismo
  const host = location.hostname;
  if (location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(host)) return;
  window.va = window.va || function () {
    (window.vaq = window.vaq || []).push(arguments);
  };
  const s = document.createElement("script");
  s.defer = true;
  s.src = "/_vercel/insights/script.js";
  document.head.appendChild(s);
}
