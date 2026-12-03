# Sofabord i eg og linoleum

Præsentationsside til snedkerprojekt af Christopher Wood — inspireret af Bernard Vuarnessons sofabord for [Sculptures Jeux](https://sculpturesjeux.com/en/product/catalogue/tetra/).

## Kør lokalt

```bash
npm install
npm run dev
```

Byg til produktion:

```bash
npm run build
```

## Tilføj billeder af det færdige bord

1. Læg dine billeder i mappen [`public/media/faerdig/`](./public/media/faerdig/) (fx `01.jpg`, `02.jpg`, `03.jpg`).
2. Åbn [`src/data/project.js`](./src/data/project.js):
   - Sæt `hero.image.src` til `'./media/faerdig/01.jpg'` (erstatter det midlertidige byggebillede på forsiden).
   - Udfyld de tre pladser under `finished.images` med stier (`'./media/faerdig/...'`), `alt`-tekst og eventuelle billedtekster.

## Ret tekster, fakta og billedtekster

- **Tekster, fakta og prisoversigt**: Rediger [`src/data/project.js`](./src/data/project.js). Alle værdier i `[kantede parenteser]` er pladsholdere (mål, samlinger, overflade, tidsforbrug, skole), som vises med stiplede linjer på siden, indtil de bliver udfyldt.
- **3D-modellens udtræk**: Juster `MAX_EXT` i [`src/components/tableModel.js`](./src/components/tableModel.js), hvis bakkerne trækker længere eller kortere ud på dit bord.
- **Billed- og videotekster i galleriet**: Rediger [`src/data/media.js`](./src/data/media.js).

## Publicering på Vercel

Siden bygges automatisk af Vercel ved hvert push til `main` (`npm run build` → `dist/`). Indstillingerne ligger i [`vercel.json`](./vercel.json).
