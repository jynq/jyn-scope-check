/**
 * Lower case without diacritics. Works on UTF-16 units and keeps the length,
 * so an offset in the folded text points at the same place in the original.
 */
export function fold(s: string): string {
  let out = ''
  for (let i = 0; i < s.length; i++) {
    const c = s[i].toLowerCase()[0]
    out += c === 'ł' ? 'l' : c.normalize('NFD')[0]
  }
  return out
}

/** Words of a brief that say nothing about a feature, so they are not reported as unrecognised. Folded. */
export const FILLER = new Set(
  `albo ale ani aplikacja aplikacje aplikacji aplikacje bardzo bedzie beda chce chcemy chcialbym czyli dla gdzie jest jako jakas jakis
  klient klienta klientow klientom kazdy ktora ktore ktory lub mamy mozna moga moja moje musi nasza nasze nasz nowa nowe nowy oraz osob osoby
  potrzebna potrzebne potrzebuje potrzebujemy prosta proste prosty przez przy strona strone strony swoje system tylko tych tego uzytkownik uzytkownikow wiem
  zrobic zeby firma firmy firmowa wraz razem
  also and any app application but can clients company customer customers each every for from have into just like more must need needs only our
  page people platform should simple site some that the their them they this tool user users want website when where which with without would`
    .split(/\s+/)
    .filter(Boolean),
)
