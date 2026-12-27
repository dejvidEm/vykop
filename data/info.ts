export interface InfoSection {
  heading: string
  body: string
}

export interface InfoPage {
  slug: string
  title: string
  subtitle: string
  lastUpdated: string
  sections: InfoSection[]
}

export const infoPages: InfoPage[] = [
  {
    slug: "terms",
    title: "Obchodné podmienky",
    subtitle: "Ako prebieha objednávka a realizácia prác.",
    lastUpdated: "December 2026",
    sections: [
      {
        heading: "Objednávka",
        body: "Dopyt cez formulár alebo telefón nie je záväzná objednávka. Zákazka vzniká po dohode o rozsahu, termíne a cene.",
      },
      {
        heading: "Cena",
        body: "Cenu stanovujeme podľa obhliadky alebo podľa dodaných podkladov. Konečná suma závisí od skutočného rozsahu prác a podmienok na mieste.",
      },
      {
        heading: "Realizácia",
        body: "Práce vykonáme v dohodnutom rozsahu. Ak sa na mieste ukáže potreba naviac prác, najprv ich s vami odsúhlasíme.",
      },
      {
        heading: "Súčinnosť",
        body: "Na realizáciu potrebujeme prístup na pozemok, základné informácie o sieťach a voľný priestor pre techniku. Prípadné prekážky nám oznámte vopred.",
      },
      {
        heading: "Zodpovednosť",
        body: "Za skryté siete, ktoré neboli vyznačené alebo nahlásené, nezodpovedáme. Pred výkopom je potrebné overiť priebeh inžinierskych sietí.",
      },
    ],
  },
  {
    slug: "refund",
    title: "Storno",
    subtitle: "Zrušenie alebo zmena dohodnutej zákazky.",
    lastUpdated: "December 2026",
    sections: [
      {
        heading: "Zrušenie dopytu",
        body: "Nezáväzný dopyt môžete kedykoľvek zrušiť bez poplatku.",
      },
      {
        heading: "Zrušenie dohodnutej zákazky",
        body: "Ak je technika a termín už rezervovaný, zrušenie riešime individuálne podľa nákladov, ktoré už vznikli.",
      },
      {
        heading: "Zmena rozsahu",
        body: "Rozsah prác môžete upraviť pred začiatkom realizácie. Zmena sa premietne do ceny a termínu.",
      },
    ],
  },
  {
    slug: "support",
    title: "Podpora",
    subtitle: "Ako nás kontaktovať počas a po realizácii.",
    lastUpdated: "December 2026",
    sections: [
      {
        heading: "Kontakt",
        body: "Najrýchlejšie nás zastihnete telefonicky na čísle 0917 349 360. Dopyt môžete poslať aj cez objednávkový formulár.",
      },
      {
        heading: "Počas realizácie",
        body: "Ak sa na stavbe zmenia podmienky, ozvite sa nám hneď. Rozsah alebo postup upravíme po dohode.",
      },
      {
        heading: "Po odovzdaní",
        body: "Ak máte otázku k odovzdanej práci, zavolajte nám. Situáciu preveríme a navrhneme ďalší postup.",
      },
    ],
  },
]
