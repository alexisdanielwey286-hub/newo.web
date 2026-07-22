# Newo Web Studio

Landing page de **Newo Web Studio**, un estudio de diseño y desarrollo web (CDMX, atención remota a toda Latinoamérica). Sitio 100% estático, sin frameworks ni build tools: HTML, CSS y JavaScript puro.

## Vista previa

Sitio de una sola página con: hero animado, servicios, stack técnico (tarjetas flip), beneficios, portafolio, promociones, precios, testimonios, FAQ y formulario de contacto.

## Estructura del proyecto

```
newoweb-site/
├── index.html        # Toda la maquetación y el contenido del sitio
├── css/
│   └── styles.css    # Estilos, tokens de diseño y responsive
├── js/
│   └── script.js      # Interacciones: intro, menú, laptop 3D, FAQ, countdown, formulario
├── robots.txt
├── sitemap.xml
└── README.md
```

## Tecnologías

- HTML5 semántico
- CSS3 (Grid, Flexbox, custom properties, animaciones)
- JavaScript vanilla (sin dependencias)
- Google Fonts: Inter y Poppins

No requiere `npm install` ni proceso de build: es HTML/CSS/JS plano.

## Cómo ejecutar el proyecto localmente

Abrir directamente `index.html` en el navegador ya funciona, pero para evitar restricciones de CORS/rutas relativas se recomienda servirlo con un servidor local:

```bash
# Con Python
python -m http.server 8080

# O con Node (npx, sin instalar nada)
npx serve .
```

Luego visita `http://localhost:8080`.

## Optimizaciones aplicadas

- **SEO**: meta `description`, `canonical`, Open Graph y Twitter Cards, datos estructurados JSON-LD (`ProfessionalService`), `robots.txt` y `sitemap.xml`.
- **Rendimiento**: sin imágenes externas (todo el portafolio y las ilustraciones son SVG/CSS), `script.js` cargado al final del `<body>` (no bloquea el render), fuentes con `display=swap` y `preconnect` a Google Fonts.
- **Ahorro de batería/CPU**: la animación 3D de la laptop del hero se pausa automáticamente (via `IntersectionObserver`) cuando esa sección sale de la pantalla, en lugar de seguir corriendo en segundo plano.
- **Accesibilidad**: `prefers-reduced-motion` respetado, `:focus-visible` visible, etiquetas `aria-*` en el menú, acordeón de FAQ y botón de saltar intro.

### Pendientes recomendados antes de publicar

- [ ] Reemplazar `https://newoweb.studio/` en `index.html`, `robots.txt` y `sitemap.xml` por el dominio real si es distinto.
- [ ] Agregar una imagen `assets/og-image.jpg` (1200×630px) para que las tarjetas de Open Graph/Twitter se vean bien al compartir el link.
- [ ] Minificar `css/styles.css` y `js/script.js` en el servidor de producción (o con una acción de GitHub) para producción.
- [ ] Conectar el formulario de contacto a un backend/servicio (actualmente abre el cliente de correo del usuario vía `mailto:`).

## Despliegue en GitHub Pages

1. Sube el repositorio a GitHub.
2. En **Settings → Pages**, selecciona la rama `main` y la carpeta `/ (root)`.
3. El sitio quedará disponible en `https://<usuario>.github.io/<repositorio>/` (o en tu dominio propio si configuras un CNAME).

## Licencia

Todos los derechos reservados © Newo Web Studio.

## Contacto

- Correo: newoweb.studio@gmail.com
- WhatsApp: +52 55 4053 9656
- Instagram: [@newostudio.web](https://instagram.com/newostudio.web)
- Facebook: [NewoStudioWeb](https://facebook.com/NewoStudioWeb)
