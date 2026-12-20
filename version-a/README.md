# Giunti Psychometrics — Versión A (Next.js)

Landing de catálogo para **Giunti Psychometrics Italia**: tests psicológicos y
cursos de formación para profesionales. Esta es la **Versión A** de la prueba
técnica, construida con Next.js (App Router), TypeScript en modo estricto y
Tailwind CSS v4.

> Los datos son ficticios e inventados para el ejercicio: no hacen referencia a
> ningún instrumento psicométrico real ni a material protegido. Los textos de la
> landing están en **italiano** (según la consigna); esta documentación está en
> español.

---

## 🧱 Stack técnico

| Área            | Elección                                               |
| --------------- | ------------------------------------------------------ |
| Framework       | **Next.js 16** (App Router, React Server Components)    |
| Lenguaje        | **TypeScript** (`strict: true`)                        |
| Estilos         | **Tailwind CSS v4** (configuración CSS-first con `@theme`) |
| Formularios     | **react-hook-form** + **zod** (`zodResolver`)          |
| Animaciones     | **Motion** (`motion/react`)                            |
| Testing         | **Jest** + **@swc/jest** (lógica pura)                 |
| Íconos          | **lucide-react** + SVG inline para las marcas sociales |
| Tipografía      | **Inter** (UI) + **Plus Jakarta Sans** (display) vía next/font |
| Utilidad estilos| **clsx** + **tailwind-merge** (helper `cn`)            |

> Requisito de la prueba: Next.js 14+. El scaffold oficial instala la versión
> estable actual (16), totalmente compatible con App Router y TypeScript estricto.

---

## 🚀 Puesta en marcha

### Requisitos previos

| Herramienta | Versión usada en desarrollo | Mínimo recomendado |
| ----------- | --------------------------- | ------------------ |
| Node.js     | **26.5.0**                  | **≥ 20.9**         |
| npm         | **11.17**                   | ≥ 10               |

### Instalación

```bash
cd version-a
npm install
```

### Desarrollo

```bash
npm run dev
# → http://localhost:3000
```

### Build de producción

```bash
npm run build   # build optimizada (salida estática)
npm run start   # sirve la build de producción
```

### Calidad de código y tests

```bash
npm run lint       # ESLint (eslint-config-next)
npm run typecheck  # tsc --noEmit (chequeo de tipos completo)
npm test           # Jest — 28 tests de la lógica pura
```

**Testing (Jest).** Se testea la lógica pura, independiente de React, donde vive
la complejidad real: `features/catalog/lib/filter.ts` (filtrado por
categoría/nombre insensible a acentos + ordenamiento), `features/cart/lib/cart.ts`
(reducer inmutable del carrito) y `lib/format.ts` (moneda y fechas italianas).
Mantener esta lógica como funciones puras la hace trivial de testear y de razonar.

---

## 🗂️ Arquitectura

El proyecto separa claramente **datos**, **dominio**, **UI** y **features**, de
modo que cada archivo tiene una única responsabilidad y es fácil de leer y testear.

```
src/
├── app/                      # App Router
│   ├── layout.tsx            # <html>, fuentes, metadata/SEO (it-IT)
│   ├── page.tsx              # composición de la landing
│   ├── not-found.tsx         # página 404 con identidad de marca
│   ├── globals.css           # design tokens (@theme) + capa base
│   ├── icon.png              # favicon oficial (convención App Router)
│   └── robots.ts · sitemap.ts · manifest.ts   # metadata/SEO + PWA
│
├── config/
│   └── site.ts               # identidad, navegación, footer, redes, sede
│
├── types/
│   └── catalog.ts            # modelo de dominio (Product, Category, …)
│
├── data/                     # datos tipados (nunca hardcodeados en el JSX)
│   ├── products.ts           # 10 productos en 4 categorías
│   ├── categories.ts
│   └── formats.ts
│
├── lib/                      # utilidades puras y reutilizables
│   ├── cn.ts                 # merge de clases de Tailwind
│   ├── format.ts             # moneda/fechas en formato italiano
│   └── format.test.ts        # (Jest)
│
├── components/
│   ├── ui/                   # primitivos reutilizables y tipados
│   │   ├── Button.tsx        # polimórfico (button | link), con variantes
│   │   ├── Badge.tsx · Container.tsx · Section.tsx · SectionHeading.tsx
│   │   ├── Input.tsx · Textarea.tsx · FormField.tsx
│   │   └── Reveal.tsx        # reveal on-scroll (Motion + reduced-motion)
│   ├── layout/               # Header, Footer, Logo, SocialIcon, BackToTop
│   └── sections/             # Hero, Features, Contact
│
└── features/                 # funcionalidades auto-contenidas
    ├── catalog/
    │   ├── catalog-context.tsx   # estado compartido (búsqueda + categoría + orden)
    │   ├── lib/filter.ts         # filtrar + ordenar + contar (puro, testeado)
    │   ├── lib/filter.test.ts    # (Jest)
    │   └── components/           # Catalog, ProductCard, SearchBox, SortSelect, …
    ├── cart/
    │   ├── cart-context.tsx      # estado del carrito (useSyncExternalStore)
    │   ├── lib/cart.ts           # reducer inmutable del carrito (puro, testeado)
    │   ├── lib/store.ts          # store + persistencia en localStorage
    │   ├── lib/cart.test.ts      # (Jest)
    │   └── components/           # CartDrawer, CartButton, AddToCartButton
    └── contact/
        ├── lib/schema.ts         # schema zod + tipo inferido
        └── components/           # ContactForm, ContactMap
```

