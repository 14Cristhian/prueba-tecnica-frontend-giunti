/**
 * Configuración global del sitio: identidad, navegación y footer.
 * Centralizada para que textos y estructura vivan en un único lugar tipado — nunca en el JSX.
 */

export type SocialPlatform =
  | "linkedin"
  | "facebook"
  | "instagram"
  | "youtube";

export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export interface SocialLink {
  readonly platform: SocialPlatform;
  readonly label: string;
  readonly href: string;
}

export interface FooterColumn {
  readonly title: string;
  readonly links: readonly NavLink[];
}

export const SITE = {
  name: "Giunti Psychometrics",
  tagline: "Dove la scienza incontra le persone",
  description:
    "Test psicologici e percorsi di formazione per professionisti. Strumenti validati scientificamente per la valutazione clinica, scolastica e organizzativa.",
  url: "https://prueba-tecnica-frontend-giunti.vercel.app",
  ogImage:
    "https://images.unsplash.com/photo-1579165466949-3180a3d056d5?auto=format&fit=crop&w=1200&h=630&q=70",
  email: "info@giuntipsy.example",
  phone: "+39 055 650 301",
  address: "Via Fra' Paolo Sarpi 7A, Firenze",
  hours: "Lun–Ven · 9:00–18:00",
  /** Coordenadas aproximadas (centro de Florencia) que usa el mapa de contacto. */
  geo: { lat: 43.7731, lng: 11.2566 },
} as const;

/** Navegación principal — refleja las secciones que pide la consigna. */
export const PRIMARY_NAV: readonly NavLink[] = [
  { label: "Test", href: "#catalogo" },
  { label: "Formazione", href: "#catalogo" },
  { label: "Risorse", href: "#risorse" },
  { label: "Contatti", href: "#contatti" },
] as const;

/** Barra utilitaria superior (replica la cabecera del sitio de referencia). */
export const UTILITY_BAR = {
  message: "Spedizione gratuita su tutti gli ordini online",
  links: [
    { label: "Corporate", href: "#risorse" },
    { label: "Aiuto", href: "#contatti" },
    { label: "Accesso alla piattaforma", href: "#" },
  ] satisfies readonly NavLink[],
} as const;

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    platform: "linkedin",
    label: "LinkedIn",
    href: "https://it.linkedin.com/company/giunti-psychometrics-italy",
  },
  {
    platform: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/GiuntiPsychometricsItaly/",
  },
  {
    platform: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/giuntipsychometrics/",
  },
  {
    platform: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/user/GiuntiOS",
  },
] as const;

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: "Catalogo",
    links: [
      { label: "Test clinici", href: "#catalogo" },
      { label: "Età evolutiva", href: "#catalogo" },
      { label: "Lavoro e HR", href: "#catalogo" },
      { label: "Formazione", href: "#catalogo" },
    ],
  },
  {
    title: "Azienda",
    links: [
      { label: "Chi siamo", href: "#risorse" },
      { label: "Ricerca scientifica", href: "#risorse" },
      { label: "Lavora con noi", href: "#risorse" },
      { label: "Stampa", href: "#risorse" },
    ],
  },
  {
    title: "Supporto",
    links: [
      { label: "Centro assistenza", href: "#contatti" },
      { label: "Qualifiche professionali", href: "#risorse" },
      { label: "Spedizioni e resi", href: "#risorse" },
      { label: "Contatti", href: "#contatti" },
    ],
  },
] as const;

export const LEGAL_LINKS: readonly NavLink[] = [
  { label: "Privacy", href: "#" },
  { label: "Cookie", href: "#" },
  { label: "Termini", href: "#" },
] as const;
