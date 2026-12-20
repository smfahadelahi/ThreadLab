import { create } from 'zustand'
import { makeDesign, seedDesigns } from './data/templates'
import { uid } from './data/garments'

const LS_DESIGNS = 'threadlab.designs.v1'
const LS_PLAN = 'threadlab.plan.v1'

function loadDesigns() {
  try {
    const raw = localStorage.getItem(LS_DESIGNS)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {}
  const seeds = seedDesigns()
  try {
    localStorage.setItem(LS_DESIGNS, JSON.stringify(seeds))
  } catch {}
  return seeds
}

function loadPlan() {
  try {
    return localStorage.getItem(LS_PLAN) || 'free'
  } catch {
    return 'free'
  }
}

const clone = (o) => JSON.parse(JSON.stringify(o))

let lastCommit = { tag: null, time: 0 }

export const useStore = create((set, get) => ({
  screen: 'home',
  draft: null,
  designs: loadDesigns(),
  searchQuery: '',
  plan: loadPlan(),
  toasts: [],
  upgradeOpen: false,
  exportDesign: null,
  activeTool: null,
  selectedLayerId: null,
  past: [],
  future: [],

  toast: (message, type = 'ok') => {
    const id = Math.random().toString(36).slice(2)
    set((s) => ({ toasts: [...s.toasts, { id, message, type }] }))
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }))
    }, 2400)
  },

  setScreen: (screen) => set({ screen, activeTool: null }),
  setSearchQuery: (q) => set({ searchQuery: q }),
  setUpgradeOpen: (v) => set({ upgradeOpen: v }),
  openExport: (design) => set({ exportDesign: design }),
  closeExport: () => set({ exportDesign: null }),
  setActiveTool: (tool) => set((s) => ({ activeTool: s.activeTool === tool ? null : tool })),
  selectLayer: (id) => set({ selectedLayerId: id }),

  persist: () => {
    try {
      localStorage.setItem(LS_DESIGNS, JSON.stringify(get().designs))
    } catch {}
  },

  newDesign: (partial, name) => {
    const d = makeDesign(name || 'Untitled Design', partial || {})
    if (!partial) {
      d.garment = 'tshirt'
      d.color = 'black'
      d.side = 'front'
      d.layers = { front: [], back: [] }
      d.background = 'studio'
    }
    lastCommit = { tag: null, time: 0 }
    set({ draft: d, screen: 'editor', past: [], future: [], selectedLayerId: null, activeTool: null })
    get().toast('New blank design opened', 'ok')
  },

  openDesign: (id) => {
    const src = get().designs.find((d) => d.id === id)
    if (!src) return
    lastCommit = { tag: null, time: 0 }
    set({
      draft: clone(src),
      screen: 'editor',
      past: [],
      future: [],
      selectedLayerId: null,
      activeTool: null,
    })
  },

  snapshot: () => {
    const s = get()
    const snap = clone(s.draft)
    const now = Date.now()
    const coalesce = lastCommit.tag && now - lastCommit.time < 900
    lastCommit = { tag: null, time: now }
    if (!coalesce) {
      set({ past: [...s.past.slice(-39), snap], future: [] })
    }
  },

  mutate: (fn, tag) => {
    const s = get()
    if (!s.draft) return
    if (tag) {
      const now = Date.now()
      const coalesce = lastCommit.tag === tag && now - lastCommit.time < 900
      lastCommit = { tag, time: now }
      if (!coalesce) {
        set({ past: [...s.past.slice(-39), clone(s.draft)], future: [] })
      } else {
        set({ future: [] })
      }
    } else {
      set({ past: [...s.past.slice(-39), clone(s.draft)], future: [] })
    }
    set({ draft: fn(clone(s.draft)) })
  },

  undo: () => {
    const s = get()
    if (!s.past.length) return
    const prev = s.past[s.past.length - 1]
    set({
      past: s.past.slice(0, -1),
      future: [clone(s.draft), ...s.future].slice(0, 40),
      draft: prev,
    })
  },

  redo: () => {
    const s = get()
    if (!s.future.length) return
    const next = s.future[0]
    set({
      future: s.future.slice(1),
      past: [...s.past, clone(s.draft)].slice(-40),
      draft: next,
    })
  },

  saveDraft: () => {
    const s = get()
    if (!s.draft) return
    const designs = s.designs.slice()
    const i = designs.findIndex((d) => d.id === s.draft.id)
    const copy = clone(s.draft)
    if (i >= 0) designs[i] = copy
    else designs.unshift(copy)
    set({ designs })
    get().persist()
    get().toast('Design saved to My Designs', 'ok')
  },

  deleteDesign: (id) => {
    set((s) => ({ designs: s.designs.filter((d) => d.id !== id) }))
    get().persist()
    get().toast('Design deleted', 'warn')
  },

  duplicateDesign: (id) => {
    const src = get().designs.find((d) => d.id === id)
    if (!src) return
    const copy = clone(src)
    copy.name = src.name + ' Copy'
    copy.createdAt = Date.now()
    copy.id = uid()
    set((s) => ({ designs: [copy, ...s.designs] }))
    get().persist()
    get().toast('Design duplicated', 'ok')
  },

  setPlan: (plan) => {
    set({ plan })
    try {
      localStorage.setItem(LS_PLAN, plan)
    } catch {}
  },

  resetAll: () => {
    try {
      localStorage.removeItem(LS_DESIGNS)
    } catch {}
    set({ designs: seedDesigns() })
    get().persist()
    get().toast('Workspace reset', 'warn')
  },
}))
