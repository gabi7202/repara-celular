# repara-celular

Sitio web de **ReparaCel Tapachula** en [reparaciondecelulares.vercel.app](https://reparaciondecelulares.vercel.app/), el dominio que antes ocupaba la web de TapaTech Tapachula.

El proyecto Astro vive en [`sitio-reparacion/`](sitio-reparacion/), que es el **Root Directory** configurado en Vercel. La web anterior permanece en los commits previos y en la rama de respaldo `respaldo/tapatech-2026-12`.

## Desarrollo

```bash
cd sitio-reparacion
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview
npm run lint
```

Consulta [sitio-reparacion/README.md](sitio-reparacion/README.md) para rutas, cat?logo, SEO, redirecciones y despliegue.

## Estructura

- `sitio-reparacion/` ? landing Astro (Root Directory de Vercel; se conserva el nombre de la carpeta para no cambiar el proyecto de Vercel)
- `.gitignore` ? dependencias, artefactos de build, `.vercel` y variables de entorno
