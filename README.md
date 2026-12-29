# Web Corporativa — Holding Empresarial (`ift/`)

Proyecto desarrollado exclusivamente con **HTML5, CSS3 y JavaScript Vanilla**, con identidad visual **Negro Carbón Metálico**, listo para publicarse en cualquier hosting convencional bajo el subdirectorio `/ift/`.

## Estructura del proyecto

```
ift/
├── index.html                    # Página principal (Inicio)
├── nosotros/index.html           # Página institucional (Nosotros)
├── negocios/
│   ├── index.html                # Portafolio filtrable de empresas
│   └── plantilla-filial.html     # Plantilla reutilizable vía ?slug=
├── contacto/index.html           # Contacto y formulario validado
├── mapa-del-sitio/index.html     # Mapa de navegación visible
├── css/
│   ├── variables.css             # Variables de color, tipografía y radios
│   ├── styles.css                # Base, layout y profundidad metálica
│   ├── components.css            # Header, dropdowns, tarjetas, footer, forms
│   ├── responsive.css            # Tablets, móvil y menú hamburguesa
│   └── animations.css            # Scroll reveal y prefers-reduced-motion
├── js/
│   ├── data/configuracion.js     # Nombre, contacto, redes, indicadores y form
│   ├── data/empresas.js          # Fuente única de verdad de filiales
│   ├── navigation.js             # Menús desplegables, móvil y ruta activa
│   ├── render-empresas.js        # Renderizado dinámico seguro (sin innerHTML)
│   ├── contact.js                # Validación + integración real configurable
│   └── main.js                   # Inicialización, año automático y reveal
├── assets/
│   ├── img/                      # Hero y fotografía institucional
│   └── logos/                    # Logotipos SVG de filiales demo
├── sitemap.xml
└── robots.txt
```

## Cómo ejecutar localmente

Podés abrir un servidor HTTP local dentro de la carpeta `ift/`:

```bash
# Con Python 3
python3 -m http.server 8000
# Luego visitá http://localhost:8000/
```

## Personalización rápida

1. **Colores y tipografía**: editá `css/variables.css`.
2. **Datos del holding, contacto y formulario**: editá `js/data/configuracion.js`.
   - Para activar el envío real del formulario, colocá tu endpoint (Formspree, API propia, script PHP, etc.) en `formulario.endpoint`. Mientras esté vacío, el formulario valida los campos pero **no simula un envío exitoso**.
3. **Agregar una nueva empresa filial**: añadí un nuevo objeto a `window.IFT_EMPRESAS` en `js/data/empresas.js` con su `slug`, `nombre`, `area`, `logo` y `servicios`. Automáticamente aparecerá en:
   - Menú desplegable *Áreas de negocios*.
   - Cuadrícula de Inicio, Nosotros y `/negocios/`.
   - Listado del footer y mapa del sitio.
   - Página de detalle `negocios/plantilla-filial.html?slug=tu-slug`.

## URLs amigables y `sitemaps.xhtml`

- Este proyecto usa `negocios/plantilla-filial.html?slug=...` para que funcione **sin configuración de servidor** en cualquier hosting compartido.
- Si deseás URLs limpias (`/ift/negocios/mi-filial/`), agregá en `ift/.htaccess` (Apache):
  ```apache
  RewriteEngine On
  RewriteBase /ift/
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^negocios/([^/]+)/?$ negocios/plantilla-filial.html?slug=$1 [L,QSA]
  ```
- Sobre `https://midominio.com.py/ift/sitemaps.xhtml`: si es un archivo preexistente de tu servidor/CMS, no lo elimines; mantenelo separado de `sitemap.xml` (orientado a motores de búsqueda) y de `/ift/mapa-del-sitio/` (orientado a usuarios).
- No olvides reemplazar `midominio.com.py` en `sitemap.xml` y `robots.txt` por el dominio definitivo y añadir URLs físicas de filiales únicamente si creás archivos estáticos o rewrites reales.
