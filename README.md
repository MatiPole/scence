# Scence — Landing (React + Vite)

Landing page para **Scence** (artículos de limpieza).

## Requisitos

- Node.js 18+ (recomendado)

## Instalar y correr

```bash
npm install
npm run dev
```

## Configurar links (WhatsApp / Instagram / Maps)

Podés configurar los links por variables de entorno o editando `src/App.jsx`.

### Opción A: `.env` (recomendado)

Creá un archivo `.env` en la raíz del proyecto con:

```bash
VITE_WHATSAPP_URL=https://api.whatsapp.com/send?phone=541130093062&text=Hola%20Scence!!%20Quiero%20hacer%20un%20pedido%2Fconsulta
VITE_INSTAGRAM_URL=https://www.instagram.com/tu_cuenta
VITE_MAPS_URL=https://maps.app.goo.gl/WFJZGbrYPLg3baPv7
VITE_REVIEW_URL=https://g.page/r/CZTbbmuQSo6NEBM/review
VITE_MAPS_EMBED_URL=https://www.google.com/maps/embed?pb=...
```

### Opción B: editar en el código

En `src/App.jsx` podés reemplazar los valores por defecto.

## Logo / favicon

El logo se sirve desde `public/logoscence.png` (también se usa como favicon).

## SEO y dominio

El sitio incluye meta tags, Open Graph, Twitter Card, JSON-LD (LocalBusiness) y `robots.txt` / `sitemap.xml` orientados a SEO.

**Cuando tengas tu URL final**, reemplazá `https://scence.com.ar` en:

- **`index.html`**: `canonical`, `og:url`, `og:image`, `twitter:image` y el bloque `application/ld+json`
- **`public/robots.txt`**: la URL del `Sitemap`
- **`public/sitemap.xml`**: la etiqueta `<loc>` y actualizá `<lastmod>` si cambia el contenido

Revisá también en el JSON-LD del `index.html` que `url`, `image`, `logo`, `address` y `sameAs` coincidan con tu negocio (dirección, Instagram, Maps, etc.).
