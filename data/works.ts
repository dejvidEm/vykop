export interface Work {
  slug: string
  title: string
  category: string
  year: string
  description: string
  image: string
  imageAlt: string
  featured: boolean
  span: "large" | "small" | "medium"
  challenge: string
  solution: string
  role: string
  timeline: string
  metrics: { value: string; label: string }[]
  gallery: { src: string; alt: string }[]
}

export const works: Work[] = [
  {
    slug: "vykop-zakladov",
    title: "VÝKOP ZÁKLADOV",
    category: "Zemné práce",
    year: "Na kľúč",
    description:
      "Presný výkop základov podľa projektu. Pripravíme jamu, vyrovnáme dno a zabezpečíme odvoz vyťaženej zeminy.",
    image: "/realizacie/vykop-01.jpg",
    imageAlt: "Bager pri výkope základov na pozemku rodinného domu",
    featured: true,
    span: "large",
    challenge:
      "Základy musia sedieť na centimeter. Nerovný terén, prístup techniky a odvoz zeminy treba vyriešiť ešte pred betonážou.",
    solution:
      "Najprv si pozrieme pozemok a zadanie. Potom vykopeme základy v požadovanej hĺbke, upravíme dno a materiál odvezieme alebo uložíme podľa dohody.",
    role: "Výkop, úprava dna, odvoz zeminy",
    timeline: "Podľa rozsahu",
    metrics: [
      { value: "01", label: "Obhliadka" },
      { value: "02", label: "Výkop" },
      { value: "03", label: "Úprava" },
      { value: "04", label: "Odvoz" },
    ],
    gallery: [
      {
        src: "/realizacie/vykop-02.jpg",
        alt: "Výkop ryhy pri rodinnom dome",
      },
      {
        src: "/realizacie/vykop-03.jpg",
        alt: "Bager pri výkopových prácach na pozemku",
      },
      {
        src: "/realizacie/vykop-04.jpg",
        alt: "Výkop pri základoch a betónových tvárniciach",
      },
    ],
  },
  {
    slug: "uprava-terenu",
    title: "ÚPRAVA TERÉNU",
    category: "Zemné práce",
    year: "Pozemok",
    description:
      "Vyrovnáme terén, vyčistíme pozemok a pripravíme plochu na stavbu, záhradu alebo spevnené plochy.",
    image: "/realizacie/teren-01.jpg",
    imageAlt: "Upravený a vyrovnaný terén pri rodinnom dome",
    featured: true,
    span: "small",
    challenge:
      "Nerovný alebo zarastený pozemok spomaľuje každú ďalšiu prácu. Treba odstrániť prekážky a dostať plochu do roviny.",
    solution:
      "Vyčistíme pozemok, odstránime pne a terén upravíme podľa požadovanej výšky. Materiál dovezieme alebo odvezieme podľa potreby.",
    role: "Čistenie, planírovanie, odvoz",
    timeline: "Podľa plochy",
    metrics: [
      { value: "Pne", label: "Odstránenie" },
      { value: "Terén", label: "Vyrovnanie" },
      { value: "Zemina", label: "Presun" },
      { value: "Plocha", label: "Príprava" },
    ],
    gallery: [
      {
        src: "/realizacie/teren-02.jpg",
        alt: "Bager pri úprave terénu na pozemku",
      },
      {
        src: "/realizacie/podlozie-01.jpg",
        alt: "Príprava plochy pred dokončením terénu",
      },
      {
        src: "/realizacie/podlozie-02.jpg",
        alt: "Upravovaná plocha so štrkovým podkladom",
      },
    ],
  },
  {
    slug: "buracie-prace",
    title: "BÚRACIE PRÁCE",
    category: "Búranie",
    year: "Objekty",
    description:
      "Odstránime rôzne typy objektov a uvoľníme miesto pre novú výstavbu. Súčasťou je aj naloženie a odvoz.",
    image: "/realizacie/teren-02.jpg",
    imageAlt: "Bager pri práci na pozemku",
    featured: false,
    span: "medium",
    challenge:
      "Starý objekt treba odstrániť bezpečne, bez zbytočného poškodenia okolia, a stavebný odpad treba hneď odviezť.",
    solution:
      "Objekt zbúrame, materiál naložíme a odvezieme. Pozemok necháme pripravený na ďalšie zemné práce.",
    role: "Búranie, nakládka, odvoz",
    timeline: "Podľa objektu",
    metrics: [
      { value: "01", label: "Obhliadka" },
      { value: "02", label: "Búranie" },
      { value: "03", label: "Triedenie" },
      { value: "04", label: "Odvoz" },
    ],
    gallery: [
      {
        src: "/realizacie/stroj-01.jpg",
        alt: "Bager pripravený na presun na stavbu",
      },
      {
        src: "/realizacie/vykop-01.jpg",
        alt: "Technika pri zemných prácach na pozemku",
      },
      {
        src: "/realizacie/teren-01.jpg",
        alt: "Pozemok po zemných prácach",
      },
    ],
  },
  {
    slug: "pripojky-na-kluc",
    title: "PRÍPOJKY NA KĽÚČ",
    category: "Inžinierske siete",
    year: "Prípojky",
    description:
      "Vodovodné, kanalizačné, plynové a elektrické prípojky. Výkop, uloženie a zásyp v jednom zadaní.",
    image: "/realizacie/pripojky-01.jpg",
    imageAlt: "Výkop ryhy pri dome pre prípojky",
    featured: false,
    span: "small",
    challenge:
      "Prípojky musia ísť v správnej trase a hĺbke. Každý typ siete má iné požiadavky a nadväzuje na ďalšie remeslá.",
    solution:
      "Vykopeme ryhy, pripravíme lôžko, uložíme vedenie podľa zadania a ryhu zasypeme. Prácu odovzdáme pripravenú na napojenie.",
    role: "Výkop, uloženie, zásyp",
    timeline: "Podľa trasy",
    metrics: [
      { value: "Voda", label: "Vodovod" },
      { value: "Kanál", label: "Kanalizácia" },
      { value: "Plyn", label: "Plynovod" },
      { value: "Elektro", label: "Elektrina" },
    ],
    gallery: [
      {
        src: "/realizacie/vykop-04.jpg",
        alt: "Výkop pri základoch domu",
      },
      {
        src: "/realizacie/vykop-02.jpg",
        alt: "Výkop ryhy na pozemku",
      },
      {
        src: "/realizacie/vykop-03.jpg",
        alt: "Bager pri výkope na pozemku",
      },
    ],
  },
  {
    slug: "dovoz-materialov",
    title: "DOVOZ MATERIÁLOV",
    category: "Sypké materiály",
    year: "Doprava",
    description:
      "Dovezieme kameň, štrk, hlinu a ďalšie sypké materiály. Zabezpečíme aj odvoz prebytočnej zeminy.",
    image: "/realizacie/material-01.jpg",
    imageAlt: "Dovezený štrk pripravený na pozemku",
    featured: true,
    span: "large",
    challenge:
      "Na stavbe treba mať materiál v správnom čase a množstve. Zároveň treba odviezť to, čo na pozemku nemá zostať.",
    solution:
      "Dovezieme kameň, štrk alebo hlinu priamo na miesto. Prebytočnú zeminu a odpad naložíme a odvezieme.",
    role: "Dovoz, vykládka, odvoz",
    timeline: "Podľa množstva",
    metrics: [
      { value: "Kameň", label: "Dovoz" },
      { value: "Štrk", label: "Dovoz" },
      { value: "Hlina", label: "Dovoz" },
      { value: "Zemina", label: "Odvoz" },
    ],
    gallery: [
      {
        src: "/realizacie/podlozie-02.jpg",
        alt: "Štrk rozprestretý na pripravenej ploche",
      },
      {
        src: "/realizacie/stroj-01.jpg",
        alt: "Presun techniky na stavbu",
      },
      {
        src: "/realizacie/podlozie-01.jpg",
        alt: "Práca s materiálom na pozemku",
      },
    ],
  },
  {
    slug: "podlozie-pod-dlazbu",
    title: "PODLOŽIE POD DLAŽBU",
    category: "Príprava plôch",
    year: "Dlažba",
    description:
      "Pripravíme podložie pod zámkovú dlažbu, zasypeme základy a dokončíme nadväzujúce zemné práce.",
    image: "/realizacie/podlozie-01.jpg",
    imageAlt: "Príprava podložia pod spevnenú plochu",
    featured: true,
    span: "large",
    challenge:
      "Dlažba drží len na pevnom a rovnom podklade. Treba správne odobrať vrstvy, zhutniť podložie a pripraviť spád.",
    solution:
      "Odoberieme zeminu, pripravíme a zhutníme podložie a plochu vyrovnáme. Základy zasypeme a terén dorovnáme.",
    role: "Odkop, podložie, zásyp",
    timeline: "Podľa plochy",
    metrics: [
      { value: "01", label: "Odkop" },
      { value: "02", label: "Podložie" },
      { value: "03", label: "Zhutnenie" },
      { value: "04", label: "Rovina" },
    ],
    gallery: [
      {
        src: "/realizacie/podlozie-02.jpg",
        alt: "Upravovanie štrkového podložia",
      },
      {
        src: "/realizacie/material-01.jpg",
        alt: "Štrk pripravený na podložie",
      },
      {
        src: "/realizacie/teren-01.jpg",
        alt: "Upravená plocha pri dome",
      },
    ],
  },
]

export function getWork(slug: string): Work | undefined {
  return works.find((w) => w.slug === slug)
}

export function getFeaturedWorks(): Work[] {
  return works.filter((w) => w.featured)
}
