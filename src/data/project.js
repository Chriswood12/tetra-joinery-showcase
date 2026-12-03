/**
 * Sofabord — Projektdata og tekster
 * ---------------------------------------------------------------------------
 * Her kan du redigere alle tekster, fakta og billedpladser på siden.
 *
 * Tekst i [kantede parenteser] er pladsholdere, som er markeret tydeligt på
 * hjemmesiden, så du nemt kan finde og udskifte dem med de rigtige oplysninger.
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
  subtitle: 'I eg og linoleum med fire udtræksbakker',
  maker: 'Christopher Wood',
  school: '[Skolens navn]',
  year: '2026',
  inspiration: {
    designer: 'Bernard Vuarnesson',
    brand: 'Sculptures Jeux',
    url: 'https://sculpturesjeux.com/en/product/catalogue/tetra/',
  },
  hero: {
    eyebrow: 'Snedkerprojekt · 2026',
    lead: 'Et lavt, kvadratisk sofabord i europæisk hvideg med fire bakker i linoleum, der kan trækkes ud til hver sin side.',
    image: {
      // Sæt til fx './media/faerdig/01.jpg', når billedet af det færdige bord er klar
      src: '',
      fallbackSrc: './media/billeder/02-limning-af-stel.jpg',
      alt: 'Sofabordet',
    },
  },
  about: {
    heading: 'Om projektet',
    paragraphs: [
      'Sofabordet er lavt og kvadratisk, og under bordpladen gemmer sig fire bakker. Når de trækkes ud, bliver bordet større – og når de skubbes ind igen, står det som en enkel, lukket kube.',
      'Bordet er bygget som [skoleprojekt / svendeprøve] på [skolens navn]. Udgangspunktet er et klassisk design af Bernard Vuarnesson for Sculptures Jeux fra 1970’erne, som jeg har fortolket med mine egne materialer og samlinger.',
    ],
    facts: [
      { label: 'Materialer', value: 'Europæisk hvideg, MDF og linoleum' },
      { label: 'Mål', value: '[B × D × H cm]' },
      { label: 'Samlinger', value: '[fx dyvler, dominoer, fer og not]' },
      { label: 'Overflade', value: '[fx hårdvoksolie]' },
      { label: 'Tidsforbrug', value: '[antal timer]' },
      { label: 'Materialepris', value: '854,61 kr.' },
      { label: 'Udført af', value: 'Christopher Wood' },
      { label: 'Skole', value: '[Skolens navn]' },
    ],
  },
  model: {
    heading: 'Sådan virker bakkerne',
    intro: 'Fire bakker i hver sit lag – hver bakke trækkes ud til sin egen side.',
  },
  process: {
    heading: 'Fra emne til bord',
    intro: 'Et udpluk af de vigtigste trin undervejs på værkstedet.',
    chapters: [
      {
        title: 'Emner og samlinger',
        mediaId: 'emner',
        text: 'Rammeemnerne er høvlet, profileret og fræset til samlinger, før noget bliver limet.',
      },
      {
        title: 'Limning af stellet',
        mediaId: 'limning',
        text: 'Stellet limes op i tvinger. Alt skal være i vinkel – ellers kan bakkerne ikke glide.',
      },
      {
        title: 'Prøvesamling',
        mediaId: 'proevesamling',
        text: 'Bordplade og bakkerammer prøves sammen, så proportioner og udtræk kan tjekkes.',
      },
      {
        title: 'Fire bakker',
        mediaId: 'bakker',
        text: 'Hver af de fire bakker får en ramme i eg med et felt i linoleum.',
      },
      {
        title: 'Overfladebehandling',
        mediaId: 'overflade',
        text: 'Til sidst får listerne overfladebehandling, før bordet samles endeligt.',
      },
    ],
  },
  finished: {
    heading: 'Det færdige bord',
    text: 'Bordet samlet – med bakkerne skubbet ind og trukket ud.',
    // Læg billeder i public/media/faerdig/ og udfyld src (fx './media/faerdig/01.jpg')
    images: [
      { src: '', alt: 'Det færdige sofabord', caption: '' },
      { src: '', alt: 'Det færdige sofabord med bakkerne trukket ud', caption: '' },
      { src: '', alt: 'Detalje af det færdige sofabord', caption: '' },
    ],
  },
  prices: {
    heading: 'Materialer og pris',
    intro: 'Opdateret prisoversigt over materialerne til bordet.',
    columns: [
      'Delemne',
      'Skæremål (antal × L × B × T)',
      'Valgt materiale fra prislisten',
      'Antal / mængde',
      'Pris',
    ],
    groups: [
      {
        title: 'Eg',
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
    text: 'Bordet er lavet af Christopher Wood, [elev/lærling] på [skolens navn]. Tak til [lærer / værksted] for vejledning undervejs.',
  },
};
