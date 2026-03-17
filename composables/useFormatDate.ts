/**
 * useFormatDate – Simpel utility composable.
 * Demonstrerer at composables ikke behøver reaktive referencer.
 */
export const useFormatDate = () => {
  const format = (date: Date | string, locale = 'da-DK') => {
    return new Date(date).toLocaleString(locale, {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  }

  const fromNow = (date: Date | string): string => {
    const diff = Date.now() - new Date(date).getTime()
    const seconds = Math.floor(diff / 1000)
    if (seconds < 60) return `${seconds}s siden`
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m siden`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}t siden`
    return `${Math.floor(seconds / 86400)}d siden`
  }

  return { format, fromNow }
}
