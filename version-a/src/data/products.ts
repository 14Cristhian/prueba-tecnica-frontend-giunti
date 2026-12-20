import type { Product } from "@/types/catalog";

/**
 * Datos ficticios del catálogo — 10 ítems en las 4 categorías.
 *
 * Nombres, autores y descripciones son inventados para el ejercicio y no
 * referencian ningún instrumento psicométrico real ni material protegido.
 * Los precios se guardan en céntimos de euro y se formatean al renderizar.
 */

/** Construye una URL de Unsplash dimensionada y optimizada para un id de foto. */
const unsplash = (id: string): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=70`;

export const PRODUCTS: readonly Product[] = [
  {
    id: "svu-a",
    kind: "test",
    name: "Scala di Valutazione dell'Umore Adulto",
    summary:
      "Strumento self-report per lo screening del tono dell'umore e dei sintomi affettivi nell'adulto.",
    categoryId: "clinica-neuropsicologia",
    format: "cartaceo",
    author: "Dott.ssa Elena Ferraro",
    ageRange: "18–75 anni",
    price: { originalCents: 125000, finalCents: 99900 },
    image: {
      src: unsplash("1573497620053-ea5300f94f21"),
      alt: "Professionista durante un colloquio clinico in uno studio luminoso",
    },
    featured: true,
  },
  {
    id: "bnb",
    kind: "test",
    name: "Batteria Neurocognitiva Breve",
    summary:
      "Valutazione rapida delle funzioni cognitive: attenzione, memoria ed efficienza esecutiva.",
    categoryId: "clinica-neuropsicologia",
    format: "digitale",
    author: "Prof. Marco Vitali",
    ageRange: "16–90 anni",
    price: { originalCents: 89000, finalCents: 75650 },
    image: {
      src: unsplash("1559757148-5c350d0d3c56"),
      alt: "Illustrazione astratta di connessioni neurali su sfondo blu",
    },
  },
  {
    id: "ssp",
    kind: "test",
    name: "Scala dello Stress Percepito",
    summary:
      "Misura la percezione soggettiva dello stress e delle risorse di coping negli ultimi trenta giorni.",
    categoryId: "clinica-neuropsicologia",
    format: "cartaceo",
    author: "Dott.ssa Marta Esposito",
    ageRange: "16+ anni",
    price: { originalCents: 42000, finalCents: 37800 },
    image: {
      src: unsplash("1499209974431-9dddcece7f88"),
      alt: "Persona che scrive su un questionario appoggiato a una scrivania",
    },
  },
  {
    id: "pas",
    kind: "test",
    name: "Profilo di Apprendimento Scolastico",
    summary:
      "Protocollo per individuare punti di forza e fragilità negli apprendimenti della scuola primaria.",
    categoryId: "scuola-eta-evolutiva",
    format: "cartaceo",
    author: "Dott.ssa Giulia Romano",
    ageRange: "6–13 anni",
    price: { originalCents: 64000, finalCents: 57600 },
    image: {
      src: unsplash("1503676260728-1c00da094a0b"),
      alt: "Bambini che studiano con quaderni e matite colorate in classe",
    },
  },
  {
    id: "qaa",
    kind: "test",
    name: "Questionario sulle Abilità Attentive",
    summary:
      "Strumento multi-informatore per l'osservazione dell'attenzione e dell'autoregolazione in età scolare.",
    categoryId: "scuola-eta-evolutiva",
    format: "digitale",
    author: "Dott. Luca Bianchi",
    ageRange: "7–16 anni",
    price: { originalCents: 48000, finalCents: 40800 },
    image: {
      src: unsplash("1522202176988-66273c2fd55f"),
      alt: "Studenti che collaborano attorno a un tavolo con un laptop",
    },
  },
  {
    id: "icm",
    kind: "test",
    name: "Inventario delle Competenze Manageriali",
    summary:
      "Assessment delle competenze di leadership e decision-making per percorsi di sviluppo manageriale.",
    categoryId: "lavoro-organizzazioni",
    format: "digitale",
    author: "Dott.ssa Sara Conti",
    ageRange: "21+ anni",
    price: { originalCents: 76000, finalCents: 60800 },
    image: {
      src: unsplash("1521737604893-d14cc237f11d"),
      alt: "Team di lavoro in riunione in una sala conferenze moderna",
    },
    featured: true,
  },
  {
    id: "ibo",
    kind: "test",
    name: "Indice di Benessere Organizzativo",
    summary:
      "Rileva clima, engagement e fattori di rischio psicosociale all'interno dei team di lavoro.",
    categoryId: "lavoro-organizzazioni",
    format: "digitale",
    author: "Dott. Paolo Greco",
    ageRange: "18+ anni",
    price: { originalCents: 54000, finalCents: 48600 },
    image: {
      src: unsplash("1497366754035-f200968a6e72"),
      alt: "Ufficio open space luminoso con postazioni di lavoro ordinate",
    },
  },
  {
    id: "corso-valutazione-clinica",
    kind: "corso",
    name: "Corso di Perfezionamento in Valutazione Clinica",
    summary:
      "Percorso avanzato su somministrazione, scoring e restituzione nella pratica clinica.",
    categoryId: "formazione",
    format: "corso-online",
    author: "Prof.ssa Chiara Longo",
    startDate: "2026-03-10",
    price: { originalCents: 149000, finalCents: 119200 },
    image: {
      src: unsplash("1524178232363-1fb2b075b655"),
      alt: "Docente che tiene una lezione davanti a una platea di professionisti",
    },
    featured: true,
  },
  {
    id: "workshop-eta-evolutiva",
    kind: "corso",
    name: "Workshop di Assessment per l'Età Evolutiva",
    summary:
      "Due giornate pratiche sull'uso degli strumenti di valutazione con bambini e adolescenti.",
    categoryId: "formazione",
    format: "in-presenza",
    author: "Dott.ssa Francesca Mariani",
    startDate: "2026-04-22",
    price: { originalCents: 69000, finalCents: 58650 },
    image: {
      src: unsplash("1509062522246-3755977927d7"),
      alt: "Materiali didattici e appunti disposti su un tavolo da lavoro",
    },
  },
  {
    id: "master-psicologia-lavoro",
    kind: "corso",
    name: "Master in Psicologia del Lavoro",
    summary:
      "Programma annuale su selezione, sviluppo del personale e benessere organizzativo.",
    categoryId: "formazione",
    format: "corso-online",
    author: "Prof. Alberto Russo",
    startDate: "2026-05-05",
    price: { originalCents: 219000, finalCents: 175200 },
    image: {
      src: unsplash("1454165804606-c3d57bc86b40"),
      alt: "Professionista che segue una lezione online al computer",
    },
  },
] as const;
