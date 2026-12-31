# ReparaCel Tapachula · Landing de reparación de iPhone por modelo

Sitio estático generado con **Astro** para **ReparaCel Tapachula**, enfocado en reparación de celulares en Tapachula. Incluye un catálogo de iPhone por modelo y seis páginas SEO independientes para colonias prioritarias, además de un beneficio GRATIS de recolección y entrega en esas zonas.

- **iPhone primero, Android incluido:** el catálogo con precios es solo de iPhone; los celulares Android (Samsung, Motorola, Xiaomi y otras marcas) se cotizan por WhatsApp para no dejar fuera ese mercado.
- **WhatsApp:** +52 983 406 6176 (`wa.me/529834066176`). Las respuestas en WhatsApp las genera un agente de IA; si necesitas un humano, escribe «soporte».
- **Posicionamiento:** ReparaCel — Reparación coordinada, donde estés. La propuesta prioriza comodidad, recogida y devolución programadas, atención a visitantes en hoteles y recogida gratuita en seis colonias prioritarias. No competir por precio frente a talleres en plazas.
- **Ubicación:** Tapachula, Chiapas · lunes a domingo de 9:00 a 19:30

## Recuperación de cotizaciones incompletas

El flujo es similar a un carrito abandonado, adaptado al catálogo de reparación:

1. En una ficha de iPhone se registra localmente el modelo, servicio y opción consultada.
2. Tras 12 segundos de interés en un servicio, se presenta un modal central de seguimiento.
3. El visitante introduce su correo y acepta recibir un solo recordatorio. Al guardar, el navegador pregunta si autoriza Push; tanto permitir como denegar continúa con la misma programación de correo.
4. La API del mismo dominio guarda la solicitud y el consentimiento en Upstash Redis. Upstash QStash programa la entrega para 30 minutos después, sin depender de que la pestaña permanezca abierta.
5. La función serverless envía un correo transaccional mediante Resend y, si existe una suscripción Push autorizada, también una notificación del navegador.
6. Al abrir WhatsApp se cancela el seguimiento pendiente. El correo incluye un enlace firmado para cancelar el recordatorio.

**No se fuerza el permiso del navegador:** si el visitante lo deniega, no es posible crear una suscripción Push ni enviarle Push por encima de la decisión del sistema operativo/navegador. La misma acción de recuperación por correo se mantiene tanto si el visitante permite como si deniega el permiso. Si el navegador ya había concedido Push previamente, se reutiliza esa autorización.

### Funciones serverless

- `api/recovery.ts`: recibe el consentimiento, limita solicitudes abusivas, persiste la selección y publica el trabajo diferido.
- `api/recovery-send.ts`: verifica la firma interna de la tarea, comprueba el estado y envía correo y Push de forma idempotente.
- `api/recovery-unsubscribe.ts`: cancela el recordatorio con un enlace firmado.
- `api/recovery-config.ts`: expone solamente la clave pública VAPID.
- `api/_shared.ts` y `api/_webpush.ts`: utilidades privadas para Redis, firmas y cifrado Web Push.

### Variables de entorno necesarias

Copia `.env.example` como referencia y configura los valores como variables **Production** en el proyecto Vercel correcto:

- `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`: almacenamiento persistente.
- `QSTASH_TOKEN`: cola de mensajes diferidos.
- `RECOVERY_WEBHOOK_SECRET`: secreto aleatorio de al menos 32 bytes para firmar trabajos y enlaces de baja.
- `RESEND_API_KEY` y `RECOVERY_FROM_EMAIL`: envío de correo. La dirección remitente debe pertenecer a un dominio verificado en Resend.
- `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` y `VAPID_SUBJECT`: entrega Web Push. La clave privada permanece solamente en servidor.
- `RECOVERY_SITE_URL`: URL de producción para generar enlaces de seguimiento.

Los registros de recuperación tienen retención de 90 días en Redis. Se guarda solo el dato necesario para el recordatorio solicitado; no se usa para campañas. Cada correo incorpora una opción para cancelar el seguimiento. No se debe desplegar con secretos en archivos del repositorio.

