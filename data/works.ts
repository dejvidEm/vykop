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
    image:
      "https://images.unsplash.com/photo-1652303518335-949c16edc6d9?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Výkop základov na stavenisku rodinného domu",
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
        src: "https://images.unsplash.com/photo-1652303518335-949c16edc6d9?auto=format&fit=crop&w=1400&q=80",
        alt: "Stavenisko pripravené na zakladanie stavby",
      },
      {
        src: "https://images.unsplash.com/photo-1652303518335-949c16edc6d9?auto=format&fit=crop&w=1200&q=80",
        alt: "Bager pri výkopových prácach",
      },
      {
        src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
        alt: "Priebeh stavebných prác na pozemku",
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
    image:
      "https://images.unsplash.com/photo-1614536932221-a5cfa068755d?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Úprava terénu a príprava pozemku",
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
        src: "https://images.unsplash.com/photo-1614536932221-a5cfa068755d?auto=format&fit=crop&w=1400&q=80",
        alt: "Upravený terén pozemku",
      },
      {
        src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
        alt: "Príprava staveniska",
      },
      {
        src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
        alt: "Zemné práce na pozemku",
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
    image:
      "https://images.unsplash.com/photo-1647163756796-b362425f19a3?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Búracie práce a odstraňovanie objektov",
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
        src: "https://images.unsplash.com/photo-1647163756796-b362425f19a3?auto=format&fit=crop&w=1400&q=80",
        alt: "Odstraňovanie stavebného objektu",
      },
      {
        src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
        alt: "Stavenisko po búracích prácach",
      },
      {
        src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
        alt: "Príprava pozemku po búraní",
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
    image:
      "https://images.unsplash.com/photo-1678512691253-9ec1c66efa1f?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Realizácia prípojok a výkop rýh",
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
        src: "https://images.unsplash.com/photo-1678512691253-9ec1c66efa1f?auto=format&fit=crop&w=1400&q=80",
        alt: "Príprava prípojok na pozemku",
      },
      {
        src: "https://images.unsplash.com/photo-1652303518335-949c16edc6d9?auto=format&fit=crop&w=1200&q=80",
        alt: "Výkop rýh pre inžinierske siete",
      },
      {
        src: "https://images.unsplash.com/photo-1652303518335-949c16edc6d9?auto=format&fit=crop&w=1200&q=80",
        alt: "Stavenisko s pripravenými sieťami",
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
    image:
      "https://images.unsplash.com/photo-1580901369227-308f6f40bdeb?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dovoz štrku a sypkých materiálov",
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
        src: "https://images.unsplash.com/photo-1580901369227-308f6f40bdeb?auto=format&fit=crop&w=1400&q=80",
        alt: "Sypký materiál na stavbe",
      },
      {
        src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
        alt: "Manipulácia s materiálom na stavenisku",
      },
      {
        src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
        alt: "Stavenisko so zemnými prácami",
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
    image:
      "https://images.unsplash.com/photo-1652303518335-949c16edc6d9?auto=format&fit=crop&w=1600&q=80",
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
        src: "https://images.unsplash.com/photo-1652303518335-949c16edc6d9?auto=format&fit=crop&w=1400&q=80",
        alt: "Príprava podložia pod dlažbu",
      },
      {
        src: "https://images.unsplash.com/photo-1614536932221-a5cfa068755d?auto=format&fit=crop&w=1200&q=80",
        alt: "Úprava terénu okolo spevnenej plochy",
      },
      {
        src: "https://images.unsplash.com/photo-1652303518335-949c16edc6d9?auto=format&fit=crop&w=1200&q=80",
        alt: "Dokončená príprava staveniska",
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
