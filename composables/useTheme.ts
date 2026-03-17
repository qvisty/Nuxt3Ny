/**
 * useTheme – Demonstrerer useColorMode-mønster med useState.
 * Tilstand overlever navigation (SSR-sikker).
 */
export const useTheme = () => {
  const theme = useState<'dark' | 'light'>('app-theme', () => 'dark')

  const toggle = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  return { theme, toggle }
}
