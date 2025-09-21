import { create } from 'zustand'

export const useStoryStore = create((set, get) => ({
  panels: [
    { id: 1, text: 'Once upon a time in a neon city...', image: null, choices: [{ text: 'Explore', next: 2 }, { text: 'Hide', next: 3 }] },
    { id: 2, text: 'You find a glowing artifact.', image: null, choices: [{ text: 'Take it', next: null }, { text: 'Leave it', next: null }] },
    { id: 3, text: 'Shadows approach...', image: null, choices: [{ text: 'Fight', next: null }, { text: 'Run', next: null }] }
  ],
  panelCount: 3,
  addPanel: () => {
    const { panelCount, panels } = get()
    if (panelCount < 5) {
      set({ panels: [...panels, { id: panelCount + 1, text: '', image: null, choices: [{ text: '', next: null }, { text: '', next: null }] }], panelCount: panelCount + 1 })
    }
  },
  removePanel: (id) => {
    const { panels, panelCount } = get()
    set({ panels: panels.filter(p => p.id !== id), panelCount: panelCount - 1 })
  },
  updatePanel: (id, updates) => {
    const { panels } = get()
    const index = panels.findIndex(p => p.id === id)
    if (index !== -1) {
      const newPanels = [...panels]
      newPanels[index] = { ...newPanels[index], ...updates }
      set({ panels: newPanels })
    }
  },
  saveStory: async () => {
    // Mock or real API call
    console.log('Mock saving panels:', get().panels)
    return { success: true, id: 'mock-id' }
  }
}))