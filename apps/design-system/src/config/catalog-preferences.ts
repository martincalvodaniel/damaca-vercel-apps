export const preferencePrefix = "damaca-design-system:"
export const themeStorageKey = `${preferencePrefix}theme`

export const themeBootstrapScript = `
try {
  if (localStorage.getItem("${themeStorageKey}") === "dark") {
    document.documentElement.dataset.damacaTheme = "dark"
  }
} catch {}
`
