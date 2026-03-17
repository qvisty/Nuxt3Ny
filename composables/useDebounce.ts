/**
 * useDebounce – Debouncer composable.
 * Demonstrerer at composables kan erstatte utility-biblioteker.
 */
export function useDebounce<T>(value: Ref<T>, delay = 300) {
  const debouncedValue = ref<T>(value.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout>

  watch(value, (newVal) => {
    clearTimeout(timer)
    timer = setTimeout(() => { debouncedValue.value = newVal }, delay)
  })

  onUnmounted(() => clearTimeout(timer))

  return debouncedValue
}
