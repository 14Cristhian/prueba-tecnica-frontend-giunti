# Giunti Psychometrics — Versión B (Laravel)

Misma landing de catálogo de la Versión A, implementada con el stack solicitado:
**Laravel + Blade + Stylus + jQuery + Gulp**. Ambas versiones se ven
esencialmente iguales; cambia la implementación técnica.

> Datos ficticios (los mismos de la Versión A). Textos de la landing en
> **italiano**; esta documentación, en **español**.

---

## 🧱 Stack técnico

| Área            | Elección                                     |
| --------------- | -------------------------------------------- |
| Framework       | **Laravel 13** (cumple el requisito «9+»)    |
| Plantillas      | **Blade** con layout + partials por sección  |
| Estilos         | **Stylus** (nomenclatura **BEM**)            |
| Interactividad  | **jQuery** (filtros, búsqueda y validación)  |
| Build de assets | **Gulp** (gulp-stylus + gulp-clean-css)      |

> El scaffold de Laravel trae Vite + Tailwind por defecto; se reemplazó por el
> pipeline **Gulp + Stylus + jQuery** que pide la prueba.

---

## 🚀 Puesta en marcha

### Requisitos previos

| Herramienta | Versión usada | Mínimo        |
| ----------- | ------------- | ------------- |
| PHP         | **8.6**       | **≥ 8.3**     |
| Composer    | **2.11**      | ≥ 2.5         |
| Node.js     | **26.5**      | ≥ 18 (para Gulp) |

> Nota: el entorno no tenía la extensión `intl`, por lo que la moneda italiana
> se formatea con `number_format` (`125000 → "1.250,00 €"`).

### Instalación

```bash
cd version-b
composer install          # dependencias de PHP
cp .env.example .env       # si no existe .env
php artisan key:generate   # genera APP_KEY
npm install                # dependencias de assets (gulp, stylus, jquery)
```

### Desarrollo

```bash
npm run dev      # Gulp: compila y queda observando (stylus/js)
php artisan serve  # servidor en http://127.0.0.1:8000
```

### Build de producción

```bash
npm run build    # compila Stylus → public/css y copia jQuery + app.js → public/js
```

---

## 🚀 Deploy

El proyecto incluye un **`Dockerfile`** de producción (probado localmente) que
compila los assets con Gulp y sirve la app. Funciona en cualquier plataforma que
despliegue desde Dockerfile (Render, Railway, Fly.io…).

Pasos (Render o Railway):

1. Nuevo servicio → **Deploy from GitHub repo** → este repositorio.
2. **Root Directory**: `version-b` · **Runtime/Builder**: Dockerfile.
3. Variables de entorno:
   - `APP_KEY` → genera una con `php artisan key:generate --show` y pégala.
   - `APP_ENV=production`, `APP_DEBUG=false`.
4. Deploy. La plataforma expone el puerto vía `$PORT` (ya contemplado).

Prueba local con Docker:

```bash
docker build -t giunti-version-b .
docker run --rm -p 8000:8000 -e APP_KEY="base64:..." giunti-version-b
# → http://localhost:8000
```

---

## 🗂️ Estructura

```
version-b/
├── app/Data/Catalog.php          # datos del catálogo + helpers (precio/fecha IT)
├── routes/web.php                # ruta '/' → vista home con los datos
├── resources/
│   ├── views/
│   │   ├── layouts/app.blade.php  # layout base (head, header, footer)
│   │   ├── home.blade.php
│   │   └── partials/              # header, hero, features, catalog,
│   │       └── …                  #   product-card, contact, footer
│   ├── stylus/
│   │   ├── main.styl              # entrypoint (@import)
│   │   ├── _variables.styl        # tokens de marca
│   │   ├── _base.styl             # reset, contenedor, utilidades, eyebrow
│   │   └── components/            # buttons, header, hero, features,
│   │       └── …                  #   catalog, contact, footer (BEM)
│   └── js/app.js                  # jQuery: filtros, búsqueda, validación
├── public/
│   ├── css/main.css               # compilado por Gulp
│   ├── js/{jquery.min.js,app.js}
│   └── img/{giunti-logo.png,favicon.png}
└── gulpfile.js
```

### Decisiones clave

- **Datos centralizados y tipados** en `App\Data\Catalog` (arrays + helpers de
  formato), nunca hardcodeados en el Blade.
- **Vistas por sección** con partials reutilizables (`@include`).
- **Stylus con BEM** y una única fuente de tokens de marca (`_variables.styl`).
- **jQuery sin recargar**: los filtros y la búsqueda usan `data-category` y
  `data-name` de cada card; la validación del formulario muestra errores
  visibles y un estado de éxito.

---

## 📌 Supuestos

- **Laravel 13**: se usó la estable actual (el requisito es «9+»).
- **Pipeline legacy**: Stylus + jQuery + Gulp según la consigna, reemplazando el
  Vite por defecto.
- **Botón *Accedi*** y enlaces legales son placeholders; las redes sociales
  apuntan a los perfiles reales de Giunti.
- **Formulario**: sin backend; la validación es client-side y el envío solo
  muestra el mensaje de éxito.

## 💡 Mejoras respecto de la referencia

- Misma dirección «clínico-editorial» que la Versión A: labels de sección
  numeradas, sección «Perché Giunti» con credenciales, indicador «In evidenza»,
  badges de formato con punto de color y jerarquía de precio.
- Accesibilidad básica: HTML semántico, `lang="it"`, skip-link, focus visible,
  `aria-*` en filtros/menú/formulario y textos alternativos en imágenes.
