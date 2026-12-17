# SOFNIAL · Web corporativa

Web oficial de SOFNIAL: estática, rápida y preparada para crecer.

**Stack:** Vite · HTML · Sass + Bootstrap 5 (solo los módulos necesarios) · JavaScript sin frameworks · Figtree autoalojada.

## Empezar

```bash
npm install
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # genera la web final en dist/
npm run preview   # sirve dist/ para revisarla antes de publicar
```

Requiere Node.js 20.19+ o 22.12+.

## Estructura

```
├─ index.html              Página principal (todas las secciones)
├─ aviso-legal.html        Plantillas legales: completar los campos <mark>
├─ privacidad.html
├─ cookies.html
├─ 404.html
├─ partials/
│  ├─ header.html          Cabecera compartida
│  ├─ footer.html          Pie compartido
│  └─ hero-symbol.svg      Símbolo animado del inicio
├─ public/                 Se copia tal cual a dist/
│  ├─ favicon.svg, favicon-32.png, apple-touch-icon.png, icon-512.png
│  ├─ og-image.png         Imagen al compartir en redes (1200×630)
│  ├─ logo.png             Logo para buscadores (datos estructurados)
│  ├─ robots.txt, sitemap.xml
│  └─ _headers             Cabeceras de seguridad y caché para Cloudflare Pages
├─ src/
│  ├─ assets/brand/        logo.svg, symbol.svg, wordmark.svg (+ versiones -light) y el PNG original
│  ├─ scss/
│  │  ├─ _tokens.scss      Colores, tipografía, radios y espaciados de la marca
│  │  ├─ _bootstrap.scss   Bootstrap configurado con la marca
│  │  └─ main.scss         Estilos de la web, por secciones
│  └─ js/
│     ├─ site.config.js    ⚙ Email, teléfono, redes y envío del formulario
│     ├─ main.js
│     └─ modules/          header.js, contact-details.js, contact-form.js
└─ vite.config.js          Incluye un mini-plugin para los parciales (<!-- @include ... -->)
```

## Antes de publicar

1. **Datos de contacto:** rellena `src/js/site.config.js`. Lo que quede vacío no se muestra.
2. **Formulario:** define `contactEndpoint` (endpoint de Laravel o servicio de formularios). Si solo hay email, el formulario abre el correo del visitante con el mensaje ya preparado.
3. **Textos legales:** completa los campos marcados en `aviso-legal.html` y `privacidad.html` y quita el aviso de plantilla. Conviene que los revise un profesional.
4. **Dominio:** las URLs de SEO usan `https://sofnial.com`. Si el dominio es otro, búscalo y reemplázalo en los `.html`, `public/robots.txt`, `public/sitemap.xml` y `site.config.js`.
5. **Logo:** los SVG se han vectorizado a partir del PNG. Si tenéis el archivo vectorial original, sustituye los archivos de `src/assets/brand/` y `public/favicon.svg` (mismos nombres).

## Contenido editable

- **Proyectos:** en `index.html`, sección `#proyectos`. Para añadir un trabajo real, duplica un `<article class="project">`, sustituye la maqueta por un `<img>` dentro de `.project-shot` y elimina la etiqueta "Ejemplo".
- **Fotos de los fundadores:** sustituye cada `<span class="founder-mark">` por `<img class="founder-photo" src="..." alt="...">`.

## Despliegue recomendado: Cloudflare Pages

El dominio ya está en Cloudflare, así que es la opción más directa (y gratuita para una web estática).

1. Cloudflare → *Workers & Pages* → *Create* → *Pages* → conectar el repositorio de GitHub.
2. Build command: `npm run build` · Output directory: `dist`.
3. Comprueba la web en la URL `*.pages.dev` que te asigna.
4. **Antes de añadir el dominio personalizado, revisa los registros DNS actuales** (sobre todo los de correo: MX, SPF, DKIM). Al añadir el dominio en *Custom domains*, Cloudflare crea un CNAME para el dominio raíz y/o `www`. Si ya existe un registro A/CNAME con ese nombre, Cloudflare lo avisará: decide qué hacer con él antes de sustituirlo.

Los subdominios previstos (`admin.sofnial.com`, `clientes.sofnial.com`) no se ven afectados: se configurarán más adelante, apuntando a AWS o al servidor que se elija.

## Cookies

La web no usa cookies propias ni de terceros: la tipografía se sirve desde el propio dominio y no hay analíticas. Por eso no necesita banner de cookies. Si en el futuro se añade analítica, habrá que incorporar un banner de consentimiento y actualizar `cookies.html`.

## Siguientes fases

- Backend de contacto en Laravel (endpoint para `contactEndpoint`) con envío de correo y guardado en MySQL.
- `admin.sofnial.com`: panel privado (Laravel + React) para clientes y suscripciones.
- Stripe Billing para las cuotas mensuales de hosting y mantenimiento.
- Versión en catalán.
