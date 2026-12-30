# ScopeCheck

[English](README.md) | **Polski**

Klient wybiera rodzaj projektu i funkcje, odpowiada na kilka pytań i dostaje zakres, widełki godzin oraz kwotę „od”. Projekt można też opisać własnymi słowami. Wszystko działa w przeglądarce, po polsku i angielsku.

**Demo:** https://scope-check.jyn.com.pl

## Jak liczona jest wycena

- godziny są w `src/core/catalog.ts`, źródła w [docs/pricing.md](docs/pricing.md)
- pytanie bez odpowiedzi podnosi tylko górną granicę
- kwota „od” to dolna granica razy 100 zł netto za godzinę, z minimami w `src/core/project.ts`
- rozpoznawanie tekstu opiera się na słowach kluczowych: precyzja 1,00, czułość około 0,9 na 46 przykładowych opisach; CI wymaga 0,95 i 0,8

## Osadzanie

`?embed=<adres strony>&lang=pl&theme=dark` ukrywa nagłówek i stopkę oraz łączy się ze stroną przez `postMessage` (`scope-check:ready`, `:submit`, `:close`, `:theme`). Dozwolone adresy są w `src/embed.ts`.

## Instalacja

Wymaga Node.js 22 lub nowszego.

```bash
git clone https://github.com/jynq/jyn-scope-check.git
cd jyn-scope-check
npm install
npm run dev
```

## Testy i build

```bash
npm test
npm run eval
npm run build
```

Aby dodać funkcję, dopisz wpis w `src/core/catalog.ts` i przykładowy opis w `src/core/__tests__/briefs.ts`. Push na `main` publikuje stronę na GitHub Pages. Font Space Grotesk: OFL (`src/fonts/OFL.txt`).
