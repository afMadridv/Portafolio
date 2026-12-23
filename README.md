# Portafolio — Andrés Madrid

Sitio en **tablero**, dentro de una ventana de terminal: foto, Legajoria, qué hago,
proyectos, cómo trabajo, sobre mí, preguntas y contacto, con una barra de comandos que
se tocan o se escriben. Todo se edita desde un panel privado con el mismo diseño.
HTML, CSS y JavaScript puro: sin compilación ni npm. **Supabase** guarda lo publicado y
las funciones de `api/` (Vercel) envían el formulario y vigilan las webs.

Publicado en **https://andresmadrid.vercel.app**.

## Archivos

| Archivo | Qué contiene |
|---|---|
| [`index.html`](index.html) | Sitio principal |
| [`cv.html`](cv.html) | El CV en `/cv`, con los datos del panel y **Guardar como PDF** |
| [`site.css`](site.css), [`site.js`](site.js) | Estilos y lógica del sitio y del CV |
| [`content.js`](content.js) | Textos, secciones y paletas de fábrica, y `PROJECT_TEXTS`: nombre, descripción y captura de cada proyecto. Lo publicado en el panel manda sobre esto |
| [`script.js`](script.js) | Lo compartido por sitio y panel: configuración, Supabase, GitHub, idiomas, videos, envío del contacto y textos legales |
| [`admin.html`](admin.html), [`admin.css`](admin.css) | Panel privado y hoja de cotización |
| [`admin.js`](admin.js), [`pagina.js`](pagina.js) | Edición de la web dentro del panel |
| [`gestor.js`](gestor.js) | Proyectos, cotizaciones, entregas, clientes, bandeja, suscripciones y sitios |
| [`legajoria/`](legajoria), [`proyectos/`](proyectos), [`foto.webp`](foto.webp) | Imágenes. Las que subas en el panel van a Supabase (`site-media`) |
| [`supabase/`](supabase) | Tablas, reglas de seguridad, cron del monitor y suscripciones (SQL) |
| [`api/`](api) | `contact.js` (formulario), `monitor.js` (webs y cobros), `estado.js` (portales de clientes), `push.js` y piezas compartidas (`_lib.js`, `_push.js`) |
| [`vercel.json`](vercel.json) | Cabeceras de seguridad, `/cv` y la redirección de `/escritorio` |
| [`og.jpg`](og.jpg), [`mdx.svg`](mdx.svg), `mdx*.png` | Vista previa al compartir y logo |
| [`admin.webmanifest`](admin.webmanifest), [`sw.js`](sw.js) | El panel como app y sus avisos push |

El **escritorio retro** se retiró en diciembre de 2026: sigue en el historial de git
(`60f828c`) y `/escritorio` lleva al inicio.

## Sitio principal

| Comando | Qué hace |
|---|---|
| `whoami` | Inicio: foto, nombre, presentación y botones |
| `legajoria` | Mi portal documental: video, funciones y plazos |
| `servicios` | Qué hago |
| `proyectos` | Los proyectos del panel (destacados primero), con captura o video |
| `como-trabajo` | Los pasos, de la conversación al soporte |
| `sobre-mi` | Presentación, tecnologías y formación |
| `preguntas` | Preguntas frecuentes |
| `contacto` | Formulario, LinkedIn y GitHub |
| `cv`, `idioma`, `animaciones`, `help` | CV, idioma, pausar movimiento y la lista |

- **Movimiento:** se apaga con `animaciones`, desde el pie de página, desde el panel o
  solo, si el equipo pide menos movimiento.
- **Video de Legajoria:** se carga de `legajoria.com/video/legajo-16x9.mp4`; la portada y
  las capturas están en `legajoria/`. Corre solo mientras se ve, sin sonido, y nunca con
  animaciones apagadas, ahorro de datos o datos móviles. Si el archivo cambia de
  dirección, hay que cambiarla en `index.html`.
- **Vista previa:** `/?vista=1` muestra el borrador del panel guardado en ese navegador.
- **Idiomas:** el español sale del HTML; el inglés, de `I18N.en`, repartido entre `site.js`
  y `script.js`.
- **Caché:** al cambiar un `.js` o `.css`, sube su `?v=` en los HTML.

## Panel (admin.html)

Se abre en `/admin.html` y se entra con una cuenta de **Supabase**. Solo los correos de `site_admins` entran. La
marca del panel y de los correos es **Madrixdev** (constante `BRAND` en
`api/_lib.js` y texto en `admin.html`/`gestor.js`).

