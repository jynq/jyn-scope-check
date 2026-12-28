# ScopeCheck

**Demo:** https://scope-check.jyn.com.pl/

Opisujesz funkcję jednym zdaniem, a aplikacja rozbija ją na ekrany, przypadki brzegowe, pytania do API i widełki godzin. Każda odpowiedź na pytanie zmienia wynik. Funkcje można też wybrać z listy, bez pisania.

Przycisk „Wyślij jako zapytanie” otwiera formularz na jyn.com.pl z wpisanym zakresem. Treść idzie w adresie po znaku `#`, więc nie trafia na serwer przed wysłaniem formularza.

Działa w całości w przeglądarce: bez backendu, klucza API i wysyłania opisu na serwer. Interfejs jest po polsku i angielsku, w białym i czarnym motywie.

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

Godziny pochodzą z katalogu w `src/core/catalog.ts`. **Są przykładowe i wymagają kalibracji przed publikacją.**

- Pytanie bez odpowiedzi podnosi tylko górną granicę.
- Odpowiedź, która dokłada pracy, podnosi dolną.
- Odpowiedź, która upraszcza, obniża górną.
- Kwota „od” to dolna granica razy stawka z `src/core/estimate.ts` (100 zł netto).

Ceny pochodzą z cennika na jyn.com.pl i są w `src/core/project.ts`. Przy zmianie cennika trzeba je poprawić w obu miejscach.

| Rodzaj projektu        | Cena            | Kiedy                                                  |
| ---------------------- | --------------- | ------------------------------------------------------ |
| Nowa aplikacja         | od 8000 zł      | domyślnie; dochodzi pozycja „Start nowej aplikacji”    |
| Strona firmowa         | od 3000 zł      | gdy zakres to strona, blog, języki, mapa lub formularz |
| Rozbudowa istniejącego | od 100 zł/godz. | tylko gdy klient sam ją wybierze                       |

Suma nigdy nie schodzi poniżej ceny z cennika.

## Jakość rozpoznawania

| Język | Opisy trafione co do joty | Precyzja | Czułość |
| ----- | ------------------------- | -------- | ------- |
| PL    | 20 z 23                   | 1,00     | 0,91    |
| EN    | 20 z 23                   | 1,00     | 0,89    |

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

Dopisz wpis w `src/core/catalog.ts` (pole `group` decyduje, gdzie pokaże się na liście) i opis testowy w `src/core/__tests__/briefs.ts`. Wzorce działają na tekście małymi literami i bez polskich znaków.

## Publikacja

`.github/workflows/ci.yml` uruchamia lint, testy i build, a po pushu na `main` publikuje stronę na GitHub Pages. W ustawieniach repo: Pages → Source: GitHub Actions.

## Dalej

Tryb AI przez Cloudflare Worker: model wybiera tylko funkcje z katalogu, a godziny nadal liczy ten sam kod.

Font Space Grotesk na licencji OFL (`src/fonts/OFL.txt`).
