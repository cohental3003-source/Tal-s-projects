type Theme = 'light' | 'dark'

export function useTheme() {
  const currentTheme = useState<Theme>('theme', () => 'light')

  function toggleTheme() {
    currentTheme.value = currentTheme.value === 'light' ? 'dark' : 'light'

    if (import.meta.client) {
      document.documentElement.classList.toggle('dark', currentTheme.value === 'dark')
    }
  }

  function setTheme(theme: Theme) {
    currentTheme.value = theme

    if (import.meta.client) {
      document.documentElement.classList.toggle('dark', theme === 'dark')
    }
  }

  return {
    currentTheme: readonly(currentTheme),
    toggleTheme,
    setTheme,
  }
}
