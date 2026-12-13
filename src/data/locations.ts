// Lokale landingspagina's /dakdekker/{plaats}.
// Elke plaats heeft eigen, unieke teksten: kopieer nooit een tekst tussen
// plaatsen, anders ziet Google de pagina's als duplicaat.
import heroHoorn from '@/assets/feigro-dakdekking-westfriesland.webp';
import heroPurmerend from '@/assets/dakrenovatie-noordholland.webp';
import heroEnkhuizen from '@/assets/dakdekking-nederland-enkhuizen.webp';
import heroLelystad from '@/assets/dakdekker-brander.webp';
import heroAlmere from '@/assets/dakrenovatie-werk.webp';
import heroAlkmaar from '@/assets/dakinspectie-noord-holland.webp';
import heroZaandam from '@/assets/dakreparatie-werk.webp';
import type { FAQItem } from '@/types';

export interface LocationSection {
  heading: string;
  paragraphs: string[];
}

export interface LocationPage {
  slug: string;
  name: string;
  province: 'Noord-Holland' | 'Flevoland' | 'Utrecht';
  seoTitle: string;
  seoDescription: string;
  /** Volledige H1; het laatste woord (de plaatsnaam) wordt groen. */
  h1: string;
  heroSubtitle: string;
  heroImage: string;
  /** Verticale uitsnede van de hero-foto, bijv. '50% 15%' zodat een hoofd in beeld blijft. */
  heroImagePosition?: string;
  intro: LocationSection;
  local: LocationSection;
  /** Wijken en kernen waar we in en rond deze plaats werken. */
  areas: string[];
  /** Dienst-slugs die in deze plaats het meest gevraagd worden, in volgorde. */
  focusServices: string[];
  /** Projectslugs het dichtst bij deze plaats, in volgorde. */
  nearbyProjects: string[];
  faqs: FAQItem[];
}

