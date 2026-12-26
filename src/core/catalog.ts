import type { Feature } from './types'

/**
 * Hours are SAMPLE values, to be calibrated against finished projects.
 * Patterns run on folded text (see text.ts), so they contain no Polish letters.
 */
export const CATALOG: readonly Feature[] = [
  {
    id: 'table',
    name: { pl: 'Lista danych', en: 'Data list' },
    pattern:
      /\b(?:list[aeyi]?\b|liste\b|tabel\w*|tables?\b(?! (book|reserv))|panel\w*|admin\w*|zarzadz\w*|manag(e|ing|ement)\b|katalog\w*|catalog\w*|produkt\w*|products?\b|sklep\w*|shops?\b|store\b|zamowien\w*|orders\b|histori\w*|history\b)/g,
    hours: { min: 8, max: 14 },
    screens: [
      { pl: 'Lista z paginacją', en: 'Paginated list' },
      { pl: 'Szczegóły rekordu', en: 'Record details' },
    ],
    edgeCases: [
      { pl: 'Pusta lista przy pierwszym wejściu', en: 'Empty list on first visit' },
      { pl: 'Bardzo długie nazwy na telefonie', en: 'Very long names on a phone' },
    ],
    questions: [
      {
        id: 'table.size',
        text: { pl: 'Czy rekordów może być ponad 1000?', en: 'Can there be more than 1,000 records?' },
        addsWhen: 'yes',
        hours: 6,
      },
    ],
  },
  {
    id: 'filter',
    name: { pl: 'Filtrowanie', en: 'Filtering' },
    pattern: /\b(?:(prze)?filtr\w*|filter\w*|sortow\w*|sort(ing|ed|able)?\b)/g,
    needs: 'table',
    hours: { min: 4, max: 8 },
    screens: [{ pl: 'Panel filtrów, na telefonie wysuwany', en: 'Filter panel, a drawer on phones' }],
    edgeCases: [
      { pl: 'Zero wyników i szybkie czyszczenie filtrów', en: 'No results, with one-tap reset' },
      { pl: 'Filtry zostają w linku po odświeżeniu', en: 'Filters survive a reload in the link' },
    ],
    questions: [
      {
        id: 'filter.server',
        text: { pl: 'Czy filtrowanie robi serwer?', en: 'Does the server do the filtering?' },
        addsWhen: 'no',
        hours: 4,
      },
    ],
  },
  {
    id: 'search',
    name: { pl: 'Wyszukiwarka', en: 'Search' },
    pattern: /\b(?:wyszuk\w*|szuka(?!m\b)\w*|search\w*)/g,
    needs: 'table',
    hours: { min: 4, max: 9 },
    screens: [{ pl: 'Pole z podpowiedziami', en: 'Search box with suggestions' }],
    edgeCases: [
      { pl: 'Literówki i brak polskich znaków', en: 'Typos and missing diacritics' },
      { pl: 'Stara odpowiedź przychodzi po nowej', en: 'An old response arrives after a new one' },
    ],
    questions: [
      {
        id: 'search.semantic',
        text: {
          pl: 'Czy ma rozumieć opisy, a nie tylko nazwy?',
          en: 'Should it understand descriptions, not just names?',
        },
        addsWhen: 'yes',
        hours: 16,
      },
    ],
  },
  {
    id: 'export',
    name: { pl: 'Eksport do pliku', en: 'File export' },
    pattern: /\b(?:(wy)?eksport\w*|export\w*|csv\b|xlsx?\b|excel\w*)/g,
    needs: 'table',
    hours: { min: 3, max: 6 },
    screens: [{ pl: 'Okno wyboru kolumn i zakresu', en: 'Column and range picker' }],
    edgeCases: [
      { pl: 'Polskie znaki i średniki w Excelu', en: 'Diacritics and separators in Excel' },
      { pl: 'Eksport respektuje aktywne filtry', en: 'Export respects active filters' },
    ],
    questions: [
      {
        id: 'export.size',
        text: { pl: 'Czy eksport obejmie więcej niż 10 tys. wierszy?', en: 'Will exports exceed 10,000 rows?' },
        addsWhen: 'yes',
        hours: 6,
      },
    ],
  },
  {
    id: 'roles',
    name: { pl: 'Role i uprawnienia', en: 'Roles and permissions' },
    pattern: /\b(?:rol(a|e|i|y|ami|ach)?\b|roles\b|uprawni\w*|permissions?\b)/g,
    hours: { min: 10, max: 18 },
    screens: [
      { pl: 'Lista ról', en: 'Role list' },
      { pl: 'Macierz uprawnień', en: 'Permission matrix' },
      { pl: 'Przypisanie roli do osoby', en: 'Assign a role to a person' },
    ],
    edgeCases: [
      { pl: 'Ostatni administrator odbiera sobie dostęp', en: 'The last admin removes their own access' },
      { pl: 'Uprawnienia zmieniają się w trakcie sesji', en: 'Permissions change during a session' },
      { pl: 'Usunięcie roli, którą ktoś ma', en: 'Deleting a role someone holds' },
    ],
    questions: [
      {
        id: 'roles.custom',
        text: { pl: 'Czy klient może tworzyć własne role?', en: 'Can customers create their own roles?' },
        addsWhen: 'yes',
        hours: 10,
      },
      {
        id: 'roles.api',
        text: {
          pl: 'Czy API zwraca uprawnienia zalogowanej osoby?',
          en: 'Does the API return the current user’s permissions?',
        },
        addsWhen: 'no',
        hours: 4,
      },
    ],
  },
  {
    id: 'login',
    name: { pl: 'Logowanie', en: 'Sign-in' },
    pattern:
      /\b(?:(za)?logow\w*|log(ging)?[ -]?in\b|sso\b|sign[ -]?(in|up)\b|rejestracj\w*|zarejestr\w*|register(ing)?\b|(o)?auth(entication|orization)?\b|kont(o|a) (klienta|uzytkownika)|user accounts?\b)/g,
    hours: { min: 6, max: 12 },
    screens: [
      { pl: 'Logowanie', en: 'Sign-in' },
      { pl: 'Reset hasła', en: 'Password reset' },
    ],
    edgeCases: [
      { pl: 'Link do resetu wygasł', en: 'Reset link has expired' },
      { pl: 'Powrót na stronę sprzed logowania', en: 'Return to the page before sign-in' },
    ],
    questions: [
      { id: 'login.sso', text: { pl: 'Czy potrzebne jest SSO?', en: 'Is SSO needed?' }, addsWhen: 'yes', hours: 10 },
    ],
  },
  {
    id: 'form',
    name: { pl: 'Formularz', en: 'Form' },
    pattern: /\b(?:formularz\w*|forms?\b|ankiet\w*|surveys?\b)/g,
    hours: { min: 4, max: 9 },
    screens: [
      { pl: 'Formularz z walidacją', en: 'Form with validation' },
      { pl: 'Potwierdzenie wysłania', en: 'Confirmation' },
    ],
    edgeCases: [
      { pl: 'Podwójne kliknięcie „Wyślij”', en: 'Double-clicking Submit' },
      { pl: 'Utrata wpisanych danych po odświeżeniu', en: 'Losing input after a reload' },
    ],
    questions: [
      {
        id: 'form.steps',
        text: { pl: 'Czy formularz ma kilka kroków?', en: 'Does the form have several steps?' },
        addsWhen: 'yes',
        hours: 8,
      },
    ],
  },
  {
    id: 'upload',
    name: { pl: 'Wgrywanie plików', en: 'File upload' },
    pattern: /\b(?:upload\w*|wgr[ay]\w*|zalacz(nik|a)\w*|attach\w*|(doda\w*|przesyl\w*) (zdjec|plik)\w*)/g,
    hours: { min: 5, max: 10 },
    screens: [{ pl: 'Pole wgrywania z postępem', en: 'Upload area with progress' }],
    edgeCases: [
      { pl: 'Zerwane połączenie w połowie pliku', en: 'Connection lost mid-upload' },
      { pl: 'Zły format lub za duży plik', en: 'Wrong type or oversized file' },
    ],
    questions: [
      {
        id: 'upload.crop',
        text: { pl: 'Czy zdjęcia trzeba kadrować?', en: 'Do photos need cropping?' },
        addsWhen: 'yes',
        hours: 6,
      },
    ],
  },
  {
    id: 'payments',
    name: { pl: 'Płatności', en: 'Payments' },
    pattern: /\b(?:platno\w*|oplac\w*|payments?\b|pay\b|checkout\b|blik\w*|stripe\b|przelewy24\b|koszyk\w*|carts?\b)/g,
    hours: { min: 14, max: 26 },
    screens: [
      { pl: 'Koszyk i podsumowanie', en: 'Cart and summary' },
      { pl: 'Powrót z bramki płatności', en: 'Return from the payment provider' },
    ],
    edgeCases: [
      { pl: 'Klient zamyka kartę po zapłaceniu', en: 'Customer closes the tab after paying' },
      { pl: 'Cena zmienia się w trakcie zakupu', en: 'Price changes during checkout' },
      { pl: 'Płatność odrzucona', en: 'Payment declined' },
    ],
    questions: [
      {
        id: 'payments.provider',
        text: { pl: 'Czy dostawca płatności jest już wybrany?', en: 'Is the payment provider already chosen?' },
        addsWhen: 'no',
        hours: 8,
      },
    ],
  },
  {
    id: 'charts',
    name: { pl: 'Wykresy i raporty', en: 'Charts and reports' },
    pattern: /\b(?:wykres\w*|charts?\b|dashboard\w*|statysty\w*|statistics\b|rapor[tc]\w*|reports?\b|reporting\b)/g,
    hours: { min: 8, max: 16 },
    screens: [
      { pl: 'Pulpit z wykresami', en: 'Dashboard with charts' },
      { pl: 'Wybór zakresu dat', en: 'Date range picker' },
    ],
    edgeCases: [
      { pl: 'Brak danych w wybranym okresie', en: 'No data for the chosen period' },
      { pl: 'Wykres czytelny na telefonie', en: 'Charts readable on a phone' },
    ],
    questions: [
      {
        id: 'charts.aggregated',
        text: { pl: 'Czy API zwraca dane już policzone?', en: 'Does the API return aggregated data?' },
        addsWhen: 'no',
        hours: 8,
      },
    ],
  },
  {
    id: 'booking',
    name: { pl: 'Rezerwacje', en: 'Booking' },
    pattern:
      /\b(?:(za)?rezerw\w*|reserv\w*|bookings?\b|book (an?|appointments?|visits?|slots?)\b|umawia\w*|kalendarz\w*|calendars?\b|wizyt(?!ow)\w*|appointments?\b)/g,
    hours: { min: 14, max: 24 },
    screens: [
      { pl: 'Kalendarz wolnych terminów', en: 'Calendar of free slots' },
      { pl: 'Potwierdzenie i odwołanie', en: 'Confirm and cancel' },
    ],
    edgeCases: [
      { pl: 'Dwie osoby wybierają ten sam termin', en: 'Two people pick the same slot' },
      { pl: 'Zmiana czasu i strefy', en: 'Time zones and clock changes' },
    ],
    questions: [
      {
        id: 'booking.sync',
        text: { pl: 'Czy trzeba łączyć się z Google Calendar?', en: 'Is Google Calendar sync needed?' },
        addsWhen: 'yes',
        hours: 10,
      },
    ],
  },
  {
    id: 'notifications',
    name: { pl: 'Powiadomienia', en: 'Notifications' },
    pattern: /\b(?:powiad\w*|przypom\w*|notif\w*|remind\w*|sms\w*)/g,
    hours: { min: 3, max: 8 },
    screens: [{ pl: 'Ustawienia powiadomień', en: 'Notification settings' }],
    edgeCases: [{ pl: 'Użytkownik wypisał się z wiadomości', en: 'The user has unsubscribed' }],
    questions: [
      {
        id: 'notifications.backend',
        text: { pl: 'Czy wysyłkę obsługuje backend?', en: 'Does the backend send them?' },
        addsWhen: 'no',
        hours: 8,
      },
    ],
  },
  {
    id: 'live',
    name: { pl: 'Dane na żywo', en: 'Live updates' },
    pattern:
      /\b(?:chat(?!bot)\w*|czat(?!bot)\w*|na zywo\b|czas\w* rzeczywist\w*|live (chat|updates?|data|view|tracking)\b|real[ -]?time\b|websocket\w*)/g,
    hours: { min: 10, max: 20 },
    screens: [{ pl: 'Widok aktualizowany na żywo', en: 'Live-updating view' }],
    edgeCases: [
      { pl: 'Zerwane połączenie i ponowne łączenie', en: 'Dropped connection and reconnect' },
      { pl: 'Wiadomości w złej kolejności', en: 'Messages out of order' },
    ],
    questions: [
      {
        id: 'live.socket',
        text: { pl: 'Czy serwer obsługuje WebSocket?', en: 'Does the server support WebSocket?' },
        addsWhen: 'no',
        hours: 10,
      },
    ],
  },
  {
    id: 'base',
    name: { pl: 'Podstawy', en: 'Groundwork' },
    pattern: null,
    hours: { min: 4, max: 8 },
    screens: [{ pl: 'Widok ładowania i błędu', en: 'Loading and error views' }],
    edgeCases: [
      { pl: 'Obsługa samą klawiaturą i czytnikiem ekranu', en: 'Keyboard-only and screen reader use' },
      { pl: 'Sesja wygasa w trakcie pracy', en: 'Session expires mid-task' },
    ],
    questions: [
      {
        id: 'base.api',
        text: { pl: 'Czy API już istnieje i ma dokumentację?', en: 'Does the API exist and is it documented?' },
        addsWhen: 'no',
        hours: 8,
      },
    ],
  },
]

/** Always part of a scope once anything else is recognised. */
export const BASE_ID = 'base'

const byId = new Map(CATALOG.map((f) => [f.id, f]))

export function feature(id: string): Feature {
  const found = byId.get(id)
  if (!found) throw new Error(`Unknown feature: ${id}`)
  return found
}

export const isFeatureId = (id: string) => byId.has(id)
export const isQuestionId = (id: string) => CATALOG.some((f) => f.questions.some((q) => q.id === id))
