/**
 * TETRA — Projektdata og tekster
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
  title: 'Tetra',
  subtitle: 'Sofabord i eg og linoleum',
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
    lead: 'Et lavt, kvadratisk sofabord i eg med fire udtræksbakker i linoleum. Frit fortolket efter Bernard Vuarnessons Tetra for Sculptures Jeux.',
    image: {
      // Sæt til fx './media/faerdig/01.jpg', når billedet af det færdige bord er klar
      src: '',
      fallbackSrc: './media/billeder/02-limning-af-stel.jpg',
      alt: 'Sofabordet Tetra',
    },
  },
  about: {
    heading: 'Om projektet',
    paragraphs: [
      'Tetra er et lavt, kvadratisk sofabord, hvor fire bakker gemmer sig under bordpladen. Når de trækkes ud, bliver bordet større – og når de skubbes ind igen, står det som en enkel, lukket kube.',
      'Bordet er bygget som [skoleprojekt / svendeprøve] på [skolens navn]. Udgangspunktet er Bernard Vuarnessons Tetra fra 1970’erne, som jeg har fortolket med mine egne materialer og samlinger.',
    ],
    facts: [
      { label: 'Materialer', value: 'Eg og møbellinoleum' },
      { label: 'Mål', value: '[B × D × H cm]' },
      { label: 'Samlinger', value: '[fx dyvler, dominoer, fer og not]' },
      { label: 'Overflade', value: '[fx hårdvoksolie]' },
      { label: 'Tidsforbrug', value: '[antal timer]' },
      { label: 'Udført af', value: 'Christopher Wood' },
      { label: 'Skole', value: '[Skolens navn]' },
    ],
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
  credits: {
    heading: 'Bag projektet',
    mediaId: 'limning-thumbs',
    text: 'Bordet er lavet af Christopher Wood, [elev/lærling] på [skolens navn]. Tak til [lærer / værksted] for vejledning undervejs.',
  },
};
