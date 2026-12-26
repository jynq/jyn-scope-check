/** Storage can be blocked (private mode, strict settings). The app works without it. */
export function load(key: string): string | null {
  try {
    return localStorage.getItem(`jyn-scopecheck.${key}`)
  } catch {
    return null
  }
}

export function save(key: string, value: string) {
  try {
    localStorage.setItem(`jyn-scopecheck.${key}`, value)
  } catch {
    // Nothing to do: the choice lasts until the page is closed.
  }
}
