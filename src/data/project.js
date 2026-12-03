/**
 * Sofabord — Projektdata og tekster
 * ---------------------------------------------------------------------------
 * Her kan du redigere tekster, fakta og billedpladser på siden.
 *
 * Sådan tilføjer du billeder af det færdige bord:
 * 1. Læg billederne i mappen `public/media/faerdig/` (fx `01.jpg`, `02.jpg`).
 * 2. Sæt `hero.image.src` til fx `'./media/faerdig/01.jpg'` for at bruge et
 *    færdigbillede på forsiden øverst.
 * 3. Udfyld `finished.images` nedenfor med stier og billedtekster til de tre
 *    pladser i sektionen "Det færdige bord".
 */
export const PROJECT = {
  title: 'Sofabord',
  projectName: '3xR',
  subtitle: 'Eg og linoleum · fire udtræksbakker',
  maker: 'Christopher & Jonas',
  year: '2026',
  // Valgfri fast adresse til QR-koden (lad stå tom for automatisk at bruge sidens egen URL)
  liveUrl: '',
  inspiration: {
    designer: 'Bernard Vuarnesson',
    brand: 'Sculptures Jeux',
    url: 'https://sculpturesjeux.com/en/product/catalogue/tetra/',
  },
  hero: {
    eyebrow: '3xR · 2026',
    lead: 'Et kvadratisk sofabord på 585 × 585 × 310 mm i europæisk hvideg med fire bakker i linoleum, bygget under projektet 3xR.',
    image: {
      // Sæt til fx './media/faerdig/01.jpg', når billedet af det færdige bord er klar
      src: '',
      fallbackSrc: './media/billeder/18-stel-og-topplade-3.jpg',
      alt: 'Sofabordet',
    },
  },
  about: {
    heading: 'Om projektet',
    paragraphs: [
      'Et lavt, kvadratisk sofabord, hvor fire bakker gemmer sig under bordpladen og kan trækkes ud til hver sin side.',
      'Projektet 3xR står for Reduce, Reuse, Recycle – både den europæiske hvideg og linoleummen er restpartier, og overfladen er behandlet med bivoks. Udgangspunktet er Bernard Vuarnessons klassiske konstruktion for Sculptures Jeux, fortolket med vores egne materialer og samlinger.',
    ],
    facts: [
      { label: 'Projekt', value: '3xR — Reduce, Reuse, Recycle' },
      { label: 'Udført af', value: 'Christopher & Jonas' },
      { label: 'Mål', value: '585 × 585 × 310 mm' },
      { label: 'Materialer', value: 'Europæisk hvideg (restparti), MDF og linoleum (restparti)' },
      { label: 'Samlinger', value: 'Dyvler, domino samt not og fals i bakkerne' },
      { label: 'Overflade', value: 'Bivoks' },
      { label: 'Tidsforbrug', value: '9 dage' },
      { label: 'Materialepris', value: '854,61 kr.' },
    ],
  },
  model: {
    heading: 'Sådan virker bakkerne',
    intro: 'Fire bakker i hver sit lag – én til hver side.',
  },
  process: {
    heading: 'Processen',
    intro: '',
    chapters: [
      {
        title: 'Limning af siderne',
        mediaIds: ['video-08', 'stavlimning-emner'],
        text: 'Vi stavlimede emnerne til siderne i europæisk hvideg i tvinger.',
      },
      {
        title: 'Fræsning af sidernes pløjninger',
        mediaIds: ['video-07', 'video-09'],
        text: 'Inden bakkerne overhovedet blev lavet, fræsede vi pløjningerne i hele sidernes længde, så bakkerne senere kan glide i dem.',
      },
      {
        title: 'Bakkesiderne',
        mediaIds: ['emner'],
        text: 'Bakkesiderne i hvideg med fræset glidespor, not til pladerne og dominohuller til samlingerne.',
      },
      {
        title: 'Prøvesamling',
        mediaIds: ['proevesamling'],
        text: 'Før overfladebehandling og limning prøvesamlede vi stel, bordplade og bakkerammer for at tjekke mål, pasform og udtræk.',
      },
      {
        title: 'Overfladebehandling',
        mediaIds: ['overflade'],
        text: 'Herefter behandlede vi emnerne med bivoks og dækkede limfladerne af med tape.',
      },
      {
        title: 'Limning af stellet',
        mediaIds: ['limning'],
        text: 'Stellet blev limet op i tvinger, så alle fire lag sad helt i vinkel.',
      },
      {
        title: 'Fire bakker',
        mediaIds: ['bakker'],
        text: 'Til sidst samlede vi de fire bakker med not og fals i egetræsrammerne og plader beklædt med restparti-linoleum.',
      },
    ],
  },
  finished: {
    heading: 'Det færdige bord',
    text: 'Sofabordet samlet – lukket, med udtræk og i detalje.',
    // Udskift med endelige billeder fra public/media/faerdig/ (fx './media/faerdig/01.jpg'), når de er klar
    images: [
      {
        src: './media/billeder/18-stel-og-topplade-3.jpg',
        alt: 'Det samlede sofabord i europæisk hvideg',
        caption: 'Samlet stel og stavlimet topplade',
      },
      {
        src: './media/billeder/04-proevesamling.jpg',
        alt: 'Sofabordet med bakkerammer trukket ud',
        caption: 'Med bakkerammer trukket ud',
      },
      {
        src: './media/billeder/19-hjoernedetalje.jpg',
        alt: 'Hjørnedetalje af det samlede sofabord',
        caption: 'Hjørnedetalje med endetræ og pløjninger',
      },
    ],
  },
  prices: {
    heading: 'Materialer og pris',
    intro: 'Opdateret prisoversigt over materialerne.',
    columns: [
      'Delemne',
      'Skæremål (antal × L × B × T)',
      'Valgt materiale fra prislisten',
      'Antal / mængde',
      'Pris',
    ],
    groups: [
      {
        title: 'Eg (restparti)',
        subtotalLabel: 'Eg i alt',
        subtotal: '428,00 kr.',
        rows: [
          {
            part: 'Topplade (stavlimet)',
            cut: '10 × 605 × 58,5 × 25 mm',
            material: 'Eur. hvideg 870 × 60 × 27 mm (12 kr.)',
            qty: '10 stk. (el. 5 stk. 1220 × 60 × 32)',
            price: '120,00 kr.',
          },
          {
            part: 'Sokkel',
            cut: '2 × 605 × 32 × 30 mm',
            material: 'Eur. hvideg 920 × 80 × 32 mm (24 kr.)',
            qty: '1 stk. (flækkes til 2 bredder)',
            price: '24,00 kr.',
          },
          {
            part: 'Sider (4 lag)',
            cut: '8 × 605 × 63 × 30 mm',
            material: 'Eur. hvideg 920 × 80 × 32 mm (24 kr.)',
            qty: '8 stk.',
            price: '192,00 kr.',
          },
          {
            part: 'Bakkeramme – langsider',
            cut: '8 × 605 × 29 × 21,5 mm',
            material: 'Eur. hvideg 1220 × 60 × 32 mm (24 kr.)',
            qty: '2 stk. (2 længder × 2 flækket)',
            price: '48,00 kr.',
          },
          {
            part: 'Bakkeramme – endestykker',
            cut: '8 × 509 × 29 × 22 mm',
            material: 'Eur. hvideg 1120 × 60 × 32 mm (22 kr.)',
            qty: '2 stk. (2 længder × 2 flækket)',
            price: '44,00 kr.',
          },
        ],
      },
      {
        title: 'Plader',
        subtotalLabel: 'Plader i alt',
        subtotal: '426,61 kr.',
        rows: [
          {
            part: 'Bakkeplader – kerne',
            cut: '4 × 561 × 509 × 4 mm',
            material: 'MDF-plade 4 mm (23,50 kr./m²)',
            qty: '1,142 m²',
            price: '26,84 kr.',
          },
          {
            part: 'Bakkeplader – belægning',
            cut: '4 × 561 × 509 mm (2 sider)',
            material: 'Linoleum, restparti (175,00 kr./m²)',
            qty: '2,284 m²',
            price: '399,77 kr.',
          },
        ],
      },
    ],
    totalLabel: 'Samlet pris i alt',
    total: '854,61 kr.',
  },
  credits: {
    heading: 'Bag projektet',
    mediaId: 'limning-thumbs',
    text: 'Sofabordet er bygget af Christopher og Jonas på 9 dage under projektet 3xR – med fokus på enkelt snedkerhåndværk og brug af restpartier i både eg og linoleum.',
  },
};
