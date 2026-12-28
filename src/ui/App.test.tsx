import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it, vi } from 'vitest'
import { App } from './App'
import { useStore } from './store'

beforeEach(() => {
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
  localStorage.clear()
  document.documentElement.dataset.theme = 'light'
  useStore.setState({
    lang: 'pl',
    brief: 'panel ról z eksportem CSV i filtrowaniem',
    answers: {},
    off: [],
    added: [],
    kind: 'extension',
  })
  render(<App />)
})

const total = () => screen.getByRole('heading', { name: /Razem|Total/ }).parentElement!

it('recounts the total after an answer and after switching an item off', async () => {
  const user = userEvent.setup()
  expect(total()).toHaveTextContent('29–92 godz.')

  const question = screen.getByRole('group', { name: 'Czy klient może tworzyć własne role?', hidden: true })
  await user.click(within(question).getByText('Nie'))
  expect(total()).toHaveTextContent('29–82 godz.')

  await user.click(screen.getByRole('checkbox', { name: 'Uwzględnij: Eksport do pliku' }))
  expect(total()).toHaveTextContent('26–70 godz.')
})

it('keeps answers when the language changes', async () => {
  useStore.setState({ answers: { 'roles.custom': 'no' } })
  await userEvent.click(screen.getByRole('button', { name: 'EN: switch to English' }))
  expect(total()).toHaveTextContent('29–82 h')
  expect(screen.getByRole('textbox')).toHaveValue('role panel with CSV export and filtering')
  expect(document.documentElement.lang).toBe('en')
})

it('never translates the words of the visitor', async () => {
  useStore.setState({ brief: 'mój własny formularz' })
  await userEvent.click(screen.getByRole('button', { name: 'EN: switch to English' }))
  expect(screen.getByRole('textbox')).toHaveValue('mój własny formularz')
})

it('switches and remembers the theme', async () => {
  await userEvent.click(screen.getByRole('button', { name: 'Włącz czarny motyw' }))
  expect(document.documentElement.dataset.theme).toBe('dark')
  expect(localStorage.getItem('jyn-scopecheck.theme')).toBe('dark')
})

it('asks for more when the brief is vague', async () => {
  await userEvent.clear(screen.getByRole('textbox'))
  await userEvent.type(screen.getByRole('textbox'), 'chcę nowoczesną stronę')
  expect(screen.getByText(/Nie widzę tu jeszcze konkretnej funkcji/)).toBeInTheDocument()
  expect(screen.queryByText('Razem')).not.toBeInTheDocument()
})

it('builds a scope from the list alone', async () => {
  const user = userEvent.setup()
  await user.clear(screen.getByRole('textbox'))
  const chip = screen.getByRole('button', { name: 'Eksport do pliku', hidden: true })
  await user.click(chip)
  expect(chip).toHaveAttribute('aria-pressed', 'true')
  // The list is added because an export needs it.
  expect(screen.getByRole('checkbox', { name: 'Uwzględnij: Lista danych' })).toBeChecked()
  expect(total()).toHaveTextContent('15–48 godz.')
})

it('takes a recognised feature out of the scope and puts it back', async () => {
  const user = userEvent.setup()
  const chip = screen.getByRole('button', { name: 'Eksport do pliku', hidden: true })
  await user.click(chip)
  expect(total()).toHaveTextContent('26–80 godz.')
  await user.click(chip)
  expect(total()).toHaveTextContent('29–92 godz.')
})

it('counts a new app from the price on the website', async () => {
  const user = userEvent.setup()
  await user.click(screen.getByRole('button', { name: 'sklep B2B z płatnościami, ale bez logowania' }))
  expect(screen.getByRole('radio', { name: 'Nowa aplikacja' })).toBeChecked()
  expect(screen.getByRole('radio', { name: 'Strona firmowa' })).toBeDisabled()
  expect(total()).toHaveTextContent('od 8000 zł netto')

  await user.click(screen.getByRole('radio', { name: 'Rozbudowa istniejącego' }))
  expect(total()).toHaveTextContent('od 2600 zł netto')
})

it('explains a total raised to the price list', async () => {
  const user = userEvent.setup()
  await user.click(screen.getByRole('radio', { name: 'Nowa aplikacja' }))
  await user.clear(screen.getByRole('textbox'))
  await user.type(screen.getByRole('textbox'), 'ankieta')
  expect(total()).toHaveTextContent('od 8000 zł netto')
  expect(total()).toHaveTextContent('taki projekt zaczyna się od 8000 zł')
})
