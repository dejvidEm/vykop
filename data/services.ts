export interface Service {
  id: string
  number: string
  title: string
  description: string
  items: string[]
  image: string
  imageAlt: string
  span: "large" | "small"
  aspect: string
}

export const services: Service[] = [
  {
    id: "zemne-prace",
    number: "01 / ZEMNÉ PRÁCE",
    title: "Zemné a výkopové práce",
    description:
      "Pripravíme pozemok aj stavenisko. Realizujeme výkopy základov a jám, úpravu terénu, čistenie pozemkov aj odstránenie pňov.",
    items: [
      "Výkop základov",
      "Úprava terénu",
      "Výkop jám",
      "Čistenie pozemkov",
      "Odstránenie pňov",
      "A podobne",
    ],
    image:
      "https://images.unsplash.com/photo-1652303518335-949c16edc6d9?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Bager pri zemných a výkopových prácach na stavenisku",
    span: "large",
    aspect: "aspect-[16/9]",
  },
  {
    id: "buracie-prace",
    number: "02 / BÚRANIE",
    title: "Búracie práce",
    description:
      "Odstránime rôzne typy objektov a pripravíme miesto na ďalšiu výstavbu. Pracujeme s ohľadom na okolie a následný odvoz materiálu.",
    items: ["Odstránenie rôznych typov objektov"],
    image:
      "https://images.unsplash.com/photo-1647163756796-b362425f19a3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Stavenisko počas búracích a prípravných prác",
    span: "small",
    aspect: "aspect-[3/4]",
  },
  {
    id: "materialy",
    number: "03 / MATERIÁL",
    title: "Dovoz a odvoz sypkých materiálov",
    description:
      "Dovezieme kameň, štrk, hlinu a ďalšie sypké materiály. Zabezpečíme aj odvoz prebytočnej zeminy a stavebného odpadu.",
    items: ["Kameň", "Štrk", "Hlina a podobne"],
    image:
      "https://images.unsplash.com/photo-1580901369227-308f6f40bdeb?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Sypký stavebný materiál pripravený na dovoz",
    span: "small",
    aspect: "aspect-square",
  },
  {
    id: "pripojky",
    number: "04 / PRÍPOJKY",
    title: "Realizácia prípojok na kľúč",
    description:
      "Zabezpečíme vodovodné, kanalizačné, plynové aj elektrické prípojky. Od výkopu až po zásyp a prípravu na napojenie.",
    items: [
      "Vodovodné prípojky",
      "Kanalizačné prípojky",
      "Plynové prípojky",
      "Elektrické prípojky",
    ],
    image:
      "https://images.unsplash.com/photo-1678512691253-9ec1c66efa1f?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Príprava inžinierskych sietí a prípojok",
    span: "small",
    aspect: "aspect-[4/3]",
  },
  {
    id: "dalsie",
    number: "05 / ĎALŠIE PRÁCE",
    title: "Ďalej realizujeme",
    description:
      "Pripravíme podložie pod zámkovú dlažbu, zásyp základov a ďalšie nadväzujúce práce podľa zadania na stavbe.",
    items: [
      "Príprava podložia pod zámkovú dlažbu",
      "Zásyp základov",
      "A ďalšie práce podľa dohody",
    ],
    image:
      "https://images.unsplash.com/photo-1614536932221-a5cfa068755d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Príprava podložia a spevnených plôch",
    span: "small",
    aspect: "aspect-[4/5]",
  },
]

export const homeServices = services.map((service, index) => ({
  number: String(index + 1).padStart(2, "0"),
  title: service.title,
  description: service.description,
  href: `/services#${service.id}`,
}))