### Decisiones de diseño clave

- **Design tokens centralizados** — todos los colores de marca (`#1B4F8A`,
  `#0F2D52`, `#0EA5E9`, `#EFF6FF`) se definen una sola vez en `globals.css` con
  `@theme`. Los componentes usan utilidades semánticas (`bg-primary-600`,
  `text-ink`) en vez de valores hardcodeados: cambiar la marca es tocar un único
  archivo. Así se **reutilizan estilos** en todo el sitio.
- **Primitivos reutilizables y tipados** — `Button`, `Badge`, `FormField`, etc.
  tienen props definidas con `interface`/`type` y variantes, para no reescribir
  estilos desde cero en cada sección.
- **Estado del catálogo aislado** — `CatalogProvider` es la única fuente de
  verdad para búsqueda y filtro. El buscador (en el header) y la grilla leen el
  mismo estado: el filtrado es **client-side, sin recargar la página**.
- **Formularios tipados y validados** — el schema `zod` vive dentro de la feature
  `contact` y es la fuente del tipo del formulario (`z.infer`), por lo que UI y
  datos no pueden divergir.
- **Carrito con lógica pura** — el reducer del carrito (`features/cart/lib/cart.ts`)
  es inmutable y framework-free (testeado), y el estado persistido se expone a React
  con **`useSyncExternalStore`** (patrón idiomático, sin `setState` en efectos ni
  desajustes de hidratación). La persistencia vive en `lib/store.ts` (`localStorage`).

---

## ✅ Requisitos cubiertos

- **Header**: logo, navegación (Test, Formazione, Risorse, Contatti), botón
  *Accedi* (solo visual) y buscador que filtra la grilla por nombre.
- **Hero**: título, descripción, CTA *Esplora il catalogo* y fondo con gradiente.
- **Grilla de productos**: imagen, nombre, autor/docente, rango de edad (tests) o
  fecha de inicio (cursos), precio original y con descuento en **formato italiano**
  (`1.250,00 €`), badge de formato y CTA *Aggiungi al carrello*. Layout **3 / 2 / 1**
  columnas (desktop / tablet / mobile).
- **Filtro por categoría**: pills con 4 categorías + *Tutti* (más búsqueda y
  ordenamiento), todo client-side sin recargar.
- **Formulario de contacto**: validación (nombre ≥ 2, email válido, mensaje ≥ 10)
  con mensajes de error visibles y estado de éxito.
- **Footer**: marca, enlaces de navegación, redes y copyright.
- **Accesibilidad (WCAG 2.1 AA)**: HTML semántico, `lang="it"`, focus ring
  visible, skip-link, `aria-*` en buscador/menú/filtros/formulario, textos
  alternativos en imágenes y respeto de `prefers-reduced-motion`.

---

## 📌 Supuestos

- **Framework**: «Next.js 14+» interpretado como «al menos la 14»; se usó la
  estable actual (16) con App Router.
- **Tailwind v4**: elegido frente a la v3 por la configuración CSS-first
  (`@theme`), ideal para centralizar los design tokens requeridos.
- **Botón *Accedi*** y enlaces de redes/legales son placeholders no funcionales,
  según la consigna.
- **Datos**: nombres, autores y precios son inventados; las imágenes son
  placeholders de Unsplash cargadas con `next/image`.
- **Envío del formulario**: sin backend real; el envío se simula con un breve
  retardo para mostrar el estado de carga y de éxito.

## 💡 Mejoras respecto de la referencia

Funcionalidad extra:

- 🛒 **Carrito de compras** — drawer accesible (`role="dialog"`, focus-trap, `Esc`,
  fondo `inert`, scroll-lock), stepper de cantidad, subtotal en € italiano,
  contador en vivo en el header y **persistencia en `localStorage`**.
- ↕️ **Ordenamiento** del catálogo (rilevanza / precio ↑ / precio ↓) + **búsqueda**
  por nombre y **filtro** por categoría, todo client-side y combinable.
- 🗺️ **Mapa de contacto** real e interactivo (OpenStreetMap, sin API key) con
  tarjeta de dirección e indicaciones.
- ⬆️ **Botón "volver all'inizio"** flotante con scroll suave.
- ⭐ Indicador **"In evidenza"** en los productos destacados.

Calidad e identidad:

- **Design system basado en tokens** con paleta extendida coherente al color de marca.
- **Logo y favicon oficiales** de Giunti y **enlaces reales** a sus redes sociales.
- **Animaciones** sutiles (Motion): reveals con stagger y transiciones del drawer.
- **Accesibilidad WCAG 2.1 AA** verificada: contraste AA, foco gestionado,
  anuncios `aria-live`, `prefers-reduced-motion`.
- **Dirección editorial**: labels de sección numeradas, tipografía display
  (Plus Jakarta Sans), hairlines y mucho aire — profesional y no genérico.
- **SEO/PWA**: `robots`, `sitemap`, `manifest`, metadata Open Graph y página **404**.
- **Testing con Jest** sobre la lógica pura (28 tests).

> **Tooling de diseño** (en la raíz del monorepo, `.claude/`): un skill
> `design-craft` y dos agentes especializados (`ui-designer`, `ux-accessibility`)
> usados para elevar y auditar la interfaz.
