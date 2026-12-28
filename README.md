# Cuaderno técnico · Asistentes PINECCAT 2030 · PNIEC 2030 · PROENCAT 2050

Un solo repositorio estático (HTML/CSS/JS sin build) con asistentes personales de normativa energética y climática para uso propio:

- **PINECCAT 2030** — Pla Integrat d'Energia i Clima de Catalunya (Generalitat de Catalunya)
- **PNIEC 2030** — Plan Nacional Integrado de Energía y Clima (España / MITECO)
- **PROENCAT 2050** — Prospectiva Energética de Catalunya 2050 (ICAEN)

## Estructura

```
asistentes-pinecat-pniec-proencat/
├── index.html           # Selector de normativas (landing)
├── pinecat.html         # Asistente PINECCAT 2030
├── pniec.html           # Asistente PNIEC 2030
├── proencat.html        # Asistente PROENCAT 2050
├── assets/css/app.css   # Hoja de estilo única (sin fuentes externas)
├── assets/js/core.js    # Componentes compartidos: pestañas, guía, tablas, buscador, casos, cuestionario, checklist, impresión, PWA
├── assets/js/pinecat-{config,engine,data,app}.js   # Asistente PINECCAT 2030
├── assets/js/pniec-{config,engine,data,app}.js     # Asistente PNIEC 2030
├── assets/js/proencat-{config,engine,data,app}.js  # Asistente PROENCAT 2050
├── manifest.webmanifest # PWA
├── sw.js                # Service worker (uso sin conexión en http/https)
├── icons/               # Iconos PWA generados con Pillow
└── README.md
```

## Cómo usarlo

Abre `index.html` directamente en el navegador (funciona también en `file://`). Elige una normativa; cada asistente abre solo su propio espacio de trabajo con pestañas, para no saturar una única página.

Cada asistente incluye:

| Pestaña | Contenido |
|---|---|
| Guía | Normativa explicada por bloques con ejemplos, fórmulas, diagramas SVG y tablas |
| Tablas | Explorador de tablas normativas con filtro por texto y categoría |
| Casos corregidos | Casos prácticos con respuestas numéricas o de selección; reintentos ilimitados y corrección razonada siempre disponible |
| Cuestionario | Test de autoevaluación con explicación y referencia por pregunta; mejor puntuación guardada en el dispositivo |
| Checklist | Lista de comprobación imprimible, guardada en el navegador |
| Buscar | Búsqueda transversal (guía + tablas + casos + cuestionario + checklist), sin acentos, todos los términos |

### Teclado

- `/` abre el buscador global desde cualquier pestaña.
- Flechas izquierda/derecha en la barra de pestañas navegan entre ellas.
- `Imprimir` (o `Ctrl+P`) despliega automáticamente todos los detalles antes de imprimir/guardar PDF.

## Requisitos y dependencias

- **Ninguna dependencia externa.** No hay CDN, ni fuentes web, ni API key, ni cookies.
- Todo se calcula y renderiza en el navegador (client-side).
- Los datos del usuario (checklist, mejor puntuación del cuestionario) se guardan solo en `localStorage` de tu navegador.

## Publicación gratuita

Es un sitio estático. Puedes publicarlo gratis en:

1. **GitHub Pages** (recomendado): sube el repositorio y activa Pages en la configuración.
2. **Cloudflare Pages**: despliegue continuo desde GitHub.
3. **Netlify** o **Vercel**: arrastra la carpeta o conecta el repositorio.
4. Cualquier hosting estático: solo hay que subir los archivos.

No hay build ni backend.

## Origen de los datos y alcance

- **PINECCAT 2030:** Pla Integrat d'Energia i Clima de Catalunya (Generalitat de Catalunya, ICAEN/OCCC), horizonte 2030.
- **PNIEC 2030:** Plan Nacional Integrado de Energía y Clima 2023-2030 (MITECO, Ministerio para la Transición Ecológica y el Reto Demográfico).
- **PROENCAT 2050:** Prospectiva Energética de Catalunya 2050 (ICAEN, Institut Català d'Energia), abril 2023.

Este asistente es una herramienta de apoyo personal y didáctico. **No sustituye** al proyecto, memoria o certificado firmado por técnico competente, ni a la interpretación de la Administración competente. Verifica siempre el texto consolidado vigente.

## Desarrollo

Validación de sintaxis JS:

```bash
node --check assets/js/core.js
node --check assets/js/pinecat-*.js
node --check assets/js/pniec-*.js
node --check assets/js/proencat-*.js
```

Servidor local para pruebas (el service worker solo corre en http/https):

```bash
python3 -m http.server 8000
# Abrir http://localhost:8000
```

Los iconos PWA se generaron con Pillow (PIL) desde este repositorio; no requieren fuente externa.