**Estado de infraestructura:** el código de las funciones ya está en el repositorio. La entrega real queda pendiente hasta conectar Redis, QStash, Resend, VAPID y las variables de entorno en el proyecto Vercel propietario. Sin esas credenciales, la API devuelve un aviso y no finge que el recordatorio quedó programado.

## Stack

- [Astro 7](https://astro.build/) con salida estática (`trailingSlash: 'always'`) y una página HTML por ruta
- [React 19](https://react.dev/) solo como **islas** (`@astrojs/react`) para buscador, acordeones y preguntas frecuentes
- [Tailwind CSS v4](https://tailwindcss.com/) mediante `@tailwindcss/vite` (configuración por CSS en `src/index.css`)
- `lucide-react` para iconografía
- [`@astrojs/sitemap`](https://docs.astro.build/en/guides/integrations-guide/sitemap/) para `sitemap-index.xml` y `sitemap-0.xml`
- Navegación multipágina con enlaces nativos `<a href>`; microtransiciones CSS, API serverless de recuperación y notificaciones Push con permiso explícito
- Fuentes: Bricolage Grotesque (títulos) y Plus Jakarta Sans (texto) vía Google Fonts
- **Node.js:** `>=22.23.4` (probado con Node 24; ver `.nvmrc`)

## Comandos

```bash
npm install        # instalar dependencias
npm run dev        # servidor de desarrollo (http://localhost:4321)
npm run build      # generar el sitio estático en dist/ (41 páginas: 40 indexables y la 404)
npm run preview    # servir dist/ localmente (http://localhost:4321)
npm run lint       # verificar tipos de los .tsx/.ts (tsc --noEmit)
```

`npm run lint` no revisa archivos `.astro`; `npm run build` valida rutas, imports y la generación de todas las páginas.

## Rutas y slugs para SEO

| Ruta | Contenido | JavaScript que hidrata |
| --- | --- | --- |
| `/` | Hero + catálogo `#modelos` + Android `#android` + cómo funciona `#como-funciona` + ventaja digital `#digital` (`#recoleccion`) + confianza + preguntas `#preguntas` + contacto `#contacto` | `CatalogSection` (`client:load`) y `FaqSection` (`client:visible`) |
| `/servicio-recoleccion-cerca-de-ti/` | Índice de las colonias prioritarias y botón para consultar otras |
| `/reparacion-de-celulares-<colonia>/` | Página SEO estática, única por colonia, con CTA de WhatsApp personalizado |
| `/reparacion-iphone/` | Directorio con los 31 modelos, servicios y CTA de WhatsApp | Ninguno (HTML estático) |
| `/reparacion-iphone/<slug>/` | Ficha del modelo con 10 servicios, acordeones, precios/«A cotizar» y CTAs de WhatsApp | `ModelPage` (`client:load`) |
| Cualquier otra ruta | Página 404 con acceso al catálogo (`noindex, follow`, sin canonical, HTTP 404) | Ninguno |

### Cómo funcionan los slugs

- En `src/lib/catalog.ts`, `MODEL_SEEDS` define para cada iPhone un `slug` estable y legible **sin el prefijo redundante `iphone-`**: `14-pro`, `17-pro-max`, `16e`, `xr`, `se`, etc.
- `modelPath(model)` arma la ruta `/reparacion-iphone/<slug>/` (constante `IPHONE_HUB_PATH = '/reparacion-iphone/'`).
- `src/pages/reparacion-iphone/[modelo].astro` usa `getStaticPaths()` sobre `MODELS`: en el build se escribe un `dist/reparacion-iphone/<slug>/index.html` por modelo, con su título, descripción, canonical y JSON-LD propios. No hay rutas dinámicas en el servidor.
- La portada y el directorio enlazan a cada ficha con `<a href>` nativo; cada ficha tiene migas de pan (Inicio → Reparación de iPhone → Modelo) y enlace de vuelta al catálogo.
- **Agregar un modelo:** añade su semilla a `MODEL_SEEDS` (con imagen en `src/assets/images/iphone-models/` y, si tiene precios, sus filas en `src/data/iphone-catalog.json`) y ejecuta `npm run build`. Se generan automáticamente su página, tarjeta en portada y directorio, enlaces y entrada en el sitemap.
- **Cambiar un slug:** requiere actualizar `MODEL_SEEDS` y añadir una redirección 301 en `vercel.json` para no perder URLs indexadas.
- **URLs antiguas de la SPA anterior:** `vercel.json` redirige con 301 `/iphone/iphone-<slug>/` → `/reparacion-iphone/<slug>/` (31 reglas) y `/iphone/:path*/` → `/reparacion-iphone/` (catch-all con barra final). Las peticiones sin barra final las normaliza Vercel con 308 antes de aplicar el 301.
- **URLs de la web anterior (TapaTech):** el dominio `https://reparaciondecelulares.vercel.app` se reutiliza para esta landing. `vercel.json` añade 301 desde las URLs indexadas y páginas públicas de la web anterior (`/reparacion-iphone-tapachula/`, `/cambio-pantalla-celular-tapachula/`, `/reparacion-samsung-tapachula/`, `/blog/...`, `/nosotros`, `/privacidad`, `/terminos`, etc.) hacia la home, el directorio o sus secciones `#android`, `#digital` y `#preguntas`; `/sitemap.xml` redirige al nuevo `/sitemap-index.xml`. Las URLs del blog sin regla específica caen en `/blog/:path*/` → `/`. En total son 64 redirecciones 301.
- **Service worker anterior:** `public/sw.js` es un script de limpieza; si un visitante tenía registrado el service worker de TapaTech, al volver al dominio borra las cachés, se desregistra y recarga la pestaña. La landing Astro no registra ningún service worker.

## Estructura

```
astro.config.mjs            site (https://reparaciondecelulares.vercel.app), trailingSlash, react(), sitemap(), Tailwind como plugin de Vite
vercel.json                 framework astro, trailingSlash, cabeceras de seguridad y 64 redirecciones 301
tsconfig.json               configuración TypeScript para Astro/React
.gitignore, .gitattributes, .editorconfig, .nvmrc   Higiene del repo y versión de Node
public/
  logo-reparacel.png        Logo e icono (192×192)
  og-reparacel-tapachula.jpg  Imagen Open Graph/Twitter (1200×630)
  robots.txt                Allow total + Sitemap: /sitemap-index.xml
  llms.txt                  Resumen para asistentes de IA: identidad, rutas, catálogo, precios y guía
  sw.js                     Limpieza del service worker de la web anterior (TapaTech)
  notifications-sw.js       Notificaciones locales consentidas; alcance /notifications/
scripts/                    Mantenimiento opcional (no se usa en el build)
  extract-catalog.py        Regenera src/data/iphone-catalog.json desde el proyecto original
  prepare-assets.py         Recorta y optimiza imágenes de modelos, hero y logo
src/
  pages/
    index.astro             Home: secciones estáticas + islas CatalogSection y FaqSection
    servicio-recoleccion-cerca-de-ti/
      index.astro           Índice local de colonias prioritarias
    [slug].astro            Una página SEO independiente por colonia
    reparacion-iphone/
      index.astro           Directorio de modelos (CollectionPage + ItemList)
      [modelo].astro        Una página por modelo (getStaticPaths sobre MODELS)
    404.astro               Página 404 estática
  layouts/
    BaseLayout.astro        <head> SEO/OG/Twitter/canonical/JSON-LD, cabecera, footer, scripts de scroll y reveal
  views/
    HomeSections.tsx        Hero, HowItWorks, DigitalSection, TrustSection, CtaBanner (HTML estático)
    ModelPage.tsx           Ficha interactiva del modelo (isla que recibe { slug })
    NotFoundPage.tsx        Contenido del 404
    ModelHubGrid.tsx        Cuadrícula estática de 31 tarjetas del directorio
    HubHighlights.tsx       Tarjetas informativas del directorio
  components/
    Header, Footer, Brand, FloatingWhatsApp
    CatalogSection.tsx      Buscador, filtros por serie y estado vacío (isla)
    ModelCard.tsx           Tarjeta de modelo
    ServiceAccordion.tsx    Acordeón de servicio con opciones/radios y CTA
    FaqSection.tsx          Acordeón de preguntas (isla client:visible)
    AndroidBand.tsx         Banda de cotización Android
    Reveal.tsx              Animación de aparición (sin hooks, compatible sin JS)
    icons.tsx               Icono de WhatsApp
  data/
    faqs.ts                 Fuente única de las 10 preguntas (UI + FAQPage JSON-LD)
    iphone-catalog.json     Catálogo extraído (solo iPhone)
  lib/
    catalog.ts              Modelos, slugs, servicios/precios, filtros, SITE y mensajes de WhatsApp
    seo.ts                  Títulos, descripciones y JSON-LD calculados en el build
    format.ts               formatMxn, formatHours, normalizeText, cx
  index.css                 Tailwind v4, animaciones, reveal y scroll suave
  assets/images/            Imágenes WebP del hero y de los modelos
```

## Datos, servicios y precios

- El catálogo está en `src/data/iphone-catalog.json` y proviene de `reparacel-tapachula/data/store.json` (proyecto original, **no se modifica**).
- Solo se incluyen registros de iPhone (se descartan otras marcas) y el JSON conserva únicamente los campos que usa el sitio (tarifas y los ajustes de nombre y WhatsApp).
- **31 modelos:** 26 incluyen tarifas de otros servicios del catálogo; iPhone 18 Pro, 17e, 16e, XR y SE no tienen esas tarifas generales publicadas. La reprogramación sí tiene precio fijo publicado en los 31 modelos.
- **Servicios por modelo (10):** pantalla, batería, tapa trasera, centro de carga, problemas de señal, daño por humedad, **reparación de tarjeta lógica**, **liberación para usar con otra compañía**, configuración de SIM/eSIM y reprogramación de pieza. La reprogramación tiene un precio fijo por generación: $500 MXN antes de iPhone 15 y $1,000 MXN desde iPhone 15. La tapa trasera cuesta $1,100 MXN en iPhone 11, 12 y 13, incluidos los modelos Pro; $1,300 MXN en iPhone 11, 12 y 13 Pro Max; $1,500 MXN en iPhone 14, 15 y 16; $1,600 MXN en sus variantes Plus y Pro; y $1,700 MXN en los Pro Max de iPhone 14 en adelante.
- No se inventan precios: los servicios sin tarifa publicada muestran «A cotizar» o «Diagnóstico previo». La **reparación de tarjeta lógica** requiere identificar la causa; la **liberación** solo requiere comprobar la compatibilidad del modelo y del bloqueo de operador. La tapa trasera tiene tarifa fija de $1,100 MXN para iPhone 11, 12 y 13 y sus modelos Pro, de $1,300 MXN para sus modelos Pro Max, además de las tarifas publicadas para iPhone 14, 15 y 16; los demás modelos siguen a cotizar.
- **Diagnóstico técnico avanzado:** se aplica solo cuando una falla de tarjeta lógica, señal o humedad necesita pruebas técnicas profundas o desmontaje. Puede costar entre **$250 y $500 MXN**, según complejidad. El cliente conoce el importe y autoriza antes de comenzar; si autoriza la reparación con ReparaCel, el diagnóstico se descuenta del total. La liberación de operador no requiere este diagnóstico: se cotiza tras comprobar compatibilidad.
- **Android:** no se publican modelos ni precios; la sección `#android`, el buscador del catálogo (si la búsqueda parece de Android) y el directorio invitan a cotizar por WhatsApp con `androidMessage()`. El catálogo fuente solo tiene 4 registros Android (Samsung Galaxy A54 y S23, Motorola Moto G84, Xiaomi Redmi Note 13) y se descartan al extraer, por eso no se muestran tarifas.
- **Recolección y entrega GRATIS:** seis páginas SEO locales iniciales para Los Laureles 2, San José El Edén, Calcáneo Beltrán, Indeco Cebadilla, 16 de Septiembre y Flora Habitacional. En estas zonas el equipo recoge el celular y lo devuelve una vez reparado sin costo de traslado; el día y horario se coordinan por WhatsApp. La publicación no implica que exista una sucursal en cada colonia.
- **Mensajes de WhatsApp:** `serviceQuoteMessage()` prepara el texto según el modelo, servicio, opción de pieza y síntoma elegido. La liberación usa un mensaje específico con compañía de origen y compañía deseada, sin selector de fallas ni aviso de diagnóstico técnico. `generalMessage()`, `androidMessage()` y `pickupMessage()` mantienen mensajes guiados para otras entradas.
- **Agente de IA:** el aviso «Las respuestas en WhatsApp son generadas por un agente de IA. Si necesitas un humano, escribe «soporte».» vive en `WHATSAPP_AI_NOTE` y se muestra en hero, banda Android, FAQ, CTA final, ficha de modelo y footer.

### Regenerar catálogo e imágenes (opcional)

Estos scripts son mantenimiento opcional: el sitio se construye y despliega sin ejecutarlos. Requieren Python 3 con Pillow y acceso a la carpeta hermana `reparacel-tapachula` (o definir `REPARACEL_SOURCE` con otra ruta; en este repo el proyecto vive dentro de `sitio-reparacion/`, así que la ruta por defecto sería `<repo>/reparacel-tapachula`).

```bash
python scripts/extract-catalog.py   # vuelve a extraer precios y ajustes
python scripts/prepare-assets.py    # vuelve a recortar imágenes, logo y hero
```

- `extract-catalog.py` fuerza `phoneWhatsapp` a `"9834066176"` y escribe solo los campos que consume el sitio. Si cambia el número, actualiza esa constante en el script y regenera `iphone-catalog.json`: `WA_PHONE`, la etiqueta del footer, los enlaces `wa.me` y el `telephone` del JSON-LD se derivan de `settings.phoneWhatsapp` en `src/lib/catalog.ts`. Actualiza también el número en `public/llms.txt`.
- `prepare-assets.py` genera las imágenes WebP de los modelos, el hero rojo y el logo PNG cuadrado de 192×192. La imagen Open Graph (`public/og-reparacel-tapachula.jpg`, 1200×630) se captura aparte desde el hero de la home; si cambia el hero, vuelve a generarla a JPEG 1200×630.
- `public/llms.txt` no se genera automáticamente: si cambian los modelos, los precios «desde», los servicios o las políticas, actualiza sus cifras y listados para que coincidan con el catálogo y el JSON-LD.
- Las imágenes de modelos se importan con `import.meta.glob(..., { eager: true, query: '?url' })`, así que Astro las optimiza y les asigna hash en el build. Solo deben existir en `src/assets/images/iphone-models/` las imágenes referenciadas en `MODEL_SEEDS`.

## SEO y datos estructurados

Todo se calcula en el build (`src/lib/seo.ts` + `BaseLayout.astro`) y queda escrito en el HTML estático; Google no necesita ejecutar JavaScript para leer títulos, precios, servicios ni JSON-LD.

- **Home:** `<title>` «Reparación de iPhone en Tapachula | Precios claros · ReparaCel», H1 «Reparación de iPhone en Tapachula.», descripción, canonical, Open Graph/Twitter y JSON-LD `LocalBusiness` (con ofertas de reparación de iPhone, reparación de Android por WhatsApp y recolección opcional) + `FAQPage` generado desde las mismas 10 preguntas visibles de `src/data/faqs.ts`.
- **Directorio `/reparacion-iphone/`:** canonical propio, `CollectionPage` con `ItemList` de los 31 modelos y `BreadcrumbList`. Sin islas React.
- **Fichas de modelo:** H1 «Reparación de iPhone <Modelo>», `<title>` «Reparación de iPhone <Modelo> en Tapachula · ReparaCel», canonical, `Service` con `Offer`s solo para los precios publicados (MXN, `InStock`/`InStoreOnly` y URL al servicio) y `BreadcrumbList` (Inicio → Reparación de iPhone → Modelo). Los modelos sin precios no emiten `offers`.
- **404:** `noindex, follow`, sin canonical y sin JSON-LD.
- **Sitemap:** `@astrojs/sitemap` genera en `dist/` `sitemap-index.xml` y `sitemap-0.xml` con las 33 URLs indexables (home, directorio y 31 modelos; excluye la 404). `public/robots.txt` apunta a `https://reparaciondecelulares.vercel.app/sitemap-index.xml`.
- **Asistentes de IA:** `public/llms.txt` se copia a `dist/llms.txt` y se sirve en `https://reparaciondecelulares.vercel.app/llms.txt`. Resume la identidad y datos del negocio, las rutas, el catálogo de 31 modelos con sus precios «desde», el servicio de Liberación a cotizar, Android, recolección opcional, confianza y una guía para asistentes; no se incluye en el sitemap.
- **Enlazado interno:** navegación del header, tarjetas de la home y del directorio, migas de pan y enlaces de vuelta al catálogo; cada modelo tiene URL descriptiva con su nombre.
- **Rendimiento y accesibilidad:** las secciones estáticas son HTML puro; el JavaScript de React se descarga solo para las islas (`CatalogSection`, `FaqSection`, `ModelPage`). Las animaciones `Reveal` requieren `.js` en `<html>`, por lo que sin JavaScript todo el contenido se ve; el enlace «Saltar al contenido» y el acordeón usan atributos ARIA, `inert` y foco nativo.

## Despliegue en Vercel

El proyecto de Vercel es **`repara-celular`** (equipo de `gabi7202`) y publica en el dominio reutilizado **`https://reparaciondecelulares.vercel.app`**. Su **Root Directory** es `sitio-reparacion/`, la carpeta donde vive este proyecto Astro dentro del repositorio; por eso no hay que mover el proyecto a la raíz del repo ni cambiar la configuración de Vercel.

1. En Vercel, el proyecto debe tener **Root Directory = `sitio-reparacion`**, framework **Astro**, build `npm run build` y salida `dist` (se toma de `sitio-reparacion/vercel.json` y `package.json`; Node 24 vía `.nvmrc` y `engines`).
2. En **Settings → Domains**, `reparaciondecelulares.vercel.app` debe ser el dominio principal (sin redirect) y `reparocelulares.vercel.app` redirige con 308 hacia él. El dominio alterno no debe quedar como principal ni redirigir el dominio canónico hacia él.
3. `vercel.json` fija `framework: "astro"`, `trailingSlash: true`, cabeceras de seguridad y las redirecciones 301 de las URLs antiguas (SPA de ReparaCel y web anterior TapaTech). No hay rewrite de SPA.
4. **Si cambia el dominio**, actualiza `site` en `astro.config.mjs` (sitemap y build), `SITE.url` en `src/lib/catalog.ts` (canonical, Open Graph y JSON-LD), el `Sitemap:` de `public/robots.txt` y las URLs absolutas de `public/llms.txt`, y vuelve a ejecutar `npm run build`.

## Repositorio

Este proyecto vive en [`gabi7202/repara-celular`](https://github.com/gabi7202/repara-celular), dentro de la carpeta **`sitio-reparacion/`** (el Root Directory de Vercel), en la rama `main`. Sustituyó a la web anterior de TapaTech Tapachula en diciembre de 2026; el contenido viejo permanece en el historial de git y en la rama de respaldo `respaldo/tapatech-2026-12`.

```bash
git clone https://github.com/gabi7202/repara-celular.git
cd repara-celular/sitio-reparacion
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

- `main` es la rama de producción: cada push a `main` que incluya cambios en `sitio-reparacion/` despliega en Vercel.
- Los scripts de `scripts/` son mantenimiento opcional y no se ejecutan en el build ni en Vercel. En este repo, `REPARACEL_SOURCE` debe apuntar a la carpeta del proyecto original (`C:\Users\Casa\Projects\reparacel-tapachula` en esta máquina) si quieres regenerar catálogo o imágenes.
- `.gitignore` excluye `node_modules/`, `dist/`, `.astro/`, `.vercel/` y variables de entorno; no hay secretos en el repositorio.

## Notas

- El desarrollo original vive en `C:\Users\Casa\Projects\reparacel-iphone-modelos` y no modifica `reparacel-tapachula`.
- La dirección exacta del local no está publicada en el origen: el sitio enlaza «Ver ubicación» al mapa de Google Maps y muestra «Tapachula, Chiapas».
- `node_modules/`, `dist/` y `.astro/` no forman parte del repositorio; se regeneran con `npm install` y `npm run build`.
