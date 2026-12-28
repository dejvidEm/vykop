export interface ServiceAreaPage {
  slug: string
  name: string
  label: string
  title: string
  description: string
  intro: string
  detail: string
  nearby: string[]
}

export const serviceAreaPages: ServiceAreaPage[] = [
  {
    slug: "trebisov",
    name: "Trebišov",
    label: "Trebišov",
    title: "Výkopové a zemné práce Trebišov",
    description:
      "Kopnem ti má sídlo v Trebišove. Realizujeme výkopy základov, úpravy terénu, búranie, prípojky a dovoz materiálu v Trebišove a okolí.",
    intro:
      "Sídlo Kopnem ti je v Trebišove. Odtiaľ vyrážame na zemné a výkopové práce priamo v meste aj v okolitých obciach okresu.",
    detail:
      "V Trebišove riešime výkopy základov a jám, úpravu terénu, čistenie pozemkov, búracie práce, prípojky na kľúč aj dovoz kameňa, štrku a hliny. Pred začiatkom si pozrieme pozemok, prístup techniky a rozsah zadania.",
    nearby: ["Sečovce", "Kráľovský Chlmec", "Čierna nad Tisou"],
  },
  {
    slug: "okres-trebisov",
    name: "okres Trebišov",
    label: "Okres Trebišov",
    title: "Zemné práce okres Trebišov",
    description:
      "Zemné a výkopové práce v okrese Trebišov. Kopnem ti zabezpečí výkopy, terénne úpravy, prípojky aj odvoz materiálu podľa zadania.",
    intro:
      "V okrese Trebišov pracujeme pre rodinné domy, pozemky aj menšie firemné zákazky. Dojazd z Trebišova držíme krátky, aby obhliadka aj realizácia išli bez zbytočného čakania.",
    detail:
      "Okres Trebišov pokrýva mestá aj vidiecke pozemky s rôznym prístupom. Rozsah prispôsobíme terénu: od výkopu základov cez úpravu plochy až po prípojky a odvoz vyťaženej zeminy.",
    nearby: ["Trebišov", "Sečovce", "Kráľovský Chlmec", "Čierna nad Tisou"],
  },
  {
    slug: "kosice",
    name: "Košice",
    label: "Košice",
    title: "Výkopové práce Košice",
    description:
      "Kopnem ti realizuje výkopové a zemné práce v Košiciach. Výkopy základov, úprava terénu, búranie, prípojky a dovoz sypkých materiálov.",
    intro:
      "V Košiciach zabezpečujeme zemné práce na pozemkoch pri rodinných domoch aj pri menších stavbách. Termín a postup dohodneme po obhliadke alebo podľa fotiek a popisu.",
    detail:
      "Košické zákazky často riešia úzky prístup, susedné objekty a odvoz materiálu z mesta. Pripravíme výkop, upravíme terén a materiál dovezieme alebo odvezieme podľa dohody.",
    nearby: ["Košice-okolie", "Trebišov"],
  },
  {
    slug: "okres-kosice-okolie",
    name: "okres Košice-okolie",
    label: "Košice-okolie",
    title: "Zemné práce Košice-okolie",
    description:
      "Výkopové a zemné práce v okrese Košice-okolie. Kopnem ti pripraví pozemok, výkop, prípojky aj dovoz a odvoz materiálu.",
    intro:
      "Okres Košice-okolie patrí medzi oblasti, kde pôsobíme popri Košiciach a okrese Trebišov. Práce robíme v obciach okolo mesta podľa konkrétneho zadania.",
    detail:
      "Na pozemkoch v okrese Košice-okolie riešime výkopy základov, jamy, úpravu terénu, čistenie pozemkov a prípojky. Pred cenou si overíme prístup techniky a množstvo materiálu.",
    nearby: ["Košice", "Moldava nad Bodvou"],
  },
  {
    slug: "secovce",
    name: "Sečovce",
    label: "Sečovce",
    title: "Výkopové práce Sečovce",
    description:
      "Zemné a výkopové práce v Sečovciach. Kopnem ti realizuje výkopy, úpravy terénu, prípojky a dovoz materiálu v okrese Trebišov.",
    intro:
      "Sečovce sú v okrese Trebišov, kde má Kopnem ti sídlo. Na miestne zákazky vieme nastúpiť po dohode termínu a obhliadke pozemku.",
    detail:
      "V Sečovciach pripravíme výkop základov alebo jamy, upravíme terén a zabezpečíme dovoz štrku, kameňa či hliny. Prebytočnú zeminu naložíme a odvezieme.",
    nearby: ["Trebišov", "okres Trebišov"],
  },
  {
    slug: "kralovsky-chlmec",
    name: "Kráľovský Chlmec",
    label: "Kráľovský Chlmec",
    title: "Zemné práce Kráľovský Chlmec",
    description:
      "Výkopové a zemné práce v Kráľovskom Chlmci. Kopnem ti zabezpečí výkopy, terénne úpravy, prípojky a odvoz materiálu.",
    intro:
      "Kráľovský Chlmec patrí do okresu Trebišov. Zemné práce tu robíme rovnako ako v sídle firmy: podľa zadania, s obhliadkou a dohodnutým rozsahom.",
    detail:
      "V Kráľovskom Chlmci realizujeme výkopy základov a jám, úpravu pozemku, búracie práce aj prípojky. Materiál dovezieme a vyťaženú zeminu odvezieme podľa potreby stavby.",
    nearby: ["Trebišov", "Čierna nad Tisou"],
  },
  {
    slug: "cierna-nad-tisou",
    name: "Čierna nad Tisou",
    label: "Čierna nad Tisou",
    title: "Výkopové práce Čierna nad Tisou",
    description:
      "Zemné a výkopové práce v Čiernej nad Tisou. Kopnem ti pripraví výkop, terén, prípojky aj dovoz a odvoz sypkých materiálov.",
    intro:
      "Čierna nad Tisou je v okrese Trebišov. Zákazky tu plánujeme z Trebišova, takže vieme dohodnúť obhliadku aj realizáciu v jednom okrese.",
    detail:
      "V Čiernej nad Tisou riešime prípravu pozemku, výkop základov, úpravu terénu a prípojky. Rozsah a cenu stanovíme podľa reálneho stavu miesta.",
    nearby: ["Kráľovský Chlmec", "Trebišov"],
  },
  {
    slug: "moldava-nad-bodvou",
    name: "Moldava nad Bodvou",
    label: "Moldava nad Bodvou",
    title: "Zemné práce Moldava nad Bodvou",
    description:
      "Výkopové a zemné práce v Moldave nad Bodvou. Kopnem ti realizuje výkopy, úpravy terénu, prípojky a dovoz materiálu v okrese Košice-okolie.",
    intro:
      "Moldava nad Bodvou je v okrese Košice-okolie, kde pôsobíme popri Košiciach. Práce začíname obhliadkou alebo posúdením fotiek a popisu pozemku.",
    detail:
      "V Moldave nad Bodvou pripravíme výkop základov, upravíme terén a zabezpečíme prípojky aj dovoz kameňa, štrku alebo hliny. Odvoz zeminy dohodneme spolu s rozsahom prác.",
    nearby: ["Košice", "okres Košice-okolie"],
  },
]

export function getServiceArea(slug: string) {
  return serviceAreaPages.find((area) => area.slug === slug)
}
