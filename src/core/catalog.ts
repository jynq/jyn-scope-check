import type { Feature, Group } from './types'

/** Order of the groups in the picker. */
export const GROUPS = ['data', 'people', 'sales', 'contact', 'content', 'tech', 'services'] as const satisfies Group[]

/** Hours of one developer. How they were set: docs/pricing.md. Patterns run on folded text (see text.ts). */
export const CATALOG: readonly Feature[] = [
  {
    id: 'table',
    group: 'data',
    name: { pl: 'Lista danych', en: 'Data list' },
    pattern:
      /\b(?:list[aeyi]?\b|liste\b|tabel\w*|tables?\b(?! (book|reserv))|panel\w*|admin\w*|zarzadz\w*|manag(e|ing|ement)\b|katalog\w*|catalog\w*|produkt\w*|products?\b|sklep\w*|shops?\b|store\b|zamowien\w*|orders\b|histori\w*|history\b)/g,
    hours: { min: 16, max: 28 },
    backend: { min: 14, max: 26 },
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
        hours: 12,
      },
    ],
  },
  {
    id: 'filter',
    group: 'data',
    name: { pl: 'Filtrowanie', en: 'Filtering' },
    pattern: /\b(?:(prze)?filtr\w*|filter\w*|sortow\w*|sort(ing|ed|able)?\b)/g,
    needs: 'table',
    hours: { min: 8, max: 14 },
    backend: { min: 4, max: 8 },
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
        hours: 8,
      },
    ],
  },
  {
    id: 'search',
    group: 'data',
    name: { pl: 'Wyszukiwarka', en: 'Search' },
    pattern: /\b(?:wyszuk\w*|szuka(?!m\b)\w*|search\w*)/g,
    needs: 'table',
    hours: { min: 8, max: 16 },
    backend: { min: 6, max: 14 },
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
        hours: 32,
      },
    ],
  },
  {
    id: 'export',
    group: 'data',
    name: { pl: 'Eksport do pliku', en: 'File export' },
    pattern: /\b(?:(wy)?eksport\w*|export\w*|csv\b|xlsx?\b|excel\w*)/g,
    needs: 'table',
    hours: { min: 5, max: 10 },
    backend: { min: 4, max: 10 },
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
        hours: 12,
      },
    ],
  },
  {
    id: 'roles',
    group: 'people',
    name: { pl: 'Role i uprawnienia', en: 'Roles and permissions' },
    pattern: /\b(?:rol(a|e|i|y|ami|ach)?\b|roles\b|uprawni\w*|permissions?\b)/g,
    hours: { min: 24, max: 40 },
    backend: { min: 20, max: 36 },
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
        hours: 24,
      },
      {
        id: 'roles.api',
        text: {
          pl: 'Czy API zwraca uprawnienia zalogowanej osoby?',
          en: 'Does the API return the current user’s permissions?',
        },
        addsWhen: 'no',
        hours: 8,
      },
    ],
  },
  {
    id: 'login',
    group: 'people',
    name: { pl: 'Logowanie', en: 'Sign-in' },
    pattern:
      /\b(?:(za)?logow\w*|log(ging)?[ -]?in\b|sso\b|sign[ -]?(in|up)\b|rejestracj\w*|zarejestr\w*|register(ing)?\b|(o)?auth(entication|orization)?\b|kont(o|a) (klienta|uzytkownika)|user accounts?\b)/g,
    hours: { min: 14, max: 24 },
    backend: { min: 16, max: 28 },
    screens: [
      { pl: 'Logowanie', en: 'Sign-in' },
      { pl: 'Reset hasła', en: 'Password reset' },
    ],
    edgeCases: [
      { pl: 'Link do resetu wygasł', en: 'Reset link has expired' },
      { pl: 'Powrót na stronę sprzed logowania', en: 'Return to the page before sign-in' },
    ],
    questions: [
      { id: 'login.sso', text: { pl: 'Czy potrzebne jest SSO?', en: 'Is SSO needed?' }, addsWhen: 'yes', hours: 24 },
    ],
  },
  {
    id: 'form',
    group: 'contact',
    name: { pl: 'Formularz', en: 'Form' },
    pattern: /\b(?:formularz\w*|forms?\b|ankiet\w*|surveys?\b)/g,
    hours: { min: 8, max: 16 },
    backend: { min: 4, max: 8 },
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
        hours: 14,
      },
    ],
  },
  {
    id: 'upload',
    group: 'data',
    name: { pl: 'Wgrywanie plików', en: 'File upload' },
    pattern: /\b(?:upload\w*|wgr[ay]\w*|zalacz(nik|a)\w*|attach\w*|(doda\w*|przesyl\w*) (zdjec|plik)\w*)/g,
    hours: { min: 10, max: 18 },
    backend: { min: 8, max: 16 },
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
        hours: 10,
      },
    ],
  },
  {
    id: 'payments',
    group: 'sales',
    name: { pl: 'Płatności', en: 'Payments' },
    pattern: /\b(?:platno\w*|oplac\w*|payments?\b|pay\b|checkout\b|blik\w*|stripe\b|przelewy24\b|koszyk\w*|carts?\b)/g,
    hours: { min: 28, max: 46 },
    backend: { min: 24, max: 40 },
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
        hours: 10,
      },
    ],
  },
  {
    id: 'charts',
    group: 'data',
    name: { pl: 'Wykresy i raporty', en: 'Charts and reports' },
    pattern: /\b(?:wykres\w*|charts?\b|dashboard\w*|statysty\w*|statistics\b|rapor[tc]\w*|reports?\b|reporting\b)/g,
    hours: { min: 18, max: 34 },
    backend: { min: 12, max: 24 },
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
        hours: 14,
      },
    ],
  },
  {
    id: 'booking',
    group: 'sales',
    name: { pl: 'Rezerwacje', en: 'Booking' },
    pattern:
      /\b(?:(za)?rezerw\w*|reserv\w*|bookings?\b|book (an?|appointments?|visits?|slots?)\b|umawia\w*|kalendarz\w*|calendars?\b|wizyt(?!ow)\w*|appointments?\b)/g,
    hours: { min: 32, max: 54 },
    backend: { min: 28, max: 48 },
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
        hours: 24,
      },
    ],
  },
  {
    id: 'notifications',
    group: 'contact',
    name: { pl: 'Powiadomienia', en: 'Notifications' },
    pattern: /\b(?:powiad\w*|przypom\w*|notif\w*|remind\w*|sms\w*)/g,
    hours: { min: 8, max: 14 },
    backend: { min: 10, max: 18 },
    screens: [{ pl: 'Ustawienia powiadomień', en: 'Notification settings' }],
    edgeCases: [{ pl: 'Użytkownik wypisał się z wiadomości', en: 'The user has unsubscribed' }],
    questions: [
      {
        id: 'notifications.backend',
        text: { pl: 'Czy wysyłkę obsługuje backend?', en: 'Does the backend send them?' },
        addsWhen: 'no',
        hours: 10,
      },
    ],
  },
  {
    id: 'live',
    group: 'contact',
    name: { pl: 'Dane na żywo', en: 'Live updates' },
    pattern:
      /\b(?:chat(?!bot)\w*|czat(?!bot)\w*|na zywo\b|czas\w* rzeczywist\w*|live (chat|updates?|data|view|tracking)\b|real[ -]?time\b|websocket\w*)/g,
    hours: { min: 24, max: 44 },
    backend: { min: 24, max: 40 },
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
        hours: 16,
      },
    ],
  },
  {
    id: 'landing',
    name: { pl: 'Strona firmowa', en: 'Business website' },
    group: 'content',
    pattern: /\b(?:landing\w*|wizytow\w*|one[ -]?page\b|stron\w* firmow\w*|(company|business) (web ?)?(site|page)\b)/g,
    hours: { min: 22, max: 40 },
    screens: [
      { pl: 'Strona główna z sekcjami', en: 'Home page with sections' },
      { pl: 'Kontakt i polityka prywatności', en: 'Contact and privacy policy' },
    ],
    edgeCases: [
      { pl: 'Udostępniony link bez zdjęcia i opisu', en: 'A shared link without an image or description' },
      { pl: 'Wolne ładowanie przez duże zdjęcia', en: 'Slow loading caused by large images' },
    ],
    questions: [
      {
        id: 'landing.pages',
        text: { pl: 'Czy strona ma mieć więcej niż 3 podstrony?', en: 'Will the site have more than 3 pages?' },
        addsWhen: 'yes',
        hours: 20,
      },
      {
        id: 'landing.design',
        text: { pl: 'Czy projekt graficzny jest gotowy?', en: 'Is the visual design ready?' },
        addsWhen: 'no',
        hours: 16,
      },
    ],
  },
  {
    id: 'cms',
    name: { pl: 'Blog i aktualności', en: 'Blog and news' },
    group: 'content',
    pattern: /\b(?:blog\w*|cms\b|aktualnosc\w*|artykul\w*|articles?\b|news\b)/g,
    hours: { min: 16, max: 28 },
    backend: { min: 8, max: 16 },
    screens: [
      { pl: 'Lista wpisów', en: 'Post list' },
      { pl: 'Strona wpisu', en: 'Post page' },
    ],
    edgeCases: [
      { pl: 'Wpis bez zdjęcia', en: 'A post without an image' },
      { pl: 'Stary adres wpisu po zmianie tytułu', en: 'The old address after a title change' },
    ],
    questions: [
      {
        id: 'cms.editor',
        text: { pl: 'Czy wpisy mają być edytowane w panelu?', en: 'Should posts be edited in an admin panel?' },
        addsWhen: 'yes',
        hours: 20,
      },
    ],
  },
  {
    id: 'languages',
    name: { pl: 'Wersje językowe', en: 'Language versions' },
    group: 'content',
    pattern: /\b(?:wielojezyczn\w*|jezyk\w*|tlumaczen\w*|multi-?(lingual|language)\b|languages?\b|translations?\b)/g,
    hours: { min: 8, max: 16 },
    backend: { min: 2, max: 6 },
    screens: [{ pl: 'Przełącznik języka', en: 'Language switcher' }],
    edgeCases: [
      { pl: 'Dłuższe tłumaczenie nie mieści się w przycisku', en: 'A longer translation does not fit its button' },
      { pl: 'Brak tłumaczenia pojedynczego tekstu', en: 'A single missing translation' },
    ],
    questions: [
      {
        id: 'languages.texts',
        text: { pl: 'Czy tłumaczenia są gotowe?', en: 'Are the translations ready?' },
        addsWhen: 'no',
        hours: 12,
      },
    ],
  },
  {
    id: 'map',
    name: { pl: 'Mapa', en: 'Map' },
    group: 'data',
    pattern: /\b(?:map(a|e|y|ie|ach|s)?\b)/g,
    hours: { min: 12, max: 22 },
    backend: { min: 4, max: 10 },
    screens: [
      { pl: 'Mapa z punktami', en: 'Map with markers' },
      { pl: 'Szczegóły punktu', en: 'Marker details' },
    ],
    edgeCases: [
      { pl: 'Brak zgody na lokalizację', en: 'Location permission denied' },
      { pl: 'Punkty nachodzą na siebie', en: 'Overlapping markers' },
    ],
    questions: [
      {
        id: 'map.size',
        text: { pl: 'Czy punktów może być ponad 500?', en: 'Can there be more than 500 markers?' },
        addsWhen: 'yes',
        hours: 12,
      },
    ],
  },
  {
    id: 'profile',
    name: { pl: 'Profil użytkownika', en: 'User profile' },
    group: 'people',
    pattern: /\b(?:profil\w*|profiles?\b|ustawien\w* konta|account settings\b)/g,
    hours: { min: 10, max: 18 },
    backend: { min: 6, max: 12 },
    screens: [
      { pl: 'Podgląd i edycja profilu', en: 'View and edit profile' },
      { pl: 'Zmiana hasła', en: 'Change password' },
    ],
    edgeCases: [
      { pl: 'Nowy e-mail nie został potwierdzony', en: 'The new email is not confirmed' },
      { pl: 'Wyjście bez zapisania zmian', en: 'Leaving with unsaved changes' },
    ],
    questions: [
      {
        id: 'profile.delete',
        text: {
          pl: 'Czy użytkownik ma sam usuwać konto i pobierać swoje dane?',
          en: 'Should users delete their account and download their data themselves?',
        },
        addsWhen: 'yes',
        hours: 12,
      },
    ],
  },
  {
    id: 'ai',
    name: { pl: 'Funkcje AI', en: 'AI features' },
    group: 'contact',
    pattern: /\b(?:chatbot\w*|czatbot\w*|ai\b|sztuczn\w* inteligenc\w*|asystent\w*|assistants?\b|gpt\b|llm\b)/g,
    hours: { min: 24, max: 44 },
    backend: { min: 20, max: 36 },
    screens: [
      { pl: 'Okno rozmowy lub pole polecenia', en: 'Chat window or prompt field' },
      { pl: 'Odpowiedź pojawiająca się na bieżąco', en: 'Response shown as it arrives' },
    ],
    edgeCases: [
      { pl: 'Model odpowiada błędnie lub nie na temat', en: 'The model answers wrongly or off topic' },
      { pl: 'Limit zapytań lub przerwa u dostawcy', en: 'Rate limit or provider outage' },
    ],
    questions: [
      {
        id: 'ai.provider',
        text: { pl: 'Czy dostawca modelu jest już wybrany?', en: 'Is the model provider already chosen?' },
        addsWhen: 'no',
        hours: 10,
      },
    ],
  },
  {
    id: 'import',
    name: { pl: 'Import danych', en: 'Data import' },
    group: 'data',
    pattern: /\b(?:import\w*)/g,
    needs: 'table',
    hours: { min: 14, max: 26 },
    backend: { min: 10, max: 20 },
    screens: [{ pl: 'Wgranie pliku i dopasowanie kolumn', en: 'File upload and column mapping' }],
    edgeCases: [
      { pl: 'Połowa wierszy ma błędy', en: 'Half of the rows have errors' },
      { pl: 'Ten sam plik wgrany dwa razy', en: 'The same file imported twice' },
    ],
    questions: [
      {
        id: 'import.format',
        text: { pl: 'Czy format pliku jest stały?', en: 'Is the file format fixed?' },
        addsWhen: 'no',
        hours: 12,
      },
    ],
  },
  {
    id: 'kanban',
    name: { pl: 'Tablica zadań', en: 'Task board' },
    group: 'data',
    pattern: /\b(?:kanban\w*|tablic\w* zadan|task board\b)/g,
    hours: { min: 24, max: 40 },
    backend: { min: 10, max: 18 },
    screens: [
      { pl: 'Tablica z kolumnami', en: 'Board with columns' },
      { pl: 'Karta zadania', en: 'Task card' },
    ],
    edgeCases: [
      { pl: 'Dwie osoby przesuwają tę samą kartę', en: 'Two people move the same card' },
      { pl: 'Przenoszenie bez myszki', en: 'Moving cards without a mouse' },
    ],
    questions: [
      {
        id: 'kanban.columns',
        text: { pl: 'Czy użytkownik sam tworzy kolumny?', en: 'Can users create their own columns?' },
        addsWhen: 'yes',
        hours: 10,
      },
    ],
  },
  {
    id: 'audit',
    name: { pl: 'Historia zmian', en: 'Change history' },
    group: 'data',
    pattern: /\b(?:histori\w* zmian|audit\w*|dziennik\w* zdarzen|activity log\b)/g,
    hours: { min: 8, max: 14 },
    backend: { min: 8, max: 16 },
    screens: [{ pl: 'Lista zmian z autorem i datą', en: 'List of changes with author and date' }],
    edgeCases: [{ pl: 'Zmiana zrobiona przez usunięte konto', en: 'A change made by a deleted account' }],
    questions: [
      {
        id: 'audit.restore',
        text: { pl: 'Czy ma przywracać poprzednią wersję?', en: 'Should it restore earlier versions?' },
        addsWhen: 'yes',
        hours: 16,
      },
    ],
  },
  {
    id: 'twofa',
    name: { pl: 'Logowanie dwuetapowe', en: 'Two-step sign-in' },
    group: 'people',
    pattern: /\b(?:2fa\b|mfa\b|dwuetapow\w*|dwuskladnik\w*|two-(factor|step)\b)/g,
    needs: 'login',
    hours: { min: 8, max: 14 },
    backend: { min: 8, max: 14 },
    screens: [{ pl: 'Włączenie i wpisanie kodu', en: 'Set-up and code entry' }],
    edgeCases: [{ pl: 'Zgubiony telefon', en: 'Lost phone' }],
    questions: [
      {
        id: 'twofa.sms',
        text: { pl: 'Czy kody mają przychodzić SMS-em?', en: 'Should codes arrive by SMS?' },
        addsWhen: 'yes',
        hours: 8,
      },
    ],
  },
  {
    id: 'teams',
    name: { pl: 'Zespoły i zaproszenia', en: 'Teams and invitations' },
    group: 'people',
    pattern: /\b(?:zaprosz\w*|zarzadz\w* zespol\w*|invitations?\b|team (management|members)\b)/g,
    hours: { min: 16, max: 28 },
    backend: { min: 14, max: 24 },
    screens: [
      { pl: 'Lista członków', en: 'Member list' },
      { pl: 'Zaproszenie e-mailem', en: 'Email invitation' },
    ],
    edgeCases: [
      { pl: 'Zaproszenie wygasło', en: 'The invitation has expired' },
      { pl: 'Ostatni właściciel opuszcza zespół', en: 'The last owner leaves the team' },
    ],
    questions: [
      {
        id: 'teams.many',
        text: { pl: 'Czy jedna osoba może być w kilku zespołach?', en: 'Can one person belong to several teams?' },
        addsWhen: 'yes',
        hours: 14,
      },
    ],
  },
  {
    id: 'subscriptions',
    name: { pl: 'Abonamenty', en: 'Subscriptions' },
    group: 'sales',
    pattern: /\b(?:abonament\w*|subskrypcj\w*|subscriptions?\b)/g,
    hours: { min: 26, max: 44 },
    backend: { min: 24, max: 40 },
    screens: [
      { pl: 'Wybór planu', en: 'Plan selection' },
      { pl: 'Zmiana i rezygnacja', en: 'Change and cancel' },
    ],
    edgeCases: [
      { pl: 'Nieudane odnowienie płatności', en: 'A failed renewal' },
      { pl: 'Zmiana planu w środku okresu', en: 'Changing plan mid-period' },
    ],
    questions: [
      {
        id: 'subscriptions.trial',
        text: { pl: 'Czy ma być okres próbny?', en: 'Is there a trial period?' },
        addsWhen: 'yes',
        hours: 8,
      },
    ],
  },
  {
    id: 'invoices',
    name: { pl: 'Faktury i PDF', en: 'Invoices and PDF' },
    group: 'sales',
    pattern: /\b(?:fakturowan\w*|wystawi\w* faktur\w*|invoicing\b|pdf\b)/g,
    hours: { min: 14, max: 26 },
    backend: { min: 16, max: 30 },
    screens: [
      { pl: 'Lista faktur', en: 'Invoice list' },
      { pl: 'Podgląd i pobranie PDF', en: 'PDF preview and download' },
    ],
    edgeCases: [{ pl: 'Korekta wystawionej faktury', en: 'Correcting an issued invoice' }],
    questions: [
      {
        id: 'invoices.ksef',
        text: { pl: 'Czy potrzebna jest integracja z KSeF?', en: 'Is KSeF integration needed?' },
        addsWhen: 'yes',
        hours: 50,
      },
    ],
  },
  {
    id: 'coupons',
    name: { pl: 'Kody rabatowe', en: 'Discount codes' },
    group: 'sales',
    pattern: /\b(?:rabat\w*|kupon\w*|coupons?\b|discount\w*)/g,
    hours: { min: 8, max: 14 },
    backend: { min: 8, max: 14 },
    screens: [{ pl: 'Pole kodu w koszyku', en: 'Code field in the cart' }],
    edgeCases: [{ pl: 'Kod wygasł w trakcie zakupu', en: 'The code expires during checkout' }],
    questions: [
      {
        id: 'coupons.stack',
        text: { pl: 'Czy kody można łączyć?', en: 'Can codes be combined?' },
        addsWhen: 'yes',
        hours: 8,
      },
    ],
  },
  {
    id: 'reviews',
    name: { pl: 'Opinie i oceny', en: 'Reviews and ratings' },
    group: 'contact',
    pattern: /\b(?:opini\w*|recenzj\w*|reviews?\b|ratings?\b)/g,
    hours: { min: 10, max: 18 },
    backend: { min: 8, max: 14 },
    screens: [
      { pl: 'Lista opinii ze średnią', en: 'Review list with the average' },
      { pl: 'Dodanie opinii', en: 'Add a review' },
    ],
    edgeCases: [{ pl: 'Spam i obraźliwe treści', en: 'Spam and abusive content' }],
    questions: [
      {
        id: 'reviews.moderation',
        text: { pl: 'Czy opinie mają czekać na akceptację?', en: 'Should reviews wait for approval?' },
        addsWhen: 'yes',
        hours: 8,
      },
    ],
  },
  {
    id: 'newsletter',
    name: { pl: 'Newsletter', en: 'Newsletter' },
    group: 'contact',
    pattern: /\b(?:newsletter\w*)/g,
    hours: { min: 4, max: 8 },
    backend: { min: 3, max: 6 },
    screens: [{ pl: 'Zapis z potwierdzeniem', en: 'Sign-up with confirmation' }],
    edgeCases: [{ pl: 'Ponowny zapis tego samego adresu', en: 'The same address signs up again' }],
    questions: [
      {
        id: 'newsletter.tool',
        text: { pl: 'Czy narzędzie do wysyłki jest wybrane?', en: 'Is the mailing tool chosen?' },
        addsWhen: 'no',
        hours: 4,
      },
    ],
  },
  {
    id: 'gallery',
    name: { pl: 'Galeria zdjęć', en: 'Photo gallery' },
    group: 'content',
    pattern: /\b(?:galeri\w*|galler(y|ies)\b)/g,
    hours: { min: 8, max: 14 },
    backend: { min: 2, max: 6 },
    screens: [
      { pl: 'Siatka zdjęć', en: 'Photo grid' },
      { pl: 'Powiększenie zdjęcia', en: 'Enlarged photo' },
    ],
    edgeCases: [{ pl: 'Pionowe i poziome zdjęcia razem', en: 'Portrait and landscape photos together' }],
    questions: [
      {
        id: 'gallery.panel',
        text: { pl: 'Czy zdjęcia mają być dodawane w panelu?', en: 'Should photos be added in an admin panel?' },
        addsWhen: 'yes',
        hours: 14,
      },
    ],
  },
  {
    id: 'offline',
    name: { pl: 'Działanie offline', en: 'Offline mode' },
    group: 'tech',
    pattern: /\b(?:offline\b|pwa\b)/g,
    hours: { min: 24, max: 44 },
    backend: { min: 6, max: 14 },
    screens: [
      { pl: 'Informacja o braku sieci', en: 'Offline notice' },
      { pl: 'Instalacja na telefonie', en: 'Install on a phone' },
    ],
    edgeCases: [{ pl: 'Zmiany zrobione offline na dwóch urządzeniach', en: 'Offline changes made on two devices' }],
    questions: [
      {
        id: 'offline.edit',
        text: { pl: 'Czy bez sieci trzeba też edytować dane?', en: 'Must data be editable offline?' },
        addsWhen: 'yes',
        hours: 30,
      },
    ],
  },
  {
    id: 'integrations',
    name: { pl: 'Integracja z innym systemem', en: 'Integration with another system' },
    group: 'tech',
    pattern: /\b(?:integracj\w*|integrat\w*|erp\b|crm\b|webhook\w*)/g,
    hours: { min: 24, max: 48 },
    backend: { min: 20, max: 40 },
    screens: [{ pl: 'Ustawienia połączenia', en: 'Connection settings' }],
    edgeCases: [
      { pl: 'Drugi system nie odpowiada', en: 'The other system does not respond' },
      { pl: 'Limit zapytań', en: 'Request limit' },
    ],
    questions: [
      {
        id: 'integrations.docs',
        text: { pl: 'Czy drugi system ma dokumentację API?', en: 'Does the other system have API documentation?' },
        addsWhen: 'no',
        hours: 20,
      },
    ],
  },
  {
    id: 'analytics',
    name: { pl: 'Analityka i zgody', en: 'Analytics and consent' },
    group: 'tech',
    pattern: /\b(?:analityk\w*|analytics\b|cookies?\b|ciasteczk\w*)/g,
    hours: { min: 6, max: 12 },
    screens: [{ pl: 'Okno zgody na cookies', en: 'Cookie consent' }],
    edgeCases: [{ pl: 'Brak zgody nie może psuć strony', en: 'Declining must not break the page' }],
    questions: [
      {
        id: 'analytics.events',
        text: { pl: 'Czy trzeba mierzyć własne zdarzenia?', en: 'Do you need custom events?' },
        addsWhen: 'yes',
        hours: 8,
      },
    ],
  },
  {
    id: 'orders',
    name: { pl: 'Śledzenie zamówień', en: 'Order tracking' },
    group: 'sales',
    pattern: /\b(?:sledzeni\w* (zamowien|przesyl)\w*|status\w* zamowien\w*|order (tracking|status)\b)/g,
    hours: { min: 12, max: 22 },
    backend: { min: 10, max: 20 },
    screens: [{ pl: 'Oś czasu zamówienia', en: 'Order timeline' }],
    edgeCases: [{ pl: 'Zamówienie podzielone na kilka paczek', en: 'An order split into several parcels' }],
    questions: [
      {
        id: 'orders.courier',
        text: { pl: 'Czy status ma pochodzić od kuriera?', en: 'Should the status come from the courier?' },
        addsWhen: 'yes',
        hours: 20,
      },
    ],
  },
  {
    id: 'configurator',
    name: { pl: 'Konfigurator produktu', en: 'Product configurator' },
    group: 'sales',
    pattern: /\b(?:konfigurator\w*|configurator\w*)/g,
    hours: { min: 32, max: 60 },
    backend: { min: 12, max: 24 },
    screens: [
      { pl: 'Konfigurator z podglądem', en: 'Configurator with a preview' },
      { pl: 'Podsumowanie wyboru', en: 'Summary of choices' },
    ],
    edgeCases: [{ pl: 'Opcje, które się wykluczają', en: 'Options that exclude each other' }],
    questions: [
      {
        id: 'configurator.three',
        text: { pl: 'Czy podgląd ma być w 3D?', en: 'Should the preview be in 3D?' },
        addsWhen: 'yes',
        hours: 60,
      },
    ],
  },
  {
    id: 'quotes',
    name: { pl: 'Zapytania ofertowe', en: 'Quote requests' },
    group: 'sales',
    pattern: /\b(?:zapytan\w* ofertow\w*|quote requests?\b)/g,
    hours: { min: 14, max: 26 },
    backend: { min: 10, max: 18 },
    screens: [
      { pl: 'Koszyk zapytania', en: 'Quote basket' },
      { pl: 'Lista zapytań', en: 'Request list' },
    ],
    edgeCases: [{ pl: 'Cena zmieniła się po wysłaniu oferty', en: 'The price changed after the quote was sent' }],
    questions: [
      {
        id: 'quotes.pdf',
        text: { pl: 'Czy oferta ma powstawać jako PDF?', en: 'Should the quote be generated as a PDF?' },
        addsWhen: 'yes',
        hours: 12,
      },
    ],
  },
  {
    id: 'favourites',
    name: { pl: 'Ulubione i porównywarka', en: 'Favourites and comparison' },
    group: 'sales',
    pattern: /\b(?:ulubion\w*|porownywark\w*|favou?rites\b|wishlist\w*|comparison\b)/g,
    hours: { min: 10, max: 20 },
    backend: { min: 4, max: 10 },
    screens: [
      { pl: 'Lista ulubionych', en: 'Favourites list' },
      { pl: 'Tabela porównania', en: 'Comparison table' },
    ],
    edgeCases: [{ pl: 'Zapisany produkt zniknął z oferty', en: 'A saved product is no longer available' }],
    questions: [
      {
        id: 'favourites.sync',
        text: {
          pl: 'Czy lista ma być wspólna dla telefonu i komputera?',
          en: 'Should the list sync between phone and computer?',
        },
        addsWhen: 'yes',
        hours: 8,
      },
    ],
  },
  {
    id: 'svc-figma',
    name: { pl: 'Wdrożenie projektu z Figmy', en: 'Figma to code' },
    group: 'services',
    pattern: /\b(?:figm\w*)/g,
    hours: { min: 16, max: 40 },
    screens: [{ pl: 'Widoki zgodne z projektem', en: 'Views that match the design' }],
    edgeCases: [{ pl: 'Brak stanów błędu i pustych list w projekcie', en: 'No error or empty states in the design' }],
    questions: [
      {
        id: 'svc-figma.mobile',
        text: { pl: 'Czy projekt zawiera widoki na telefon?', en: 'Does the design include phone views?' },
        addsWhen: 'no',
        hours: 16,
      },
    ],
  },
  {
    id: 'svc-components',
    name: { pl: 'Biblioteka komponentów', en: 'Component library' },
    group: 'services',
    pattern: /\b(?:bibliotek\w* komponent\w*|design system\w*|component library\b|storybook\w*)/g,
    hours: { min: 30, max: 60 },
    screens: [{ pl: 'Katalog komponentów', en: 'Component catalogue' }],
    edgeCases: [{ pl: 'Komponenty w jasnym i ciemnym motywie', en: 'Components in light and dark themes' }],
    questions: [
      {
        id: 'svc-components.package',
        text: { pl: 'Czy ma z niej korzystać kilka projektów?', en: 'Will several projects use it?' },
        addsWhen: 'yes',
        hours: 16,
      },
    ],
  },
  {
    id: 'svc-modernise',
    name: { pl: 'Modernizacja starego frontendu', en: 'Frontend modernisation' },
    group: 'services',
    pattern: /\b(?:moderniz\w*|przepisa\w*|legacy\b|jquery\b|moderni[sz]\w*|rewrite\b)/g,
    hours: { min: 40, max: 120 },
    screens: [{ pl: 'Plan przejścia etapami', en: 'Step-by-step migration plan' }],
    edgeCases: [{ pl: 'Stara i nowa wersja działają obok siebie', en: 'Old and new versions run side by side' }],
    questions: [
      {
        id: 'svc-modernise.tests',
        text: { pl: 'Czy obecny kod ma testy?', en: 'Does the current code have tests?' },
        addsWhen: 'no',
        hours: 30,
      },
    ],
  },
  {
    id: 'svc-tests',
    name: { pl: 'Testy end-to-end', en: 'End-to-end tests' },
    group: 'services',
    pattern: /\b(?:testy\b|testow\b|e2e\b|end-to-end\b|cypress\b|playwright\b)/g,
    hours: { min: 16, max: 40 },
    screens: [{ pl: 'Raport z testów przy każdej zmianie', en: 'Test report on every change' }],
    edgeCases: [{ pl: 'Testy zależne od zewnętrznych systemów', en: 'Tests that depend on external systems' }],
    questions: [
      {
        id: 'svc-tests.paths',
        text: { pl: 'Czy ścieżek do sprawdzenia jest ponad 10?', en: 'Are there more than 10 paths to cover?' },
        addsWhen: 'yes',
        hours: 24,
      },
    ],
  },
  {
    id: 'svc-a11y',
    name: { pl: 'Audyt dostępności WCAG', en: 'WCAG accessibility audit' },
    group: 'services',
    pattern: /\b(?:wcag\b|dostepnosc\w*|accessibility\b|a11y\b)/g,
    hours: { min: 25, max: 60 },
    screens: [{ pl: 'Raport z listą błędów i priorytetami', en: 'Report with issues and priorities' }],
    edgeCases: [{ pl: 'Treści od zewnętrznych dostawców', en: 'Third-party content' }],
    questions: [
      {
        id: 'svc-a11y.fixes',
        text: { pl: 'Czy mam też poprawić znalezione błędy?', en: 'Should I also fix the issues found?' },
        addsWhen: 'yes',
        hours: 40,
      },
    ],
  },
  {
    id: 'svc-speed',
    name: { pl: 'Audyt szybkości strony', en: 'Speed audit' },
    group: 'services',
    pattern: /\b(?:szybkosc\w*|wydajnosc\w*|core web vitals\b|performance\b|page speed\b)/g,
    hours: { min: 10, max: 24 },
    screens: [{ pl: 'Raport Core Web Vitals', en: 'Core Web Vitals report' }],
    edgeCases: [{ pl: 'Wolne skrypty reklamowe i czaty', en: 'Slow ad scripts and chat widgets' }],
    questions: [
      {
        id: 'svc-speed.fixes',
        text: { pl: 'Czy mam też wdrożyć poprawki?', en: 'Should I also apply the fixes?' },
        addsWhen: 'yes',
        hours: 24,
      },
    ],
  },
  {
    id: 'svc-seo',
    name: { pl: 'SEO techniczne', en: 'Technical SEO' },
    group: 'services',
    pattern: /\b(?:seo\b|pozycjonowan\w*)/g,
    hours: { min: 8, max: 20 },
    screens: [{ pl: 'Dane strukturalne i mapa strony', en: 'Structured data and sitemap' }],
    edgeCases: [{ pl: 'Stare adresy po przebudowie', en: 'Old addresses after a rebuild' }],
    questions: [
      {
        id: 'svc-seo.large',
        text: { pl: 'Czy strona ma ponad 100 podstron?', en: 'Does the site have more than 100 pages?' },
        addsWhen: 'yes',
        hours: 16,
      },
    ],
  },
  {
    id: 'svc-migration',
    name: { pl: 'Przeniesienie starej strony', en: 'Site migration' },
    group: 'services',
    pattern: /\b(?:przeniesien\w*|przeniesc\b|migracj\w*|migrat\w*)/g,
    hours: { min: 12, max: 30 },
    screens: [{ pl: 'Treści przeniesione ze starego systemu', en: 'Content moved from the old system' }],
    edgeCases: [{ pl: 'Uszkodzone linki i obrazy', en: 'Broken links and images' }],
    questions: [
      {
        id: 'svc-migration.auto',
        text: { pl: 'Czy podstron jest ponad 50?', en: 'Are there more than 50 pages?' },
        addsWhen: 'yes',
        hours: 20,
      },
    ],
  },
  {
    id: 'svc-review',
    name: { pl: 'Przegląd kodu', en: 'Code review' },
    group: 'services',
    pattern: /\b(?:code review\b|przeglad\w* kodu)/g,
    hours: { min: 8, max: 20 },
    screens: [{ pl: 'Raport z uwagami i priorytetami', en: 'Report with notes and priorities' }],
    edgeCases: [{ pl: 'Brak dokumentacji projektu', en: 'No project documentation' }],
    questions: [
      {
        id: 'svc-review.call',
        text: { pl: 'Czy omówić wyniki z zespołem?', en: 'Should I go through the results with the team?' },
        addsWhen: 'yes',
        hours: 4,
      },
    ],
  },
  {
    id: 'svc-deploy',
    name: { pl: 'Hosting, domena i wdrożenie', en: 'Hosting, domain and deployment' },
    group: 'services',
    pattern: /\b(?:hosting\w*|domen(a|e|y)\b|wdrozen\w* na serwer|deployment\b)/g,
    hours: { min: 4, max: 10 },
    screens: [{ pl: 'Działająca strona pod Twoją domeną', en: 'A live site under your domain' }],
    edgeCases: [{ pl: 'Poczta przestaje działać po zmianie DNS', en: 'Email stops working after a DNS change' }],
    questions: [
      {
        id: 'svc-deploy.staging',
        text: { pl: 'Czy potrzebna jest wersja testowa?', en: 'Do you need a staging version?' },
        addsWhen: 'yes',
        hours: 6,
      },
    ],
  },
  {
    id: 'svc-training',
    name: { pl: 'Szkolenie i instrukcja', en: 'Training and manual' },
    group: 'services',
    pattern: /\b(?:szkoleni\w*|instrukcj\w*|training\b)/g,
    hours: { min: 4, max: 10 },
    screens: [{ pl: 'Instrukcja obsługi', en: 'User manual' }],
    edgeCases: [{ pl: 'Nowa osoba w zespole po roku', en: 'A new team member a year later' }],
    questions: [
      {
        id: 'svc-training.video',
        text: { pl: 'Czy nagrać instrukcję wideo?', en: 'Should I record a video guide?' },
        addsWhen: 'yes',
        hours: 6,
      },
    ],
  },
  {
    id: 'svc-care',
    name: { pl: 'Opieka po wdrożeniu, 3 miesiące', en: 'Post-launch care, 3 months' },
    group: 'services',
    pattern: /\b(?:opiek\w*|utrzyman\w*|maintenance\b|support plan\b)/g,
    hours: { min: 12, max: 30 },
    screens: [{ pl: 'Miesięczny raport ze zmianami', en: 'Monthly change report' }],
    edgeCases: [{ pl: 'Pilny błąd w weekend', en: 'An urgent bug at the weekend' }],
    questions: [
      {
        id: 'svc-care.fast',
        text: { pl: 'Czy potrzebna jest reakcja w 24 godziny?', en: 'Do you need a response within 24 hours?' },
        addsWhen: 'yes',
        hours: 15,
      },
    ],
  },
  {
    id: 'new-app',
    name: { pl: 'Start nowej aplikacji', en: 'New application setup' },
    pattern: null,
    hours: { min: 30, max: 56 },
    screens: [
      { pl: 'Układ strony i nawigacja', en: 'Page layout and navigation' },
      { pl: 'Strona 404', en: '404 page' },
    ],
    edgeCases: [
      { pl: 'Błąd po wdrożeniu i powrót do poprzedniej wersji', en: 'A faulty release and rolling back' },
      { pl: 'Stara wersja otwarta w karcie po wdrożeniu', en: 'An old version left open in a tab after a release' },
    ],
    questions: [
      {
        id: 'new-app.design',
        text: { pl: 'Czy projekt graficzny jest gotowy?', en: 'Is the visual design ready?' },
        addsWhen: 'no',
        hours: 40,
      },
    ],
  },
  {
    id: 'backend',
    name: { pl: 'Backend i baza danych', en: 'Backend and database' },
    pattern: null,
    hours: { min: 24, max: 40 },
    screens: [
      { pl: 'Baza danych i API dla wybranych funkcji', en: 'Database and API for the chosen features' },
      { pl: 'Dokumentacja API', en: 'API documentation' },
      { pl: 'Kopie zapasowe i środowisko testowe', en: 'Backups and a test environment' },
    ],
    edgeCases: [
      { pl: 'Dwie zmiany tych samych danych naraz', en: 'Two changes to the same data at once' },
      { pl: 'Próba odczytu cudzych danych', en: 'An attempt to read someone else’s data' },
    ],
    questions: [],
  },
  {
    id: 'base',
    name: { pl: 'Podstawy', en: 'Groundwork' },
    pattern: null,
    hours: { min: 8, max: 16 },
    screens: [{ pl: 'Widok ładowania i błędu', en: 'Loading and error views' }],
    edgeCases: [
      { pl: 'Obsługa samą klawiaturą i czytnikiem ekranu', en: 'Keyboard-only and screen reader use' },
      { pl: 'Sesja wygasa w trakcie pracy', en: 'Session expires mid-task' },
    ],
    questions: [],
  },
]

/** Always part of a scope once anything else is recognised. */
export const BASE_ID = 'base'
export const NEW_APP_ID = 'new-app'
export const BACKEND_ID = 'backend'

const byId = new Map(CATALOG.map((f) => [f.id, f]))

export function feature(id: string): Feature {
  const found = byId.get(id)
  if (!found) throw new Error(`Unknown feature: ${id}`)
  return found
}

export const isFeatureId = (id: string) => byId.has(id)
export const isQuestionId = (id: string) => CATALOG.some((f) => f.questions.some((q) => q.id === id))