| Sección | Qué hace |
|---|---|
| **Proyectos** | Tablero Pendiente / En marcha / Terminado; se arrastran las tarjetas. Detalle con cliente, valor, fecha, entregables (el % sale solo) y pagos |
| **Bandeja** | Lo que llega por el formulario de Contacto. Seguimiento de cada mensaje: estado (Nuevo, Contactado, En seguimiento, Ganado, Descartado), fecha para volver a escribir y notas. Responder, o crear cliente y proyecto |
| **Presupuestos** | Cotizaciones por horas o a precio fijo, con la hoja al lado y **Guardar como PDF** |
| **Suscripciones** | Legajoria por suscripción (módulos Conciliación e Insolvencia) o licencia de uso: periodos con fecha de pagado hasta, cuotas, soporte por horas, pagos y recordatorio por correo. **Bloquear / Desbloquear portal**: el portal del cliente lo lee en `/api/estado`. Tablas en `supabase/licencias.sql` |
| **Entregas** | Fechas de proyectos y entregables, de la más cercana a la más lejana |
| **Clientes** | Datos de cada cliente y su saldo |
| **Sitios** | Monitor de webs en cuadros de 4 × 4 con páginas. Carpetas (p. ej. Legajoria) con su sitio principal y los demás dentro; **+ Carpeta** crea una vacía. Disponibilidad a 7 y 30 días, causa probable de cada caída y vencimiento del certificado SSL |
| **Formatos** | Guía de los formatos de cotización y de correo |
| **Web del portafolio** | Lo de abajo: página principal, proyectos, habilidades y educación |

**Facturado** es lo cobrado este mes (pagos registrados). **Por cobrar** es el
saldo de lo que está en marcha o terminado. Con el panel abierto llegan avisos en
vivo (mensajes y caídas); con **Activar avisos** también como notificación del
navegador. Con el panel cerrado avisa el correo.

### Monitor de webs

`api/monitor.js` revisa las webs de **Sitios** cada 5 minutos, llamado por un cron
de Supabase. Una web está caída si no responde en 8 s o da error 5xx **dos veces
seguidas**; entonces llega un correo `[CAÍDA]`, y otro `[RESUELTO]` cuando vuelve
con el tiempo que estuvo caída. **Revisar ahora** lo lanza a mano.

### Web del portafolio

- **Página principal** — foto, textos, Legajoria, orden de las secciones, colores y
  animaciones. **Abrir vista previa** muestra los cambios mientras escribes.
- **Proyectos** — qué repos salen, destacados, nombre, descripción, captura y video. Sin
  nada marcado salen todos. En gris está lo que ya sale en la web.
- **Habilidades** y **Educación** — salen en Sobre mí y en el CV.

| Botón | Qué hace |
|---|---|
| **Publicar** | Guarda en Supabase: todos lo ven al instante |
| **Descargar copia** | Baja lo publicado como archivo, de respaldo |
| **Restablecer** | Vuelve a los proyectos, habilidades y educación de fábrica. La página principal se conserva |

**Videos:** enlace de YouTube o Vimeo, o archivo subido desde el panel (máx. 50 MB, bucket
`project-videos`). Los archivos reemplazados se borran a mano en Supabase → Storage.

## Seguridad

- **Base de datos:** las reglas **RLS** deciden quién lee y escribe. Cualquiera lee la fila
  publicada de `site_config`; solo los correos de `site_admins` publican o ven el gestor.
- **Claves:** la `sb_publishable_…` de `script.js` es pública a propósito. La secreta
  (`sb_secret_…`) se salta las reglas: solo en Vercel, nunca en el repo ni en un chat.
- **Cabeceras** (`vercel.json`): el navegador solo carga código propio y un único archivo
  externo (`supabase-js`, versión fija y con SRI). Imágenes y videos, solo del sitio, de
  Supabase y de legajoria.com. Si algo nuevo no carga, suele faltar ahí.
- **Formulario:** solo acepta JSON desde el propio sitio, con tope de tamaño, trampas para
  bots y freno por visitante, por correo y total (20 mensajes cada 10 minutos).
- **Panel:** no se guarda en caché ni sale en buscadores.

### Montarlo (una vez)

1. Supabase → **SQL Editor** → pega [`supabase/schema.sql`](supabase/schema.sql) → **Run**.
2. Aparte, en el mismo editor, pon tu correo como admin:
   `insert into public.site_admins (email) values ('tu-correo@ejemplo.com');`
   Usa un buzón **tuyo**: ahí llega el enlace para cambiar la contraseña.
3. **Authentication → Users → Add user** con ese correo y **Auto Confirm User**.
4. **Authentication → Sign In / Providers**: **Allow new users to sign up** apagado.

## Analítica

