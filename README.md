# ScopeCheck

**Demo:** https://scope-check.jyn.com.pl/

Klient wybiera rodzaj projektu, zaznacza funkcje i usługi, odpowiada na kilka pytań i dostaje zakres, widełki godzin i kwotę „od”. Może też opisać projekt własnymi słowami, a aplikacja sama rozpozna funkcje.

Działa w całości w przeglądarce: bez backendu, klucza API i wysyłania opisu na serwer. Interfejs jest po polsku i angielsku, w białym i czarnym motywie.

Przycisk „Przenieś do formularza” otwiera formularz na jyn.com.pl z wpisanym zakresem. Treść idzie w adresie po znaku `#`, więc nie trafia na serwer przed wysłaniem formularza.

## Osadzenie w jyn.com.pl

Strona otwiera aplikację w oknie przez `?embed=<adres strony>&lang=pl&theme=dark`. Aplikacja ukrywa wtedy nagłówek i rozmawia ze stroną przez `postMessage`:

| Kierunek     | Wiadomość                                  | Kiedy                              |
| ------------ | ------------------------------------------ | ---------------------------------- |
| do strony    | `scope-check:ready`                        | aplikacja się załadowała           |
| do strony    | `scope-check:submit` z `message` i `topic` | kliknięto „Przenieś do formularza” |
| do strony    | `scope-check:close`                        | naciśnięto Esc                     |
| do aplikacji | `scope-check:theme` z `theme`              | zmienił się motyw strony           |

Dozwolone adresy są w `src/embed.ts`. Na innych stronach aplikacja działa jak zwykle, z nagłówkiem.

## Uruchomienie

Wymaga Node 22 lub nowszego.

```bash
npm install
npm run dev     # serwer deweloperski
npm test        # wszystkie testy
npm run eval    # jakość rozpoznawania na 46 opisach
npm run build   # sprawdzenie typów i build do dist/
```

## Jak liczone są widełki

Godziny są w `src/core/catalog.ts`, a źródła i pełna tabela w [`docs/pricing.md`](docs/pricing.md).

- Pytanie bez odpowiedzi podnosi tylko górną granicę.
- Odpowiedź, która dokłada pracy, podnosi dolną.
- Odpowiedź, która upraszcza, obniża górną.
- Backend liczy się osobno, z wybranych funkcji: gotowy, dostarczony przez kogoś innego albo prosty, do zbudowania (usługa eksperymentalna).
- Kwota „od” to dolna granica razy 100 zł netto.

Ceny minimalne pochodzą z cennika na jyn.com.pl i są w `src/core/project.ts`. Przy zmianie cennika trzeba je poprawić w obu miejscach.

| Rodzaj projektu    | Cena            | Kiedy                                                                 |
| ------------------ | --------------- | --------------------------------------------------------------------- |
| Nowa aplikacja     | od 8000 zł      | domyślnie                                                             |
| Strona firmowa     | od 3000 zł      | rozpoznana z opisu albo wybrana; funkcje aplikacji są wtedy odkładane |
| Istniejący projekt | od 100 zł/godz. | wybrany albo gdy zakres to same usługi, np. audyt                     |

## Jakość rozpoznawania

| Język | Opisy trafione co do joty | Precyzja | Czułość |
| ----- | ------------------------- | -------- | ------- |
| PL    | 20 z 23                   | 1,00     | 0,91    |
| EN    | 20 z 23                   | 1,00     | 0,90    |

Wzorce były poprawiane na tych samych opisach, więc na nowych tekstach wynik będzie niższy. Nietrafione opisy zostały w zestawie celowo, np. „każdy szef widzi tylko swój dział” (role bez słowa „rola”). Takich zdań słowa kluczowe nie rozpoznają i to jest punkt odniesienia dla trybu AI.

Test w CI wymaga precyzji co najmniej 0,95 i czułości co najmniej 0,8. Błędnie dodana pozycja szkodzi bardziej niż brakująca, bo podnosi wycenę.

## Architektura

```
src/
├─ core/     czysty TypeScript: katalog, rozpoznawanie, wycena
├─ share/    zakres ↔ link, wiadomość do formularza, eksport do Markdown
├─ i18n/     pl.ts, en.ts
├─ ui/       React + Zustand
└─ styles/   SCSS, oba motywy na zmiennych CSS
```

- `tsconfig.pure.json` kompiluje `src/core` bez biblioteki DOM, więc użycie `window` w rdzeniu nie przejdzie builda.
- Brak tłumaczenia w dowolnym języku to błąd kompilacji.
- Stan zakresu jest w adresie po znaku `#`, którego przeglądarka nie wysyła na serwer.
- „Bez logowania” wyklucza logowanie, a „bez logowania i płatności” wyklucza jedno i drugie.

### Jak dodać funkcję

Każde pytanie musi być zrozumiałe bez kontekstu i mieć `hint`, czyli proste wyjaśnienie z przykładem.

Dopisz wpis w `src/core/catalog.ts` (pole `group` decyduje, gdzie pokaże się na liście) i opis testowy w `src/core/__tests__/briefs.ts`. Wzorce działają na tekście małymi literami i bez polskich znaków.

## Publikacja

`.github/workflows/ci.yml` uruchamia lint, testy i build, a po pushu na `main` publikuje stronę na GitHub Pages. W ustawieniach repo: Pages → Source: GitHub Actions.

## Dalej

Tryb AI przez Cloudflare Worker: model wybiera tylko funkcje z katalogu, a godziny nadal liczy ten sam kod.

Font Space Grotesk na licencji OFL (`src/fonts/OFL.txt`).
