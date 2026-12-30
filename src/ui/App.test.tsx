import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it, vi } from 'vitest'
import { App } from './App'
import { useStore } from './store'

beforeEach(() => {
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
  vi.stubGlobal('scrollTo', () => {})
  localStorage.clear()
  document.documentElement.dataset.theme = 'light'
  useStore.setState({
    lang: 'pl',
    brief: '',
    answers: {},
    off: [],
    added: [],
    aside: [],
    autoLanding: false,
    kind: null,
    backend: null,
  })
  render(<App />)
})

const user = userEvent.setup()
const button = (name: string | RegExp) => screen.getByRole('button', { name })
const radio = (name: RegExp) => screen.getByRole('radio', { name })
const feature = (name: RegExp) => screen.getByRole('checkbox', { name })
const total = () => document.querySelector('output')!
const example = () => user.click(button('sklep B2B z płatnościami, ale bez logowania'))
const next = () => user.click(button('Dalej'))

it('walks from the description to the result', async () => {
  await example()
  await user.click(radio(/Już jest/))
  expect(total()).toHaveTextContent('od 8200 zł netto')

  await next()
  expect(feature(/^Płatności/)).toBeChecked()
  expect(feature(/^Logowanie ?Logowanie/)).not.toBeChecked()

  await next()
  const question = screen.getByRole('group', { name: 'Czy operator płatności jest już wybrany?' })
  await user.click(within(question).getByRole('button', { name: 'Nie' }))
  expect(total()).toHaveTextContent('od 9200 zł netto')

  await next()
  expect(screen.getByRole('link', { name: 'Przenieś do formularza' })).toHaveAttribute(
    'href',
    expect.stringContaining('https://jyn.com.pl/#message='),
  )
})

it('offers a simple backend as experimental and flags features beyond it', async () => {
  await example()
  await user.click(radio(/Potrzebuję prostego backendu.*Usługa eksperymentalna/))
  expect(total()).toHaveTextContent('od 14 400 zł netto')
  expect(screen.getByText(/^Te funkcje wykraczają poza prosty backend/)).toHaveTextContent('backend: Płatności.')
})

it('does not let anyone reach the result without features', async () => {
  expect(button(/Wynik/)).toBeDisabled()
  await next()
  expect(button('Dalej')).toBeDisabled()
  await user.click(feature(/^Formularz/))
  expect(button('Dalej')).toBeEnabled()
})

it('always lets the visitor choose a business website and undo it', async () => {
  await example()
  await user.click(radio(/Już jest/))
  await user.click(radio(/Strona firmowa/))
  expect(radio(/Strona firmowa/)).toBeChecked()
  expect(total()).toHaveTextContent('od 3000 zł netto')
  expect(screen.getByText(/^Odłożone/)).toHaveTextContent('Lista danych, Płatności')
  expect(screen.queryByText('Kto zrobi backend?')).not.toBeInTheDocument()

  await user.click(button('Przywróć i policz jako aplikację'))
  expect(radio(/Nowa aplikacja/)).toBeChecked()
  expect(total()).toHaveTextContent('od 8200 zł netto')
  await next()
  expect(feature(/^Płatności/)).toBeChecked()
})

it('offers only website features for a business website', async () => {
  await user.click(radio(/Strona firmowa/))
  await next()
  expect(feature(/^Strona firmowa/)).toBeChecked()
  expect(screen.queryByRole('checkbox', { name: /^Płatności/ })).not.toBeInTheDocument()
})

it('filters by category, size, text and selection', async () => {
  await next()
  await user.click(button(/^Usługi/))
  expect(feature(/^Audyt dostępności WCAG/)).toBeInTheDocument()
  expect(screen.queryByRole('checkbox', { name: /^Lista danych/ })).not.toBeInTheDocument()

  await user.click(button('Do 10 godz.'))
  expect(screen.queryByRole('checkbox', { name: /^Audyt dostępności WCAG/ })).not.toBeInTheDocument()

  await user.type(screen.getByRole('searchbox'), 'płatności')
  await user.click(button('Wyczyść filtry'))
  await user.type(screen.getByRole('searchbox'), 'PLATNOSCI')
  await user.click(feature(/^Płatności/))
  await user.clear(screen.getByRole('searchbox'))
  await user.click(button(/^Tylko wybrane/))
  expect(screen.getAllByRole('checkbox')).toHaveLength(1)
})

it('adds a list that filtering needs, and brings it back after it was removed', async () => {
  await next()
  await user.click(feature(/^Filtrowanie/))
  expect(feature(/^Lista danych ?Dodane, bo wymaga tego: Filtrowanie/)).toBeChecked()
  await user.click(feature(/^Lista danych/))
  await user.click(feature(/^Filtrowanie/))
  await user.click(feature(/^Filtrowanie/))
  expect(feature(/^Lista danych/)).toBeChecked()
})

it('changes the language of an example but not of the visitor’s own words', async () => {
  await example()
  await user.click(button('EN: switch to English'))
  expect(screen.getByRole('textbox')).toHaveValue('B2B shop with payments but without login')
  expect(document.documentElement.lang).toBe('en')
  await user.clear(screen.getByRole('textbox'))
  await user.type(screen.getByRole('textbox'), 'mój formularz')
  await user.click(button('PL: przełącz na polski'))
  expect(screen.getByRole('textbox')).toHaveValue('mój formularz')
})

it('switches and remembers the theme', async () => {
  await user.click(button('Włącz czarny motyw'))
  expect(document.documentElement.dataset.theme).toBe('dark')
  expect(localStorage.getItem('jyn-scopecheck.theme')).toBe('dark')
})

it('shows every price as net', async () => {
  for (const name of [/Nowa aplikacja/, /Strona firmowa/, /Istniejący projekt/]) {
    expect(radio(name).closest('label')).toHaveTextContent(/zł netto/)
  }
})

it('explains every question', async () => {
  await user.type(screen.getByRole('textbox'), 'wyszukiwarka')
  await next()
  await next()
  const question = 'Czy wyszukiwarka ma rozumieć opisy, a nie tylko nazwy?'
  const hint = document.getElementById(button(`Wyjaśnij: ${question}`).getAttribute('popovertarget')!)
  expect(hint).toHaveTextContent('kurtka zimowa')
  expect(screen.getByText('Wyszukiwarka: „Tak” dodaje 32 godz.')).toBeInTheDocument()
})

it('starts over and can bring the choices back', async () => {
  expect(screen.queryByRole('button', { name: 'Zacznij od nowa' })).toBeNull()
  await example()
  await user.click(radio(/Już jest/))
  await next()
  await user.click(button('Zacznij od nowa'))
  await waitFor(() => expect(screen.getByRole('heading', { name: 'Co budujemy?' })).toHaveFocus())
  expect(screen.getByRole('textbox')).toHaveValue('')
  expect(radio(/Już jest/)).not.toBeChecked()

  await user.click(button('Cofnij'))
  expect(feature(/^Płatności/)).toBeChecked()
  expect(total()).toHaveTextContent('od 8200 zł netto')
})