export const locations: LocationPage[] = [
  {
    slug: 'hoorn',
    name: 'Hoorn',
    province: 'Noord-Holland',
    seoTitle: 'Dakdekker Hoorn | Plat dak, lekkage & renovatie',
    seoDescription:
      'Dakdekker in Hoorn nodig? FEIGRO herstelt lekkages, vernieuwt platte daken en onderhoudt daken in heel Hoorn en West-Friesland. Vraag vrijblijvend advies.',
    h1: 'Uw dakdekker in Hoorn',
    heroSubtitle:
      'Van de monumentale panden rond de Roode Steen tot de rijtjeswoningen in Kersenboogerd: wij houden daken in Hoorn droog.',
    heroImage: heroHoorn,
    intro: {
      heading: 'Dakwerk in Hoorn, vanuit West-Friesland',
      paragraphs: [
        'Hoorn ligt in ons eigen werkgebied. Vanuit Enkhuizen zijn we snel bij u, of het nu gaat om een lekkende dakkapel, een plat dak op een aanbouw of een volledig nieuw dakpakket op een bedrijfspand.',
        'We werken met twee vaste vakmensen, Tommie Feitsma en Jan Groen, die het werk zelf uitvoeren. U spreekt dus vooraf en tijdens de klus met dezelfde mensen die op uw dak staan.',
      ],
    },
    local: {
      heading: 'Oude binnenstad en nieuwbouwwijken vragen om een andere aanpak',
      paragraphs: [
        'In de historische binnenstad van Hoorn zien we veel oude kapconstructies, zinken goten en platte daken achter de gevel. Daar is voorzichtig werken en goed aansluiten op bestaande details belangrijk.',
        'In wijken als Kersenboogerd, Risdam en de Grote Waal hebben veel woningen platte daken op bergingen, garages en uitbouwen die inmiddels aan vervanging toe zijn. Een nieuwe laag bitumen of EPDM, eventueel met extra isolatie, verlengt de levensduur met tientallen jaren.',
      ],
    },
    areas: ['Binnenstad', 'Kersenboogerd', 'Risdam', 'Grote Waal', 'Bangert en Oosterpolder', 'Zwaag', 'Blokker'],
    focusServices: ['daklekkage', 'dakrenovatie', 'dakonderhoud', 'dakisolatie'],
    nearbyProjects: ['dakrenovatie-enkhuizen', 'dakrenovatie-hoogwoud', 'dakisolatie-ursem'],
    faqs: [
      {
        question: 'Werken jullie ook aan daken in de binnenstad van Hoorn?',
        answer:
          'Ja. We werken in de binnenstad aan platte daken, goten en aansluitingen. Bij monumentale panden stemmen we de materialen af op het pand en overleggen we vooraf wat er nodig is.',
      },
      {
        question: 'Hoe snel kunnen jullie bij een lekkage in Hoorn zijn?',
        answer:
          'Hoorn ligt dicht bij onze vestiging in Enkhuizen. Bel bij acute lekkage direct, dan kijken we wanneer we het snelst kunnen komen om het lek tijdelijk of definitief te dichten.',
      },
      {
        question: 'Doen jullie ook Zwaag en Blokker?',
        answer: 'Zeker. Zwaag, Blokker en de rest van de gemeente Hoorn vallen gewoon binnen ons vaste werkgebied.',
      },
    ],
  },
  {
    slug: 'purmerend',
    name: 'Purmerend',
    province: 'Noord-Holland',
    seoTitle: 'Dakdekker Purmerend | Platte daken & lekkages',
    seoDescription:
      'Betrouwbare dakdekker in Purmerend voor platte daken, bitumen, EPDM, dakisolatie en lekkages. FEIGRO werkt in Weidevenne, Overwhere en omgeving.',
    h1: 'Dakdekker voor Purmerend',
    heroSubtitle:
      'Platte daken, uitbouwen en VvE-complexen in Purmerend: vakkundig vernieuwd, geïsoleerd en lekvrij gemaakt.',
    heroImage: heroPurmerend,
    intro: {
      heading: 'Veel platte daken, veel ervaring',
      paragraphs: [
        'Purmerend is voor een groot deel na de jaren zestig gebouwd. Daardoor staan er veel woningen, flats en bedrijfspanden met een plat dak. Juist daar ligt onze specialiteit: bitumen- en EPDM-dakbedekking, isolatie en onderhoud.',
        'We komen eerst kijken, vertellen eerlijk of herstel volstaat of dat vervanging verstandiger is, en zetten dat helder op papier.',
      ],
    },
    local: {
      heading: 'Van rijtjeshuis tot appartementencomplex',
      paragraphs: [
        'In wijken als Overwhere, de Gors en Wheermolen zijn veel daken van de eerste generatie inmiddels aan het eind van hun levensduur. Blazen, scheuren en losliggende naden zijn vaak de eerste tekenen.',
        'In Weidevenne en Purmer-Zuid zijn de daken jonger, maar daar zien we regelmatig lekkages bij dakdoorvoeren en lichtkoepels. Voor VvE\'s in Purmerend maken we graag een meerjarenplan voor het onderhoud van het dak.',
      ],
    },
    areas: ['Centrum', 'Overwhere', 'Weidevenne', 'De Gors', 'Wheermolen', 'Purmer-Noord', 'Purmer-Zuid'],
    focusServices: ['bitumen-dakbedekking', 'epdm-dakbedekking', 'vve-vastgoedbeheer', 'daklekkage'],
    nearbyProjects: ['dakisolatie-ursem', 'dakrenovatie-hoogwoud', 'bitumensysteem-almere'],
    faqs: [
      {
        question: 'Wat is beter voor mijn platte dak in Purmerend: bitumen of EPDM?',
        answer:
          'Beide zijn goede keuzes. Bitumen is stevig en goed beloopbaar, EPDM is licht en naadloos. Na een inspectie adviseren we wat het beste past bij uw dak en uw wensen.',
      },
      {
        question: 'Werken jullie ook voor VvE\'s in Purmerend?',
        answer:
          'Ja. We inspecteren, onderhouden en vernieuwen daken van appartementencomplexen en stemmen de planning af met het bestuur of de beheerder.',
      },
      {
        question: 'Kan mijn dak in één keer worden geïsoleerd als het wordt vernieuwd?',
        answer:
          'Dat is vaak het slimste moment. Bij het vervangen van de dakbedekking leggen we er direct een isolatielaag onder, zodat u maar één keer de steiger en de overlast heeft.',
      },
    ],
  },
  {
    slug: 'enkhuizen',
    name: 'Enkhuizen',
    province: 'Noord-Holland',
    seoTitle: 'Dakdekker Enkhuizen | Lokaal dakbedrijf FEIGRO',
    seoDescription:
      'FEIGRO is dé dakdekker uit Enkhuizen. Lokaal gevestigd aan De Zwaan 40 voor lekkages, dakrenovatie, onderhoud en isolatie in heel Enkhuizen.',
    h1: 'Dakdekker uit Enkhuizen',
    heroSubtitle:
      'Gevestigd aan De Zwaan in Enkhuizen. Uw dak wordt verzorgd door vakmensen uit de eigen stad.',
    heroImage: heroEnkhuizen,
    heroImagePosition: '50% 15%',
    intro: {
      heading: 'Uw lokale dakdekker',
      paragraphs: [
        'FEIGRO is gevestigd in Enkhuizen. Dat betekent korte lijnen en weinig reistijd: bij een lekkage of storm zijn we snel ter plaatse, en voor een offerte komen we gewoon even langs.',
        'Achter FEIGRO staan Tommie Feitsma en Jan Groen, die samen jarenlange ervaring in dakwerk meebrengen. U heeft één vast aanspreekpunt, van eerste inspectie tot oplevering.',
      ],
    },
    local: {
      heading: 'Daken in een oude Zuiderzeestad',
      paragraphs: [
        'De binnenstad van Enkhuizen telt veel historische panden, met platte dakdelen, kilgoten en aansluitingen tegen oude gevels. Wind en vocht vanaf het IJsselmeer stellen hoge eisen aan het dakwerk.',
        'In wijken als de Gommerwijk en de Kadijken vernieuwen we geregeld platte daken van woningen en bergingen. Een voorbeeld is onze dakrenovatie in Enkhuizen, die u hieronder bij de projecten vindt.',
      ],
    },
    areas: ['Binnenstad', 'Gommerwijk', 'Kadijken', 'Oosterhaven', 'Westeinde', 'Haling', 'Bedrijventerrein Hoek-Noord'],
    focusServices: ['dakrenovatie', 'daklekkage', 'dakreparatie', 'dakonderhoud'],
    nearbyProjects: ['dakrenovatie-enkhuizen', 'dakrenovatie-hoogwoud', 'dakisolatie-ursem'],
    faqs: [
      {
        question: 'Waar zit FEIGRO precies in Enkhuizen?',
        answer: 'Onze vestiging is De Zwaan 40, 1601 MS Enkhuizen. Bel of mail ons gerust om een afspraak te maken.',
      },
      {
        question: 'Hebben jullie al eerder daken in Enkhuizen gerenoveerd?',
        answer:
          'Ja. Bij de projecten op deze pagina staat onder meer een volledige dakrenovatie in Enkhuizen, met foto\'s van voor en na het werk.',
      },
      {
        question: 'Kunnen jullie bij storm snel een noodreparatie doen?',
        answer:
          'Omdat we in Enkhuizen zitten, zijn we bij spoed meestal snel bij u. Bel direct, dan dichten we het lek en plannen we daarna het definitieve herstel.',
      },
    ],
  },
  {
    slug: 'lelystad',
    name: 'Lelystad',
    province: 'Flevoland',
    seoTitle: 'Dakdekker Lelystad | Bitumen, EPDM & dakisolatie',
    seoDescription:
      'Dakdekker in Lelystad voor platte daken, bitumen, EPDM, isolatie en lekkages. FEIGRO werkt in heel Lelystad en Flevoland. Vrijblijvende inspectie.',
    h1: 'Dakdekker in Lelystad',
    heroSubtitle:
      'Over de dijk naar Flevoland: wij vernieuwen en onderhouden platte daken in alle wijken van Lelystad.',
    heroImage: heroLelystad,
    heroImagePosition: '50% 12%',
    intro: {
      heading: 'Een stad vol platte daken',
      paragraphs: [
        'Lelystad is grotendeels vanaf de jaren zeventig gebouwd, met veel woningen, scholen en bedrijfspanden met een plat dak. Na veertig of vijftig jaar is de oorspronkelijke dakbedekking daar vaak versleten.',
        'Vanuit Enkhuizen rijden we via de Houtribdijk rechtstreeks naar Lelystad. Zo combineren we de aanpak van een kleine vakploeg met een vast werkgebied in Flevoland.',
      ],
    },
    local: {
      heading: 'Wind, open polder en jaren-zeventigdaken',
      paragraphs: [
        'In de open polder staat er flink wat wind op de daken. Goed verlijmde of mechanisch bevestigde dakbedekking en stevige randafwerking zijn in Lelystad daarom geen luxe.',
        'In wijken als de Atolwijk, de Zuiderzeewijk en de Waterwijk vervangen we oude daken vaak door een nieuw bitumen- of EPDM-systeem, gecombineerd met isolatie die voldoet aan de huidige eisen.',
      ],
    },
    areas: ['Centrum', 'Atolwijk', 'Zuiderzeewijk', 'Waterwijk', 'Boswijk', 'Lelystad-Haven', 'Warande'],
    focusServices: ['bitumen-dakbedekking', 'epdm-dakbedekking', 'dakisolatie', 'dakbedekking-vervangen'],
    nearbyProjects: ['bitumensysteem-almere', 'dakrenovatie-enkhuizen', 'dakrenovatie-hoogwoud'],
    faqs: [
      {
        question: 'Komen jullie echt vanuit Enkhuizen naar Lelystad?',
        answer:
          'Ja. Via de Houtribdijk is Lelystad voor ons dichtbij. Flevoland is een van onze vaste werkgebieden.',
      },
      {
        question: 'Mijn dak komt uit de jaren zeventig, moet het helemaal vervangen?',
        answer:
          'Niet altijd. Soms kan de bestaande laag worden overlaagd, soms is volledige vervanging beter. Na een inspectie hoort u eerlijk wat nodig is.',
      },
      {
        question: 'Werken jullie ook aan bedrijfspanden in Lelystad?',
        answer: 'Ja, we werken voor particulieren, VvE\'s en bedrijven, ook aan grotere platte daken van bedrijfspanden.',
      },
    ],
  },
  {
    slug: 'almere',
    name: 'Almere',
    province: 'Flevoland',
    seoTitle: 'Dakdekker Almere | Platte daken & bitumen',
    seoDescription:
      'Dakdekker in Almere voor bitumen, EPDM, dakrenovatie en lekkages. FEIGRO legde al een bitumensysteem in Almere. Bekijk het project en vraag advies.',
    h1: 'Dakdekker voor Almere',
    heroSubtitle:
      'In Almere Stad, Haven, Buiten en Poort: degelijk dakwerk voor woningen, VvE\'s en bedrijven.',
    heroImage: heroAlmere,
    intro: {
      heading: 'Al aan het werk in Almere',
      paragraphs: [
        'In Almere hebben we al een volledig bitumensysteem aangebracht; dat project vindt u verderop op deze pagina. Het laat zien hoe wij werken: eerst de ondergrond op orde, dan een dakbedekking die decennia meegaat.',
        'Almere groeit nog steeds, maar de eerste wijken zijn inmiddels zo oud dat veel daken aan vervanging toe zijn. Daar helpen we graag bij.',
      ],
    },
    local: {
      heading: 'Elk stadsdeel zijn eigen daken',
      paragraphs: [
        'In Almere Haven en de oudere delen van Almere Stad staan veel woningen uit de jaren zeventig en tachtig met platte daken op uitbouwen en bergingen. Daar zien we vaak versleten bitumen en lekkende aansluitingen.',
        'In Almere Buiten en Almere Poort draait het eerder om onderhoud, lekkages bij dakdoorvoeren en het verduurzamen van het dak met extra isolatie of een sedumdak.',
      ],
    },
    areas: ['Almere Stad', 'Almere Haven', 'Almere Buiten', 'Almere Poort', 'Almere Hout', 'Almere Pampus'],
    focusServices: ['bitumen-dakbedekking', 'dakrenovatie', 'daklekkage', 'dakisolatie'],
    nearbyProjects: ['bitumensysteem-almere', 'dakisolatie-ursem', 'dakrenovatie-enkhuizen'],
    faqs: [
      {
        question: 'Hebben jullie al eerder in Almere gewerkt?',
        answer: 'Ja. Bij de projecten op deze pagina staat een volledig bitumensysteem dat we in Almere hebben aangebracht.',
      },
      {
        question: 'Kan ik mijn platte dak in Almere laten vergroenen?',
        answer:
          'Vaak wel. We controleren eerst of de constructie het extra gewicht kan dragen en of de dakbedekking geschikt is als basis voor een sedumdak.',
      },
      {
        question: 'Werken jullie in alle stadsdelen van Almere?',
        answer: 'Ja, we werken in heel Almere, van Haven en Stad tot Buiten, Poort, Hout en Pampus.',
      },
    ],
  },
  {
    slug: 'alkmaar',
    name: 'Alkmaar',
    province: 'Noord-Holland',
    seoTitle: 'Dakdekker Alkmaar | Lekkage, renovatie & isolatie',
    seoDescription:
      'Dakdekker in Alkmaar voor daklekkage, dakrenovatie, isolatie en onderhoud. FEIGRO werkt in Alkmaar, Oudorp, Heiloo en omgeving. Vraag advies aan.',
    h1: 'Dakdekker in Alkmaar',
    heroSubtitle:
      'Rond de Kaasmarkt, in Oudorp of op een bedrijventerrein: wij lossen daklekkages op en vernieuwen daken in Alkmaar.',
    heroImage: heroAlkmaar,
    intro: {
      heading: 'Dakwerk in Alkmaar en omgeving',
      paragraphs: [
        'Alkmaar is een van de grootste steden in ons Noord-Hollandse werkgebied. We werken er aan woningen, VvE-complexen en bedrijfspanden, van kleine reparaties tot complete dakrenovaties.',
        'In de regio rond Alkmaar hebben we onder meer een dak in Ursem geïsoleerd en vernieuwd; dat project ziet u verderop op deze pagina.',
      ],
    },
    local: {
      heading: 'Historisch centrum en naoorlogse wijken',
      paragraphs: [
        'In de binnenstad van Alkmaar liggen veel platte dakdelen en goten verstopt achter historische gevels. Daar is een lekkage vaak lastig te vinden; met een grondige inspectie sporen we de oorzaak op.',
        'In wijken als de Hoef, Daalmeer, Oudorp en Huiswaarde vernieuwen we platte daken van woningen en garages, vaak in combinatie met isolatie om de energierekening omlaag te brengen.',
      ],
    },
    areas: ['Binnenstad', 'Oudorp', 'De Hoef', 'Daalmeer', 'Huiswaarde', 'Overdie', 'De Mare'],
    focusServices: ['daklekkage', 'dakrenovatie', 'dakisolatie', 'dakinspectie'],
    nearbyProjects: ['dakisolatie-ursem', 'dakrenovatie-hoogwoud', 'dakrenovatie-enkhuizen'],
    faqs: [
      {
        question: 'Mijn dak lekt maar ik zie niet waar. Kunnen jullie dat vinden?',
        answer:
          'Ja. Bij een inspectie controleren we naden, aansluitingen, doorvoeren en goten. Zo vinden we de echte oorzaak, ook als het water ergens anders binnenkomt dan waar het lekt.',
      },
      {
        question: 'Werken jullie ook in Heiloo en Heerhugowaard?',
        answer: 'Ja, de gemeenten rond Alkmaar, zoals Heiloo, Dijk en Waard en Bergen, vallen binnen ons werkgebied.',
      },
      {
        question: 'Hoe vaak moet een plat dak in Alkmaar worden gecontroleerd?',
        answer:
          'We adviseren een plat dak minimaal één keer per jaar te laten controleren en de afvoeren schoon te houden. Zo voorkomt u dat kleine schade uitgroeit tot een lekkage.',
      },
    ],
  },
  {
    slug: 'zaandam',
    name: 'Zaandam',
    province: 'Noord-Holland',
    seoTitle: 'Dakdekker Zaandam | Plat dak & daklekkage',
    seoDescription:
      'Dakdekker in Zaandam en de Zaanstreek voor platte daken, lekkages, bitumen en EPDM. FEIGRO werkt voor woningen, VvE\'s en bedrijven. Vraag advies.',
    h1: 'Dakdekker voor Zaandam',
    heroSubtitle:
      'Van houten Zaanse huizen tot flats en bedrijfspanden langs de Zaan: dakwerk dat tegen een stootje kan.',
    heroImage: heroZaandam,
    heroImagePosition: '50% 25%',
    intro: {
      heading: 'Dakwerk in Zaandam en de Zaanstreek',
      paragraphs: [
        'Zaandam heeft een bijzondere mix van bebouwing: karakteristieke houten huizen, naoorlogse flats en industriële panden langs de Zaan. Elk type vraagt om een eigen aanpak van het dak.',
        'Wij werken in heel Zaandam, met dezelfde vaste vakmensen van inspectie tot oplevering.',
      ],
    },
    local: {
      heading: 'Flats, uitbouwen en bedrijfsdaken',
      paragraphs: [
        'In wijken als Poelenburg, Kogerveld en de Rosmolenwijk staan veel portiekflats en woningen met grote platte daken. Bij VvE\'s zien we daar vaak achterstallig onderhoud, terwijl tijdig herstel veel duurder schadeherstel voorkomt.',
        'Bij de oudere Zaanse woningen draait het vaak om kleine platte daken op aanbouwen, dakkapellen en goten. Daar repareren of vernieuwen we de dakbedekking zonder het karakter van het huis aan te tasten.',
      ],
    },
    areas: ['Centrum', 'Poelenburg', 'Kogerveld', 'Rosmolenwijk', 'Westerwatering', 'Oude Haven', 'Pelders- en Hoornseveld'],
    focusServices: ['vve-vastgoedbeheer', 'daklekkage', 'dakreparatie', 'epdm-dakbedekking'],
    nearbyProjects: ['dakisolatie-ursem', 'bitumensysteem-almere', 'dakrenovatie-hoogwoud'],
    faqs: [
      {
        question: 'Doen jullie ook onderhoud voor VvE\'s in Zaandam?',
        answer:
          'Ja. We inspecteren het dak, leggen de staat vast en maken een onderhoudsplan, zodat de VvE weet welke kosten eraan komen.',
      },
      {
        question: 'Kunnen jullie een plat dak op een houten Zaans huis vernieuwen?',
        answer:
          'Ja. We kijken eerst naar de houten ondergrond en herstellen die waar nodig, en brengen daarna een nieuwe dakbedekking aan die goed aansluit op de bestaande details.',
      },
      {
        question: 'Werken jullie ook in de rest van de Zaanstreek?',
        answer: 'Ja, ook in onder meer Koog aan de Zaan, Zaandijk, Wormerveer en Krommenie.',
      },
    ],
  },
];

export function getLocation(slug: string): LocationPage | undefined {
  return locations.find((l) => l.slug === slug);
}
