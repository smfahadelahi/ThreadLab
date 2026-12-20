import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../store'
import Stage from './Stage'
import {
  GarmentPanel, ColorPanel, UploadPanel, AIPanel, TextPanel, StickersPanel,
  PlacementPanel, EffectPanel, BackgroundPanel, BrandPanel, LayersPanel,
} from './tools'
import {
  IconBack, IconUndo, IconRedo, IconExport, IconShirt, IconPalette, IconUpload, IconSpark, IconType,
  IconSticker, IconTarget, IconWand, IconImage, IconTag, IconLayers, IconCopy, IconTrash, IconX,
} from '../components/icons'
import { uid } from '../data/garments'

const TOOLS = [
  { id: 'garment', icon: IconShirt, label: 'Garment' },
  { id: 'color', icon: IconPalette, label: 'Color' },
  { id: 'upload', icon: IconUpload, label: 'Upload' },
  { id: 'ai', icon: IconSpark, label: 'AI Design' },
  { id: 'text', icon: IconType, label: 'Text' },
  { id: 'stickers', icon: IconSticker, label: 'Stickers' },
  { id: 'placement', icon: IconTarget, label: 'Placement' },
  { id: 'effect', icon: IconWand, label: 'Effect' },
  { id: 'background', icon: IconImage, label: 'Backdrop' },
  { id: 'brand', icon: IconTag, label: 'Brand' },
  { id: 'layers', icon: IconLayers, label: 'Layers' },
]

const PANELS = {
  garment: GarmentPanel,
  color: ColorPanel,
  upload: UploadPanel,
  ai: AIPanel,
  text: TextPanel,
  stickers: StickersPanel,
  placement: PlacementPanel,
  effect: EffectPanel,
  background: BackgroundPanel,
  brand: BrandPanel,
  layers: LayersPanel,
}

function SelectionBar() {
  const selectedId = useStore((s) => s.selectedLayerId)
  const draft = useStore((s) => s.draft)
  const mutate = useStore((s) => s.mutate)
  const selectLayer = useStore((s) => s.selectLayer)
  const toast = useStore((s) => s.toast)
  if (!selectedId) return null
  const layer = draft.layers[draft.side].find((l) => l.id === selectedId)
  if (!layer) return null
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute left-1/2 -translate-x-1/2 top-3 z-30 glass-strong rounded-full pl-4 pr-1.5 py-1.5 flex items-center gap-1 shadow-soft"
    >
      <span className="text-[11px] font-semibold text-lime mr-1">{layer.kind === 'text' ? 'Text' : layer.kind === 'sticker' ? 'Sticker' : 'Artwork'}</span>
      <button
        onClick={() => {
          mutate((d) => {
            const l = d.layers[d.side].find((x) => x.id === selectedId)
            if (l) {
              const copy = JSON.parse(JSON.stringify(l))
              copy.id = uid()
              copy.x = l.x + 4
              copy.y = l.y + 4
              d.layers[d.side].push(copy)
            }
            return d
          })
          toast('Layer duplicated', 'ok')
        }}
        className="p-2 rounded-full text-zinc-300 hover:bg-white/10 transition-colors"
      >
        <IconCopy size={15} />
      </button>
      <button
        onClick={() => {
          mutate((d) => {
            d.layers[d.side] = d.layers[d.side].filter((x) => x.id !== selectedId)
            return d
          })
          selectLayer(null)
          toast('Layer deleted', 'warn')
        }}
        className="p-2 rounded-full text-zinc-300 hover:text-[#FF4D6D] hover:bg-white/10 transition-colors"
      >
        <IconTrash size={15} />
      </button>
      <button onClick={() => selectLayer(null)} className="p-2 rounded-full text-zinc-400 hover:bg-white/10 transition-colors">
        <IconX size={15} />
      </button>
    </motion.div>
  )
}

function ToolButton({ tool, active, onClick }) {
  const Icon = tool.icon
  return (
    <button
      onClick={onClick}
      className={`shrink-0 flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-all duration-200 active:scale-90 ${
        active ? 'bg-violet text-white shadow-glow' : 'text-zinc-400 hover:text-white hover:bg-white/5'
      }`}
    >
      <Icon size={19} />
      <span className="text-[9.5px] font-semibold leading-none whitespace-nowrap">{tool.label}</span>
    </button>
  )
}

