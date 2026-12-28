export const philosophy = [
  {
    title: "Presnosť",
    description:
      "Výkop, terén aj prípojky robíme podľa zadania a v súlade s aktuálnymi technickými normami. Každý centimeter rozhoduje o tom, ako pôjde ďalšia etapa stavby.",
  },
  {
    title: "Spoľahlivosť",
    description:
      "Dohodnutý rozsah, termín a postup. Na stavbu prídeme pripravení a prácu odovzdáme tak, aby na ňu mohli nadviazať ďalší.",
  },
  {
    title: "Komplet",
    description:
      "Zemné práce, búranie, materiál aj prípojky vieme riešiť spolu. Menej koordinácie pre vás, jeden kontakt na celý priebeh stavby.",
  },
]

export const process = [
  {
    number: "01",
    title: "Dopyt",
    description: "Napíšete alebo zavoláte. Stačí typ práce, lokalita a krátky popis pozemku.",
  },
  {
    number: "02",
    title: "Obhliadka",
    description: "Pozrieme si miesto, prístup techniky a rozsah. Cenu stanovíme podľa reálneho zadania.",
  },
  {
    number: "03",
    title: "Realizácia",
    description: "Výkop, búranie, dovoz materiálu alebo prípojky vykonáme v dohodnutom termíne.",
  },
  {
    number: "04",
    title: "Odovzdanie",
    description: "Pozemok necháme pripravený na ďalšiu etapu. Materiál odvezieme alebo uložíme podľa dohody.",
  },
]

export const aboutProcess = process.map((step) =>
  step.number === "04"
    ? {
        ...step,
        description:
          "Pozemok odovzdáme podľa zadania zákazníka. Materiál odvezieme alebo uložíme podľa dohody.",
      }
    : step
)
