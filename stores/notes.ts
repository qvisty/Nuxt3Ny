/**
 * Pinia Store: stores/notes.ts
 *
 * Setup-stil store – bruger Composition API direkte.
 * Mere fleksibel end Options-stil.
 */
export const useNotesStore = defineStore('notes', () => {
  // State
  const notes = ref<{ id: number; text: string; done: boolean; createdAt: string }[]>([
    { id: 1, text: 'Lær Nuxt 3 Pinia integration', done: false, createdAt: new Date().toISOString() },
    { id: 2, text: 'Forstå storeToRefs()',          done: false, createdAt: new Date().toISOString() },
  ])
  const nextId = ref(3)

  // Getters (computed)
  const total     = computed(() => notes.value.length)
  const done      = computed(() => notes.value.filter(n => n.done).length)
  const remaining = computed(() => total.value - done.value)
  const allDone   = computed(() => total.value > 0 && done.value === total.value)

  // Actions
  function add(text: string) {
    if (!text.trim()) return
    notes.value.push({ id: nextId.value++, text: text.trim(), done: false, createdAt: new Date().toISOString() })
  }

  function toggle(id: number) {
    const note = notes.value.find(n => n.id === id)
    if (note) note.done = !note.done
  }

  function remove(id: number) {
    notes.value = notes.value.filter(n => n.id !== id)
  }

  function clearDone() {
    notes.value = notes.value.filter(n => !n.done)
  }

  return { notes, total, done, remaining, allDone, add, toggle, remove, clearDone }
})
