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
      "A iné",
    ],
    image: "/realizacie/vykop-01.jpg",
    imageAlt: "Bager pri zemných a výkopových prácach na pozemku",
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
    image: "/realizacie/teren-02.jpg",
    imageAlt: "Bager pri práci na pozemku",
    span: "small",
    aspect: "aspect-[3/4]",
  },
  {
    id: "materialy",
    number: "03 / MATERIÁL",
    title: "Dovoz a odvoz sypkých materiálov",
    description:
      "Dovezieme kameň, štrk, hlinu a ďalšie sypké materiály. Zabezpečíme aj odvoz prebytočnej zeminy a stavebného odpadu.",
    items: ["Kameň", "Štrk", "Hlina a iné"],
    image: "/realizacie/material-01.jpg",
    imageAlt: "Dovezený štrk pripravený na pozemku",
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
    image: "/realizacie/pripojky-01.jpg",
    imageAlt: "Výkop ryhy pri dome pre prípojky",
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
    image: "/realizacie/podlozie-02.jpg",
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
