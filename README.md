# Web · Inventa y Conecta

Sitio web (Astro, estático) para Inventa y Conecta. Multi-página, bilingüe (ES/EN), con simulador interactivo.

## Requisitos
- Node.js 20+ (probado con v26)
- npm

## Desarrollo
```bash
npm install
npm run dev
```
Abrir http://localhost:4321

## Build / preview
```bash
npm run build
npm run preview
```

## Despliegue
- **Vercel**: importar el repo/carpeta `03_desarrollo_digital/web`, framework Astro (auto). Build: `npm run build`, output: `dist`.
- **GitHub Pages**: usar una acción que ejecute `npm ci && npm run build` y publique `dist/` (o Vercel conectado al repo).

## Estructura
- `src/pages/` — páginas ES (`/`, `/jovenes/`, `/tecnologia/`, `/recursos/`, `/proyecto/`, `/contacto/`, `/privacidad/`)
- `src/pages/en/` — versión en inglés (mismas rutas bajo `/en/`)
- `src/components/` — Header, Footer
- `src/layouts/Base.astro` — layout base (fuentes, meta, reveal)
- `src/styles/global.css` — estilos y paleta de marca
- `src/i18n/site.ts` — datos del sitio (contacto, estado)
- `public/logos/` — logos

## Notas
- Oferta marcada como **en preparación** (sin fechas/precios hasta confirmación).
- Contacto diferenciado Jóvenes/Adultos (mismo email/teléfono, asunto distinto).
- Simulador usable sin cuenta; la cuenta/guardado queda pendiente de conectar a **Neon** (solo datos mínimos).
- Sin cookies de seguimiento ni analítica en esta versión. Fuentes desde Google Fonts.
