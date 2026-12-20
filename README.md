# Prueba técnica Frontend — Giunti Psychometrics

Monorepo con la misma landing de catálogo implementada en dos stacks. Los textos
de la landing están en italiano; la documentación, en español.

## Estructura

- `version-a/` — versión Next.js
- `version-b/` — versión Laravel

## Stack

**Versión A**
- Next.js 16 (App Router)
- TypeScript (strict)
- Tailwind CSS v4
- react-hook-form + zod
- Jest

**Versión B**
- Laravel 13
- Blade
- Stylus (BEM)
- jQuery
- Gulp

## Cómo correr

```bash
# Versión A
cd version-a
npm install
npm run dev        # http://localhost:3000

# Versión B
cd version-b
composer install
npm install
npm run build
php artisan serve  # http://127.0.0.1:8000
```

Detalle de instalación, build y supuestos en cada README:
[`version-a/README.md`](./version-a/README.md) · [`version-b/README.md`](./version-b/README.md)
