import type { BeadProduct } from '../types';

/**
 * Catalogo iniziale curato di fallback per SUV Venetian Beads.
 * Utilizzato finché Firebase Firestore non è configurato (o al primo avvio locale).
 */
export const INITIAL_PRODUCTS: BeadProduct[] = [
  {
    id: 'suv-millefiori-1930',
    title: 'Perle Millefiori e a Mosaico',
    category: 'Millefiori & Mosaico',
    description:
      "Realizzate a lume applicando tessere di murrine millefiori originali di Murano degli anni '30 e '40 su un nucleo di vetro caldo. Ogni perla racchiude un mosaico irripetibile di stelle, fiori e policromie veneziane d'epoca.",
    glassEra: "Vetro di Murano originale anni '30 – '40",
    technique: 'Lavorazione a lume con murrine millefiori d’epoca',
    imageUrl: '/images/millefiori-mosaic.jpg',
    order: 0,
    createdAt: 1710000000000,
    featured: true,
  },
  {
    id: 'suv-king-beads-doppiocono',
    title: 'King Beads — Perle Doppiocono',
    category: 'Trade Beads & King Beads',
    description:
      'Ispirate alle storiche perle da scambio veneziane (trade beads), queste imponenti perle a doppio cono sono decorate a mano con filigrane pettinate e sottili vette Firenze in rosso rubino, avorio, ocra e blu cobalto.',
    glassEra: "Canne d'epoca anni '40 e vette Firenze",
    technique: 'Modellazione a lume a doppio cono con decoro a pettine',
    imageUrl: '/images/king-beads-doppiocono.jpg',
    order: 1,
    createdAt: 1710000100000,
    featured: true,
  },
  {
    id: 'suv-esagonali-tubolari',
    title: 'Perle Esagonali, Tubolari e a Gomito',
    category: 'Trade Beads & King Beads',
    description:
      'Geometrie nette e sfaccettature storiche che richiamano i campionari dei maestri perlèri veneziani. Le forme esagonali, tubolari e a gomito esaltano la purezza cromatica delle paste vitree opache e traslucide d’archivio.',
    glassEra: "Scorta storica laboratorio anni '30 – '40",
    technique: 'Lavorazione a lume e modellazione su piastra di grafite',
    imageUrl: '/images/esagonali-tubolari.jpg',
    order: 2,
    createdAt: 1710000200000,
    featured: true,
  },
  {
    id: 'suv-cabochon-componenti',
    title: 'Cabochon e Componenti per Gioielli',
    category: 'Componenti & Cabochon',
    description:
      'Cabochon bombati, gocce e componenti unici pensati per orafi, designer e collezionisti. Le inclusioni di avventurina dorata e frammenti di murrina antica donano una profondità luminosa inconfondibile.',
    glassEra: "Vetro avventurina e murrine anni '40",
    technique: 'Fusione a lume con inclusione di avventurina e foglia oro',
    imageUrl: '/images/cabochon-componenti.jpg',
    order: 3,
    createdAt: 1710000300000,
    featured: true,
  },
  {
    id: 'suv-sommerso-foglia-oro',
    title: 'Perle Sommerso e Rosetta in Foglia Oro',
    category: 'Millefiori & Mosaico',
    description:
      'Perle di grande prestigio dove strati di cristallo veneziano avvolgono foglia d’oro zecchino e caldi toni rubino e zaffiro. Un omaggio alla tradizione più raffinata dell’arte vetraria lagunare.',
    glassEra: "Cristallo e canne di Murano anni '40",
    technique: 'Tecnica sommerso a lume con foglia d’oro 24k',
    imageUrl: '/images/sommerso-foglia-oro.jpg',
    order: 4,
    createdAt: 1710000400000,
    featured: true,
  },
  {
    id: 'suv-canne-vette-firenze',
    title: "Canne di Murano d'Epoca e Vette Firenze",
    category: "Vetro d'Epoca",
    description:
      "La materia prima preziosa custodita dalla famiglia dal 1940: fasci di canne vitree policrome, murrine tagliate e le rare vette Firenze — sottili bacchette multicolore ormai introvabili, oggi disponibili anche per collezionisti e maestri vetrai.",
    glassEra: "Archivio storico anni '30 – '40",
    technique: 'Canne tirate a mano a Murano e vette Firenze originali',
    imageUrl: '/images/vette-firenze-canne.jpg',
    order: 5,
    createdAt: 1710000500000,
    featured: true,
  },
];
