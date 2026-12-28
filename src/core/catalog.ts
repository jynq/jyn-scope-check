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
        text: { pl: 'Czy na liście może być ponad 1000 pozycji?', en: 'Can the list hold more than 1,000 items?' },
        hint: {
          pl: 'Np. produktów, klientów albo zamówień. Długą listę trzeba wczytywać porcjami, żeby strona nie zwalniała.',
          en: 'For example products, customers or orders. A long list has to load in portions, so the page stays fast.',
        },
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
        text: { pl: 'Czy listę filtruje serwer?', en: 'Does the server filter the list?' },
        hint: {
          pl: 'Jeśli serwer odsyła tylko pasujące pozycje, pracy jest mniej. Jeśli odsyła wszystko, filtrowanie trzeba zrobić w przeglądarce. Nie wiesz? Pomiń to pytanie.',
          en: 'If the server sends back only matching items, there is less work. If it sends everything, filtering has to happen in the browser. Not sure? Skip this one.',
        },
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
          pl: 'Czy wyszukiwarka ma rozumieć opisy, a nie tylko nazwy?',
          en: 'Should the search understand descriptions, not just names?',
        },
        hint: {
          pl: 'Zwykła wyszukiwarka znajdzie „kurtka zimowa” tylko wtedy, gdy produkt tak się nazywa. Rozumiejąca opisy znajdzie ją też po wpisaniu „coś ciepłego na mróz”.',
          en: 'A regular search finds “winter jacket” only if the product is called that. One that understands descriptions also finds it for “something warm for freezing weather”.',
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
        text: {
          pl: 'Czy eksportowany plik może mieć ponad 10 tys. wierszy?',
          en: 'Can the exported file have more than 10,000 rows?',
        },
        hint: {
          pl: 'Mały plik powstaje od razu po kliknięciu. Duży trzeba przygotować w tle i pokazać postęp albo wysłać link, gdy będzie gotowy.',
          en: 'A small file is ready right after the click. A large one has to be prepared in the background, with progress shown or a link sent when it is done.',
        },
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
        text: {
          pl: 'Czy Twoi klienci mają sami tworzyć nowe role?',
          en: 'Should your customers create new roles themselves?',
        },
        hint: {
          pl: '„Nie” oznacza stały zestaw, np. administrator, pracownik, gość. „Tak” oznacza ekran, na którym można dodać rolę „Magazynier” i zaznaczyć, co jej wolno.',
          en: '“No” means a fixed set, such as admin, employee and guest. “Yes” means a screen where someone can add a “Warehouse” role and tick what it may do.',
        },
        addsWhen: 'yes',
        hours: 24,
      },
      {
        id: 'roles.api',
        text: {
          pl: 'Czy serwer podaje, co wolno zalogowanej osobie?',
          en: 'Does the server say what the signed-in person may do?',
        },
        hint: {
          pl: 'Aplikacja musi wiedzieć, które przyciski ukryć. Najprościej, gdy serwer od razu odsyła listę uprawnień. Nie wiesz? Pomiń to pytanie.',
          en: 'The app needs to know which buttons to hide. It is simplest when the server sends a list of permissions. Not sure? Skip this one.',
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
      {
        id: 'login.sso',
        text: {
          pl: 'Czy pracownicy mają logować się kontem firmowym (SSO)?',
          en: 'Should employees sign in with a company account (SSO)?',
        },
        hint: {
          pl: 'SSO to jedno logowanie do wielu systemów, np. przez Microsoft 365 albo Google Workspace. Bez niego każdy ma osobne hasło do tej aplikacji.',
          en: 'SSO is one sign-in for many systems, for example through Microsoft 365 or Google Workspace. Without it, everyone has a separate password for this app.',
        },
        addsWhen: 'yes',
        hours: 24,
      },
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
        text: {
          pl: 'Czy formularz ma być podzielony na kilka kroków?',
          en: 'Should the form be split into several steps?',
        },
        hint: {
          pl: 'Tak jak zakupy w sklepie: najpierw dane, potem dostawa, na końcu podsumowanie. Przy kilku polach zwykle wystarczy jeden ekran.',
          en: 'Like a shop checkout: details first, then delivery, then a summary. With only a few fields, one screen is usually enough.',
        },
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
        text: { pl: 'Czy użytkownik ma kadrować wgrywane zdjęcia?', en: 'Should people crop the photos they upload?' },
        hint: {
          pl: 'Np. wybrać fragment zdjęcia na okrągły awatar. Bez kadrowania zdjęcie zostanie przycięte automatycznie.',
          en: 'For example to pick the part of a photo used as a round avatar. Without cropping, photos are trimmed automatically.',
        },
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
        text: { pl: 'Czy operator płatności jest już wybrany?', en: 'Is the payment provider already chosen?' },
        hint: {
          pl: 'Np. Przelewy24, PayU, Tpay albo Stripe. Jeśli nie, pomogę porównać prowizje, BLIK i sposób podłączenia.',
          en: 'For example Przelewy24, PayU, Tpay or Stripe. If not, I will help compare fees, BLIK support and how each one connects.',
        },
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
        text: {
          pl: 'Czy serwer podaje gotowe sumy do wykresów?',
          en: 'Does the server provide ready totals for the charts?',
        },
        hint: {
          pl: 'Np. „sprzedaż w maju: 12 000 zł”. Jeśli odsyła tylko pojedyncze zamówienia, trzeba je najpierw zliczyć. Nie wiesz? Pomiń to pytanie.',
          en: 'For example “sales in May: 12,000”. If it only sends single orders, they have to be added up first. Not sure? Skip this one.',
        },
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
        text: {
          pl: 'Czy rezerwacje mają trafiać do Kalendarza Google?',
          en: 'Should bookings appear in Google Calendar?',
        },
        hint: {
          pl: 'Nowa wizyta pojawi się w Twoim kalendarzu, a zajęty termin w kalendarzu zablokuje rezerwację na stronie.',
          en: 'A new appointment shows up in your calendar, and a busy slot in the calendar blocks booking on the site.',
        },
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
        text: {
          pl: 'Czy masz już system, który wysyła powiadomienia?',
          en: 'Do you already have a system that sends notifications?',
        },
        hint: {
          pl: 'Np. serwer albo usługa wysyłająca e-maile i SMS-y. Jeśli nie, trzeba ją wybrać i podłączyć.',
          en: 'For example a server or a service that sends emails and texts. If not, one has to be chosen and connected.',
        },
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
        text: {
          pl: 'Czy serwer potrafi sam wysyłać nowe dane do aplikacji?',
          en: 'Can the server push new data to the app?',
        },
        hint: {
          pl: 'To technika o nazwie WebSocket: nowa wiadomość pojawia się od razu, bez odświeżania strony. Bez niej aplikacja musi co chwilę pytać serwer. Nie wiesz? Pomiń to pytanie.',
          en: 'This technique is called WebSocket: a new message appears at once, without refreshing the page. Without it, the app has to keep asking the server. Not sure? Skip this one.',
        },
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
        text: {
          pl: 'Czy strona firmowa ma mieć więcej niż 3 podstrony?',
          en: 'Will the business website have more than 3 pages?',
        },
        hint: {
          pl: 'Podstrony to np. Oferta, O nas, Realizacje i Kontakt. Jedna długa strona z sekcjami liczy się jako jedna.',
          en: 'Pages are, for example, Services, About, Portfolio and Contact. One long page with sections counts as one.',
        },
        addsWhen: 'yes',
        hours: 20,
      },
      {
        id: 'landing.design',
        text: { pl: 'Czy masz gotowy projekt graficzny strony?', en: 'Do you have a finished design for the website?' },
        hint: {
          pl: 'Czyli makiety, np. w Figmie, które pokazują kolory, układ i zdjęcia. Samo logo to jeszcze nie projekt.',
          en: 'That means mock-ups, for example in Figma, showing colours, layout and photos. A logo alone is not a design.',
        },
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
        text: {
          pl: 'Czy chcesz sam dodawać i zmieniać wpisy na blogu?',
          en: 'Do you want to add and edit blog posts yourself?',
        },
        hint: {
          pl: '„Tak” oznacza panel, w którym piszesz i publikujesz bez programisty. „Nie” oznacza, że wpisy podmieniam ja.',
          en: '“Yes” means a panel where you write and publish without a developer. “No” means I update the posts for you.',
        },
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
        text: { pl: 'Czy masz już gotowe tłumaczenia tekstów?', en: 'Are the translated texts ready?' },
        hint: {
          pl: 'Chodzi o teksty we wszystkich językach strony. Jeśli ich nie ma, dolicza się czas na ich zebranie i wstawienie w kilku turach.',
          en: 'That is, the texts in every language of the site. If they are missing, extra time covers collecting them and adding them in several rounds.',
        },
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
        text: { pl: 'Czy na mapie może być ponad 500 punktów?', en: 'Can the map show more than 500 markers?' },
        hint: {
          pl: 'Np. sklepów albo paczkomatów. Przy dużej liczbie trzeba je łączyć w grupy, bo inaczej mapa zwalnia i staje się nieczytelna.',
          en: 'For example shops or parcel lockers. With many of them, markers have to be grouped, or the map gets slow and hard to read.',
        },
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
          en: 'Should people delete their account and download their data themselves?',
        },
        hint: {
          pl: 'RODO daje do tego prawo. Można to zrobić przyciskiem w profilu albo obsługiwać takie prośby ręcznie, przez e-mail.',
          en: 'GDPR gives people this right. It can be a button in the profile, or you can handle such requests by hand, by email.',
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
        text: { pl: 'Czy dostawca AI jest już wybrany?', en: 'Is the AI provider already chosen?' },
        hint: {
          pl: 'Np. Claude albo OpenAI. Jeśli nie, porównam na Twoich przykładach jakość odpowiedzi i koszty.',
          en: 'For example Claude or OpenAI. If not, I will compare answer quality and cost on your own examples.',
        },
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
        text: {
          pl: 'Czy importowane pliki mają zawsze ten sam układ kolumn?',
          en: 'Do the imported files always have the same columns?',
        },
        hint: {
          pl: 'Jeśli każdy dostawca przysyła inny arkusz, potrzebny jest ekran, na którym użytkownik wskaże, co jest nazwą, a co ceną.',
          en: 'If every supplier sends a different sheet, people need a screen to say which column is the name and which is the price.',
        },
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
        text: {
          pl: 'Czy użytkownik ma sam dodawać kolumny na tablicy?',
          en: 'Should people add their own columns to the board?',
        },
        hint: {
          pl: '„Nie” oznacza stałe kolumny, np. Do zrobienia, W toku, Gotowe. „Tak” pozwala dodać np. „Czeka na klienta”.',
          en: '“No” means fixed columns, such as To do, In progress and Done. “Yes” lets people add one like “Waiting for customer”.',
        },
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
        text: {
          pl: 'Czy z historii zmian ma się dać przywrócić starszą wersję?',
          en: 'Should people be able to restore an older version from the history?',
        },
        hint: {
          pl: 'Sama historia pokazuje, kto i co zmienił. Przywracanie działa jak „cofnij”, także po kilku dniach.',
          en: 'The history alone shows who changed what. Restoring works like “undo”, even days later.',
        },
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
        text: {
          pl: 'Czy kody do logowania mają przychodzić SMS-em?',
          en: 'Should sign-in codes arrive by text message?',
        },
        hint: {
          pl: 'Tańsza opcja to aplikacja z kodami, np. Google Authenticator. SMS wymaga podłączenia płatnej bramki i kosztuje za każdą wiadomość.',
          en: 'The cheaper option is a code app such as Google Authenticator. Text messages need a paid gateway and cost money each time.',
        },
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
        text: { pl: 'Czy jedna osoba może należeć do kilku zespołów?', en: 'Can one person belong to several teams?' },
        hint: {
          pl: 'Np. księgowa, która obsługuje trzy firmy i przełącza się między nimi bez wylogowania.',
          en: 'For example an accountant who works for three companies and switches between them without signing out.',
        },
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
        text: { pl: 'Czy abonament ma mieć darmowy okres próbny?', en: 'Should the subscription have a free trial?' },
        hint: {
          pl: 'Np. 14 dni za darmo, a potem automatyczna płatność albo blokada dostępu. Dochodzą przypomnienia przed końcem okresu.',
          en: 'For example 14 days free, then an automatic payment or blocked access. Reminders before the trial ends are part of it.',
        },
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
        text: {
          pl: 'Czy faktury mają trafiać automatycznie do KSeF?',
          en: 'Should invoices be sent to KSeF automatically?',
        },
        hint: {
          pl: 'KSeF to państwowy system e-faktur. „Nie” wystarczy, jeśli faktury wystawiasz w programie księgowym, który już się z nim łączy.',
          en: 'KSeF is the Polish national e-invoicing system. “No” is enough if you issue invoices in accounting software that already connects to it.',
        },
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
        text: {
          pl: 'Czy klient może użyć kilku kodów rabatowych naraz?',
          en: 'Can a customer use several discount codes at once?',
        },
        hint: {
          pl: 'Np. „-10%” i „darmowa dostawa” w jednym zamówieniu. Trzeba wtedy ustalić, w jakiej kolejności liczą się rabaty.',
          en: 'For example “10% off” and “free delivery” in one order. It then has to be decided in which order the discounts apply.',
        },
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
        text: {
          pl: 'Czy opinie mają czekać na Twoją zgodę przed publikacją?',
          en: 'Should reviews wait for your approval before they appear?',
        },
        hint: {
          pl: '„Tak” oznacza listę oczekujących opinii z przyciskami „Opublikuj” i „Odrzuć”. „Nie” oznacza, że opinia widoczna jest od razu.',
          en: '“Yes” means a list of waiting reviews with “Publish” and “Reject” buttons. “No” means a review shows up at once.',
        },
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
        text: { pl: 'Czy masz już narzędzie do wysyłki newslettera?', en: 'Do you already have a newsletter tool?' },
        hint: {
          pl: 'Np. MailerLite, GetResponse albo Mailchimp. Formularz na stronie dopisuje do niego nowe adresy.',
          en: 'For example MailerLite, GetResponse or Mailchimp. The form on the site adds new addresses to it.',
        },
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
        text: {
          pl: 'Czy chcesz sam dodawać zdjęcia do galerii?',
          en: 'Do you want to add photos to the gallery yourself?',
        },
        hint: {
          pl: '„Tak” oznacza panel, w którym wgrywasz zdjęcia i zmieniasz ich kolejność. „Nie” oznacza, że zdjęcia podmieniam ja.',
          en: '“Yes” means a panel where you upload and reorder photos. “No” means I update the photos for you.',
        },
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
        text: {
          pl: 'Czy bez internetu trzeba też wprowadzać zmiany?',
          en: 'Must people be able to make changes without internet?',
        },
        hint: {
          pl: 'Samo przeglądanie jest prostsze. Edycja bez sieci wymaga zapamiętania zmian i wysłania ich później, a czasem pogodzenia dwóch różnych wersji.',
          en: 'Reading alone is simpler. Editing offline means storing the changes and sending them later, sometimes reconciling two different versions.',
        },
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
        text: {
          pl: 'Czy drugi system ma dokumentację dla programistów (API)?',
          en: 'Does the other system have developer documentation (API)?',
        },
        hint: {
          pl: 'Zwykle jest w pomocy producenta albo u jego wsparcia technicznego. Bez niej trzeba sprawdzać metodą prób, jak system odpowiada.',
          en: 'It is usually in the vendor’s help pages or available from their support. Without it, how the system responds has to be found by trial and error.',
        },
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
        text: {
          pl: 'Czy chcesz mierzyć konkretne działania na stronie?',
          en: 'Do you want to measure specific actions on the site?',
        },
        hint: {
          pl: 'Np. ile osób kliknęło „Zadzwoń” albo porzuciło koszyk. Podstawowa analityka pokazuje tylko liczbę wizyt i popularne strony.',
          en: 'For example how many people clicked “Call” or left their cart. Basic analytics shows only visits and popular pages.',
        },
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
        text: {
          pl: 'Czy status zamówienia ma pochodzić od firmy kurierskiej?',
          en: 'Should the order status come from the courier company?',
        },
        hint: {
          pl: '„Tak” oznacza automatyczne statusy, np. z InPostu albo DPD. „Nie” oznacza, że status zmieniasz ręcznie.',
          en: '“Yes” means automatic updates, for example from InPost or DPD. “No” means you change the status by hand.',
        },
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
        text: {
          pl: 'Czy produkt w konfiguratorze ma być pokazany w 3D?',
          en: 'Should the configurator show the product in 3D?',
        },
        hint: {
          pl: 'Klient może wtedy obracać model i od razu widzi zmiany. Bez 3D pokazują się zdjęcia wybranych wariantów. Modele 3D trzeba mieć lub zamówić osobno.',
          en: 'Customers can then rotate the model and see changes at once. Without 3D, they see photos of the chosen options. The 3D models have to be supplied or ordered separately.',
        },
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
        text: {
          pl: 'Czy oferta dla klienta ma powstawać jako PDF?',
          en: 'Should the quote for the customer be created as a PDF?',
        },
        hint: {
          pl: 'Plik z Twoim logo, pozycjami i cenami, gotowy do wysłania. Bez tego oferta jest widoczna tylko na stronie lub w e-mailu.',
          en: 'A file with your logo, items and prices, ready to send. Without it, the quote is visible only on the site or in an email.',
        },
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
          pl: 'Czy ulubione mają być takie same na telefonie i komputerze?',
          en: 'Should favourites be the same on phone and computer?',
        },
        hint: {
          pl: '„Tak” wymaga konta użytkownika. „Nie” oznacza, że lista jest zapamiętana tylko na jednym urządzeniu.',
          en: '“Yes” requires a user account. “No” means the list is remembered on one device only.',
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
        text: {
          pl: 'Czy projekt w Figmie zawiera widoki na telefon?',
          en: 'Does the Figma design include phone views?',
        },
        hint: {
          pl: 'Jeśli są tylko widoki na komputer, układ na telefon trzeba dopiero wymyślić i uzgodnić.',
          en: 'If there are only desktop views, the phone layout still has to be worked out and agreed.',
        },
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
        text: {
          pl: 'Czy z biblioteki komponentów ma korzystać kilka projektów?',
          en: 'Will several projects use the component library?',
        },
        hint: {
          pl: 'Np. strona, panel i sklep z tymi samymi przyciskami. Biblioteka musi być wtedy osobnym pakietem z własnymi wersjami.',
          en: 'For example a website, a panel and a shop with the same buttons. The library then has to be a separate package with its own versions.',
        },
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
        text: { pl: 'Czy obecny kod ma testy automatyczne?', en: 'Does the current code have automated tests?' },
        hint: {
          pl: 'Testy sprawdzają, czy po zmianach wszystko działa jak dawniej. Bez nich trzeba je najpierw dopisać do najważniejszych miejsc.',
          en: 'Tests check that everything still works after changes. Without them, the most important parts need tests first.',
        },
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
        text: {
          pl: 'Czy testy mają objąć ponad 10 scenariuszy?',
          en: 'Should the tests cover more than 10 scenarios?',
        },
        hint: {
          pl: 'Scenariusz to jedna droga użytkownika, np. „zaloguj się, dodaj produkt do koszyka i zapłać”.',
          en: 'A scenario is one path a person takes, for example “sign in, add a product to the cart and pay”.',
        },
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
        text: {
          pl: 'Czy po audycie dostępności mam też poprawić błędy?',
          en: 'Should I also fix the issues after the accessibility audit?',
        },
        hint: {
          pl: 'Sam audyt to raport z listą problemów. Poprawki, np. kontrastu i obsługi klawiaturą, możesz zlecić mnie albo swojemu zespołowi.',
          en: 'The audit itself is a report with a list of issues. The fixes, such as contrast and keyboard use, can be done by me or by your team.',
        },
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
        text: {
          pl: 'Czy po audycie szybkości mam też wdrożyć poprawki?',
          en: 'Should I also apply the fixes after the speed audit?',
        },
        hint: {
          pl: 'Sam audyt pokazuje, co spowalnia stronę. Poprawki to np. zmniejszenie zdjęć i usunięcie zbędnych skryptów.',
          en: 'The audit itself shows what slows the site down. Fixes are, for example, smaller images and fewer unnecessary scripts.',
        },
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
        text: {
          pl: 'Czy strona, na której poprawiam SEO, ma ponad 100 podstron?',
          en: 'Does the site that needs SEO have more than 100 pages?',
        },
        hint: {
          pl: 'Każdy produkt i wpis na blogu to osobna podstrona. Przy dużej liczbie poprawki trzeba zautomatyzować.',
          en: 'Every product and blog post is a separate page. With many of them, the fixes have to be automated.',
        },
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
        text: { pl: 'Czy do przeniesienia jest ponad 50 podstron?', en: 'Are there more than 50 pages to move?' },
        hint: {
          pl: 'Licz też wpisy na blogu i produkty. Małą stronę przenosi się ręcznie, a do dużej trzeba napisać skrypt.',
          en: 'Count blog posts and products too. A small site is moved by hand, a large one needs a script.',
        },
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
        text: {
          pl: 'Czy omówić wyniki przeglądu kodu z Twoim zespołem?',
          en: 'Should I go through the code review with your team?',
        },
        hint: {
          pl: 'Spotkanie online z pokazaniem najważniejszych uwag i odpowiedziami na pytania. Bez niego dostajesz raport na piśmie.',
          en: 'An online meeting to show the main findings and answer questions. Without it, you get a written report.',
        },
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
        text: {
          pl: 'Czy potrzebujesz osobnej wersji testowej strony?',
          en: 'Do you need a separate test version of the site?',
        },
        hint: {
          pl: 'To kopia pod innym adresem, na której sprawdzasz zmiany, zanim zobaczą je klienci.',
          en: 'It is a copy at another address, where you check changes before customers see them.',
        },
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
        text: { pl: 'Czy nagrać instrukcję obsługi wideo?', en: 'Should I record a video guide?' },
        hint: {
          pl: 'Krótkie nagrania ekranu, do których zespół może wracać. Bez nich zostaje instrukcja na piśmie.',
          en: 'Short screen recordings your team can come back to. Without them, there is a written manual.',
        },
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
        text: {
          pl: 'Czy na zgłoszenia mam reagować w ciągu 24 godzin?',
          en: 'Should I respond to reports within 24 hours?',
        },
        hint: {
          pl: 'Ważne, gdy na stronie sprzedajesz i awaria oznacza straty. Bez tego zgłoszenia obsługuję w najbliższych dniach roboczych.',
          en: 'It matters when you sell on the site and an outage costs money. Without it, I handle reports over the next working days.',
        },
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
        text: { pl: 'Czy masz gotowy projekt graficzny aplikacji?', en: 'Do you have a finished design for the app?' },
        hint: {
          pl: 'Czyli makiety ekranów, np. w Figmie. Jeśli ich nie ma, wygląd i układ trzeba dopiero zaprojektować.',
          en: 'That means mock-ups of the screens, for example in Figma. If there are none, the look and layout still have to be designed.',
        },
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
