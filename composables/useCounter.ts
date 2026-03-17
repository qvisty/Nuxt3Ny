/**
 * useCounter – Custom composable der demonstrerer useState.
 *
 * useState() er Nuxt 3's SSR-sikre erstatning for ref():
 * - Delt på tværs af komponenter via nøgle
 * - Hydreres korrekt fra server til client
 * - Auto-importeret fra composables/
 */
export const useCounter = () => {
  // useState(key, initialValue) – state deles på tværs af komponenter
  const count = useState<number>('counter', () => 0)

  const increment = () => count.value++
  const decrement = () => count.value--
  const reset = () => (count.value = 0)

  return { count, increment, decrement, reset }
}