export default function Editor() {
  const draft = useStore((s) => s.draft)
  const activeTool = useStore((s) => s.activeTool)
  const setActiveTool = useStore((s) => s.setActiveTool)
  const setScreen = useStore((s) => s.setScreen)
  const mutate = useStore((s) => s.mutate)
  const undo = useStore((s) => s.undo)
  const redo = useStore((s) => s.redo)
  const past = useStore((s) => s.past)
  const future = useStore((s) => s.future)
  const openExport = useStore((s) => s.openExport)
  const saveDraft = useStore((s) => s.saveDraft)
  const toast = useStore((s) => s.toast)

  if (!draft) return null
  const Panel = activeTool ? PANELS[activeTool] : null

  function goBack() {
    saveDraft()
    setScreen('home')
  }

  return (
    <div className="h-full flex flex-col bg-ink">
      {/* top bar */}
      <div className="shrink-0 glass-strong border-b border-line px-3 sm:px-5 py-3 flex items-center gap-2 z-40">
        <button onClick={goBack} className="p-2 rounded-xl hover:bg-white/5 text-zinc-300 transition-colors active:scale-95" aria-label="Back">
          <IconBack size={19} />
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="font-display font-700 text-[15px] tracking-tight truncate">{draft.name}</h1>
          <p className="text-[10px] text-zinc-500 hidden sm:block">Autosaves to My Designs when you go back</p>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={undo}
            disabled={!past.length}
            className="p-2 rounded-xl hover:bg-white/5 text-zinc-300 transition-colors active:scale-95 disabled:opacity-25"
            aria-label="Undo"
          >
            <IconUndo size={17} />
          </button>
          <button
            onClick={redo}
            disabled={!future.length}
            className="p-2 rounded-xl hover:bg-white/5 text-zinc-300 transition-colors active:scale-95 disabled:opacity-25"
            aria-label="Redo"
          >
            <IconRedo size={17} />
          </button>
        </div>
        {/* front/back toggle */}
        <div className="flex bg-card border border-line rounded-full p-0.5">
          {['front', 'back'].map((s) => (
            <button
              key={s}
              onClick={() => {
                if (draft.side !== s) {
                  mutate((d) => ({ ...d, side: s }))
                  useStore.getState().selectLayer(null)
                }
              }}
              className={`px-3.5 py-1.5 rounded-full text-[11.5px] font-bold capitalize transition-all duration-300 ${
                draft.side === s ? 'bg-lime text-ink shadow-lime' : 'text-zinc-400'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <button
          onClick={() => {
            saveDraft()
            openExport(draft)
          }}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-violet text-white text-[12.5px] font-bold font-display shadow-glow hover:bg-violetSoft transition-all active:scale-95"
        >
          <IconExport size={15} /> <span className="hidden sm:inline">Export</span>
        </button>
      </div>

      {/* body */}
      <div className="flex-1 flex min-h-0 relative">
        {/* desktop sidebar */}
        <aside className="hidden lg:flex flex-col w-[76px] shrink-0 border-r border-line glass-strong z-30 overflow-y-auto no-scrollbar py-3 gap-1 items-center">
          {TOOLS.map((t) => (
            <ToolButton key={t.id} tool={t} active={activeTool === t.id} onClick={() => setActiveTool(t.id)} />
          ))}
        </aside>

        <div className="flex-1 relative min-w-0">
          <Stage />
          <SelectionBar />
        </div>

        {/* desktop panel */}
        <AnimatePresence>
          {Panel && (
            <motion.div
              key={activeTool}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="hidden lg:block w-[320px] shrink-0 border-l border-line glass-strong z-30 overflow-y-auto no-scrollbar p-3.5"
            >
              <div className="flex items-center justify-between mb-2 px-1">
                <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-zinc-500">Tool</span>
                <button onClick={() => setActiveTool(null)} className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400">
                  <IconX size={14} />
                </button>
              </div>
              <Panel />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* mobile panel + dock */}
      <div className="lg:hidden shrink-0 z-40">
        <AnimatePresence>
          {Panel && (
            <motion.div
              key={activeTool}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="px-3 pb-2"
            >
              <div className="max-h-[38vh] overflow-y-auto no-scrollbar rounded-[20px]">
                <div className="relative">
                  <button
                    onClick={() => setActiveTool(null)}
                    className="absolute top-3 right-3 z-10 p-1.5 rounded-lg bg-black/40 text-zinc-300"
                  >
                    <IconX size={13} />
                  </button>
                  <Panel />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="glass-strong border-t border-line px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] safe-bottom">
          <div className="flex gap-1 overflow-x-auto no-scrollbar">
            {TOOLS.map((t) => (
              <ToolButton key={t.id} tool={t} active={activeTool === t.id} onClick={() => setActiveTool(t.id)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
