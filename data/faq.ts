export interface FAQ {
  category: string
  question: string
  answer: string
}

export const faqs: FAQ[] = [
  {
    category: "01 / Cena",
    question: "Ako sa určuje cena prác?",
    answer:
      "Cena závisí od rozsahu, terénu, prístupu techniky a množstva materiálu. Po obhliadke alebo podľa fotiek a popisu vám pripravíme konkrétnu ponuku. Cenu oznámime vopred.",
  },
  {
    category: "02 / Termín",
    question: "Ako rýchlo viete nastúpiť?",
    answer:
      "Termín závisí od aktuálneho vyťaženia a rozsahu zákazky. Po dopyte vám povieme najbližší možný nástup a dohodneme obhliadku.",
  },
  {
    category: "03 / Rozsah",
    question: "Robíte aj menšie zákazky?",
    answer:
      "Áno. Realizujeme výkopy základov, jám, úpravy terénu, prípojky aj dovoz materiálu. Rozsah prispôsobíme pozemku aj zadaniu.",
  },
  {
    category: "04 / Materiál",
    question: "Zabezpečíte aj dovoz a odvoz?",
    answer:
      "Áno. Dovezieme kameň, štrk, hlinu a podobné sypké materiály. Prebytočnú zeminu a stavebný odpad vieme naložiť a odviezť.",
  },
]