Vercel Web Analytics, sin cookies. `initAnalytics()` solo carga en la web publicada. Se
activa una vez en vercel.com → proyecto → **Analytics** → **Enable**.

## Formulario de contacto

El visitante elige un motivo (**Cotizar**, **Colaborar**, **Empleo** u **Otra cosa**),
que pide sus datos extra, pulsa **Enviar mensaje** y no sale del portafolio.
[`api/contact.js`](api/contact.js) lo guarda en la **Bandeja** del panel y lo envía
a tu correo con [Brevo](https://www.brevo.com). Si el correo falla, el mensaje sigue
en la Bandeja con el motivo del fallo; **Probar correo**, en la Bandeja, envía una
prueba y muestra el error exacto del proveedor. Sin npm ni compilación.

### El correo que recibes

Formato exclusivo de la marca (`brandEmail()` en `api/_lib.js`): tarjeta oscura sobre negro, etiqueta y color según el motivo, ficha de datos, el mensaje
resaltado y los botones **Responder** y **Abrir bandeja**. El asunto lleva el motivo
(`[Cotización] Tienda en línea — Laura Pérez`) y *Responder* le contesta a quien
escribió.

| Motivo | Color | Datos extra |
|---|---|---|
| Cotización | Coral | — |
| Colaboración | Verde | En qué, enlace |
| Empleo | Morado | Empresa, vacante |
| Contacto | Blanco | — |

### Activarlo (una vez)

En Vercel → **Settings → Environment Variables** (Production y Preview), y luego **Redeploy**:

| Variable | Valor |
|---|---|
| `BREVO_API_KEY` | Brevo → SMTP & API → API Keys |
| `BREVO_SENDER` | Correo remitente verificado en Brevo → Senders |
| `CONTACT_TO` | Correo que recibe (opcional) |
| `SUPABASE_SECRET_KEY` | Supabase → Settings → API Keys → secret. Guarda mensajes y revisa webs |
| `MONITOR_SECRET` | Contraseña larga inventada, la misma de `monitor-cron.sql` |

> Estas claves van **solo** en Vercel. La secreta de Supabase se salta todas las
> reglas: nunca en `script.js`, ni en el repo, ni en un chat.

En Brevo, desactiva **Authorized IPs** si está activa: Vercel cambia de IP.
`RESEND_API_KEY` sigue de respaldo si no hay clave de Brevo.

Después pega `supabase/schema.sql` en el SQL Editor, y
`supabase/monitor-cron.sql` con tu `MONITOR_SECRET` en lugar del marcador.

### Plan B

Si el envío directo falla — sin la clave, sin conexión, en local o con el
servidor caído — la ventana lo dice y ofrece mandarlo con el correo del
visitante, ya escrito:

| Opción | Qué hace |
|---|---|
| **Gmail** | Abre el redactor de Gmail en otra pestaña, con todo escrito |
| **Outlook / Hotmail** | Lo mismo en Outlook web |
| **App de correo del equipo** | `mailto:` para Outlook de escritorio, Correo, Thunderbird… |
| **Copiar el mensaje** | Lo copia con destinatario y asunto, para pegarlo donde quiera |

### Spam y privacidad

- **Campo trampa** invisible (`website`) y un mínimo de 2,5 s entre abrir la
  ventana y enviar: si un bot cae, recibe "ok" y no se manda nada.
- **Mismo origen:** la función solo acepta envíos desde el propio sitio.
- **Freno:** 5 mensajes cada 10 minutos por IP (aproximado: va en memoria).
- **Sin cookies.** No hace falta aviso de cookies. Los mensajes quedan en la
  Bandeja privada (solo el admin los lee). Lo que el sitio guarda en `localStorage` (idioma, sonido,
  posición de ventanas, última copia del escritorio y, solo para ti, la sesión
  del portal) es funcional, no rastreo.

## Legal

Carpeta **Legal** en el escritorio, con cuatro archivos en español e inglés:
*Tratamiento de datos*, *Términos de uso*, *Ejercer mis derechos* (habeas data,
plazos de la Ley 1581 de 2012) y *Marco legal*. El aviso bajo el formulario de
Contacto enlaza a la política: enviar el mensaje es la autorización.

Los textos están en `LEGAL_ITEMS` de `script.js`. Si cambias algo, actualiza
`LEGAL_DATE`. `normalizeConfig()` los añade siempre, aunque la config publicada
sea anterior a ellos.

> Son una base razonable para un portafolio personal en Colombia, no asesoría
> legal. Si el sitio empieza a guardar datos o vender servicios, revísalos con un
> abogado.

## Seguridad

| Capa | Qué hay |
|---|---|
| Claves | `RESEND_API_KEY` solo en Vercel. En el código solo va la clave *publishable* de Supabase, hecha para ser pública. Ningún secreto en el historial de git |
| Base de datos | RLS: todos leen la fila del escritorio; solo los correos de `site_admins` publican. La web anónima no tiene permisos de escritura ni puede llamar `is_site_admin`. El autor se guarda como id, no como correo |
| Portal | Supabase Auth (contraseñas con bcrypt, límites de intentos de Supabase). La comprobación real está en la base de datos, no en la interfaz |
| Formulario | Validación de tipo y tamaño en el servidor, HTML escapado en el correo, campo trampa, tiempo mínimo, mismo origen y 5 envíos / 10 min por IP |
| Navegador | Cabeceras en [`vercel.json`](vercel.json): CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`. HTTPS y HSTS los pone Vercel. Los enlaces solo abren `http`, `https` o `mailto` (`safeUrl()`) |
| Dependencias | Sin npm. `supabase-js` va con versión fija y SRI: si el archivo de jsDelivr cambiara, el navegador no lo ejecuta |

**Si añades un recurso de otro dominio** (una fuente, una API, un script), añádelo a la
`Content-Security-Policy` de `vercel.json` o el navegador lo bloqueará.

**Pendiente en el panel de Supabase:** Authentication → desactivar *Allow new users to
sign up*, y activar *Leaked password protection* si tu plan lo incluye.

## Peso

`script.js` pesa unos 215 KB sin comprimir (la mayor parte son los dibujos de
los iconos en texto), pero Vercel lo sirve con Brotli, que lo reduce mucho. Minificarlo ahorraría poco
más y obligaría a añadir un paso de compilación, así que el código sigue legible
y editable a mano.

## Si editas y no ves el cambio

El navegador guarda `styles.css` y `script.js` en caché, y Live Server recarga
la página pero no siempre vuelve a pedir esos archivos. Por eso llevan un `?v=`
en `index.html`:

```html
<link rel="stylesheet" href="styles.css?v=25" />
<script src="script.js?v=26"></script>
```

**Sube ese número** cuando cambies CSS o JS y no veas el cambio. Alternativa:
`Ctrl+F5`, o DevTools (`Ctrl+Shift+J`) → Network → *Disable cache*.

## Panel como app y avisos push

El panel se instala en la pantalla de inicio (`admin.webmanifest`) y avisa con la app
cerrada de cada mensaje del formulario y de cada web caída o recuperada (`sw.js`,
`api/_push.js`). No usa dependencias: el cifrado y la firma salen del módulo `crypto`.

Necesita en Vercel `VAPID_PUBLIC_KEY` y `VAPID_PRIVATE_KEY`. Genera el par en tu equipo:

```bash
node -e "const c=require('crypto').createECDH('prime256v1');c.generateKeys();console.log('VAPID_PUBLIC_KEY='+c.getPublicKey('base64url'));console.log('VAPID_PRIVATE_KEY='+c.getPrivateKey('base64url'))"
```

La privada nunca va al repositorio. En iPhone y iPad los avisos solo funcionan con el
panel añadido a la pantalla de inicio desde Safari (iOS 16.4 o superior).

## Bloqueo de portales (Legajo)

Cada suscripción tiene una clave. El portal del cliente pregunta su estado al cargar:

```
GET https://andresmadrid.vercel.app/api/estado?key=<clave>
→ { "ok": true, "active": false, "status": "bloqueado", "message": "…", "modules": ["conciliacion"], "paid_until": "2026-12-01" }
```

En el panel, **Suscripciones → detalle → Copiar código para el portal** da el bloque listo para
pegar una vez en el portal. El portal llama `amRevisarSuscripcion({ rol, usuario })` al iniciar
sesión y `amRevisarSuscripcion(null)` al salir. Con el portal bloqueado:

| Quién | Qué ve |
|---|---|
| Rol **monitor** o **admin** | "Falta de pago" a pantalla completa, sin botón de cerrar. Si lo quitan de la página, vuelve |
| **admin_am** | Una advertencia arriba, que se puede cerrar |
| Los demás usuarios | Nada: siguen trabajando |

Los procesos del portal no se detienen. Se revisa cada 5 minutos: al desbloquear, el aviso
se va solo. Si este servidor no contesta, el portal sigue abierto. La respuesta de
`/api/estado` queda en caché 30 segundos. El bloqueo vive en el navegador: frena el uso
normal, no a alguien que sepa de programación.

## Diseño anterior

El portafolio de una sola página sigue en el historial de git, en el commit
`dac7e1a`. Para recuperarlo:
`git checkout dac7e1a -- index.html styles.css script.js`
