# INGESOFTHN — Sitio web

Landing page de **INGESOFTHN**, empresa de ingeniería eléctrica y desarrollo de software. Incluye presentación de servicios, sección corporativa, vista previa de **Simcat**, proceso de trabajo y formulario de contacto.

El proyecto está construido con **React + TypeScript + Vite** y CSS propio, sin frameworks de estilos.

## Requisitos

- Node.js 20.19 o superior
- npm

## Comandos

```bash
npm install     # Instalar dependencias
npm run dev     # Servidor de desarrollo (http://localhost:5173)
npm run build   # Compilar para producción (carpeta dist/)
npm run preview # Previsualizar la compilación
npm run lint    # Revisar el código con Oxlint
```

## Estructura

```text
src/
  components/       Componentes de cada sección
  styles/           Estilos organizados por sección
  App.tsx            Composición de la página
  main.tsx           Punto de entrada y fuentes
  index.css          Importación de todos los estilos
public/
  images/            Fotografías temporales
  favicon.svg        Isotipo de la marca
```

## Personalización

### Contacto

El correo de contacto ya está configurado como **ozelaya@ingesofthn.com**. El teléfono sigue siendo un **marcador de posición**. Revisa estos archivos:

- `src/components/Contact.tsx` — correo y teléfono
- `src/components/Footer.tsx` — correo y teléfono del pie
- `src/components/Navbar.tsx` — correo del menú móvil

Busca `+504 0000-0000` para reemplazarlo por el teléfono real.

El formulario no envía datos a un servidor: al enviarse abre el cliente de correo del visitante mediante `mailto:` con el mensaje precargado. Si más adelante se necesita un backend, se puede sustituir el manejador `handleSubmit` en `Contact.tsx`.

### Contenido

- Servicios eléctricos y de software: `src/components/Services.tsx`
- Información corporativa: `src/components/About.tsx`
- Simcat y su estado beta: `src/components/Simcat.tsx`
- Proceso de trabajo: `src/components/Process.tsx`
- Metadatos y SEO: `index.html`

La vista previa de Simcat (`src/components/SimcatPreview.tsx`) es una **maqueta ilustrativa** construida con HTML/CSS. Los valores y el nombre del proyecto son de ejemplo, no una captura real de la aplicación.

### Imágenes

Las fotografías actuales son **marcadores de posición genéricos de Pexels** (licencia de uso libre de Pexels). Deben reemplazarse por material oficial de INGESOFTHN cuando esté disponible. Para cambiarlas, reemplaza los archivos conservando los nombres, o actualiza las rutas en los componentes:

| Archivo | Uso |
| --- | --- |
| `public/images/hero-engineer.jpg` | Imagen principal del hero |
| `public/images/service-design.jpg` | Tarjeta de diseño eléctrico |
| `public/images/service-networks.jpg` | Tarjeta de redes de distribución |
| `public/images/service-transformers.jpg` | Tarjeta de transformadores |
| `public/images/about-team.jpg` | Sección «Nosotros» |
| `public/images/contact-bg.jpg` | Fondo de la sección de contacto |
| `public/images/og-image.jpg` | Imagen para compartir en redes (1200 × 630) |

Recomendación: usar imágenes horizontales de al menos 1600 px de ancho para los fondos y fotografías verticales para el hero. Optimiza los archivos (JPG/WebP) antes de publicarlos.

La imagen para redes (`og-image.jpg`) es una composición de marca generada para el sitio; puedes reemplazarla por otra de 1200 × 630 px conservando el nombre.

### Antes de publicar

1. Reemplazar `+504 0000-0000` por el teléfono real.
2. Sustituir las fotografías genéricas por material oficial.
3. Actualizar el dominio en `og:image` y `twitter:image` de `index.html` para que sean URLs absolutas (por ejemplo, `https://ingesofthn.com/images/og-image.jpg`).
4. Revisar el texto de Simcat y su estado beta con el equipo.
5. Ejecutar `npm run build` y desplegar la carpeta `dist/` en el hosting elegido.

### Marca y colores

Los colores están definidos como variables CSS en `src/styles/base.css`:

- Amarillo principal: `#e8c526`
- Azul secundario: `#4c86d0`
- Blanco complementario: `#ffffff`
- Fondo oscuro: `#0b1727`

El isotipo se encuentra en `public/favicon.svg` y como componente SVG en `src/components/Logo.tsx`.

## Notas

- El sitio está en español y es responsivo (escritorio, tableta y móvil).
- Respeta `prefers-reduced-motion` para desactivar animaciones.
- Incluye navegación por teclado, enlace para saltar al contenido y etiquetas ARIA en elementos interactivos.
- El año del pie de página se calcula automáticamente.
