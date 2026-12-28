/**
 * Hand-labelled briefs. `expect` lists what a developer would put in the scope,
 * without "base" and without features added only because another one needs them.
 * Some are here because keywords cannot handle them: they keep the score honest.
 */
export type Brief = { text: string; expect: string[] }

export const PL: Brief[] = [
  { text: 'panel ról z eksportem CSV i filtrowaniem', expect: ['table', 'roles', 'export', 'filter'] },
  { text: 'sklep B2B z płatnościami, ale bez logowania', expect: ['table', 'payments'] },
  { text: 'rezerwacja wizyt z przypomnieniem SMS', expect: ['booking', 'notifications'] },
  { text: 'chcę nowoczesną stronę', expect: [] },
  { text: 'Lista zamówień z wyszukiwarką i sortowaniem po dacie', expect: ['table', 'search', 'filter'] },
  { text: 'formularz zgłoszeniowy z załącznikami', expect: ['form', 'upload'] },
  { text: 'dashboard z wykresami sprzedaży, eksport do Excela', expect: ['charts', 'export'] },
  { text: 'szukam kogoś do zrobienia wizytówki', expect: ['landing'] },
  { text: 'bez logowania i płatności, sam katalog produktów', expect: ['table'] },
  { text: 'czat z klientem na żywo', expect: ['live'] },
  { text: 'LOGOWANIE PRZEZ SSO I ZARZADZANIE UPRAWNIENIAMI', expect: ['login', 'roles', 'table'] },
  { text: 'ankieta dla pracowników, wyniki w raporcie', expect: ['form', 'charts'] },
  { text: 'klient dodaje zdjęcia usterki i dostaje powiadomienie o naprawie', expect: ['upload', 'notifications'] },
  { text: 'kalendarz zajęć z zapisami i płatnością BLIK', expect: ['booking', 'payments'] },
  { text: 'nie potrzebujemy koszyka, tylko historia zakupów', expect: ['table'] },
  { text: 'śledzenie kurierów na mapie w czasie rzeczywistym', expect: ['map', 'live'] },
  { text: 'spis pracowników, każdy szef widzi tylko swój dział', expect: ['table', 'roles'] },
  { text: 'możliwość pobrania faktur do arkusza', expect: ['export'] },
  { text: 'umawianie spotkań online', expect: ['booking'] },
  { text: 'nie tylko lista, ale też wyszukiwarka', expect: ['table', 'search'] },
  { text: 'strona firmowa z blogiem w dwóch językach', expect: ['landing', 'cms', 'languages'] },
  { text: 'chatbot AI, który odpowiada na pytania o produkty', expect: ['ai', 'table'] },
  { text: 'użytkownik edytuje swój profil i avatar', expect: ['profile', 'upload'] },
]

export const EN: Brief[] = [
  { text: 'role panel with CSV export and filtering', expect: ['table', 'roles', 'export', 'filter'] },
  { text: 'B2B shop with payments but without login', expect: ['table', 'payments'] },
  { text: 'appointment booking with SMS reminders', expect: ['booking', 'notifications'] },
  { text: 'I want a modern website', expect: [] },
  { text: 'admin panel with permissions and user search', expect: ['table', 'roles', 'search'] },
  { text: 'multi-step form with file upload', expect: ['form', 'upload'] },
  { text: 'sales dashboard with charts', expect: ['charts'] },
  { text: 'no login and no payments, just a product catalog', expect: ['table'] },
  { text: 'real-time chat for support', expect: ['live'] },
  { text: 'sign in with Google, then manage orders', expect: ['login', 'table'] },
  { text: 'table reservations for a restaurant', expect: ['booking'] },
  { text: 'author page for a book platform', expect: [] },
  { text: 'Stripe checkout with a cart', expect: ['payments'] },
  { text: 'reports exported to XLSX', expect: ['charts', 'export'] },
  { text: 'We do not need reports, only a sortable table of invoices', expect: ['table', 'filter'] },
  { text: 'survey with email notifications', expect: ['form', 'notifications'] },
  { text: 'let customers pick a time slot', expect: ['booking'] },
  { text: 'managers see everything, staff see only their own records', expect: ['roles', 'table'] },
  { text: 'live updates on order status', expect: ['orders', 'live'] },
  { text: 'drag and drop photos into a gallery', expect: ['upload', 'gallery'] },
  { text: 'company website with a blog and translations', expect: ['landing', 'cms', 'languages'] },
  { text: 'store locator on a map', expect: ['map', 'table'] },
  { text: 'AI assistant that drafts replies', expect: ['ai'] },
]
