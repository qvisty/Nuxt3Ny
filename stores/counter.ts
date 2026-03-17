/**
 * Pinia Store: stores/counter.ts
 *
 * Options API-stil store (alternativ til Setup-stil).
 * Auto-importeres via @pinia/nuxt.
 *
 * Forskellen fra useState:
 * - Pinia: getters, actions, devtools, plugins, SSR-hydration
 * - useState: simpel, ingen setup, perfekt til simple værdier
 */
export const useCounterStore = defineStore('pinia-counter', {
  // State – svarer til data() i Options API
  state: () => ({
    count:   0,
    history: [] as { action: string; value: number; at: string }[],
    step:    1,
  }),

  // Getters – computed properties
  getters: {
    doubled:    (state) => state.count * 2,
    isPositive: (state) => state.count > 0,
    isZero:     (state) => state.count === 0,
    historyLength: (state) => state.history.length,
  },

  // Actions – metoder (kan være async)
  actions: {
    increment() {
      this.history.push({ action: 'increment', value: this.count, at: new Date().toISOString() })
      this.count += this.step
    },
    decrement() {
      this.history.push({ action: 'decrement', value: this.count, at: new Date().toISOString() })
      this.count -= this.step
    },
    reset() {
      this.history = []
      this.count = 0
    },
    setStep(n: number) {
      this.step = Math.max(1, n)
    },
    async fetchRemoteCount() {
      // Eksempel på async action
      const data = await $fetch<{ current: number }>('/api/counter', {
        method: 'POST',
        body: { action: 'increment' },
      })
      this.count = data.current
    },
  },
})
