import React, { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../store'
import {
  GARMENT_LIST, COLORS, FONTS, STICKERS, EFFECTS, PLACEMENTS, AI_STYLES, PRINT_AREAS, uid,
} from '../data/garments'
import { stickerSVG } from '../utils/stickers'
import { generateDesignLayers, AI_EXAMPLES } from '../utils/aiDesign'
import {
  IconUpload, IconSpark, IconTrash, IconCopy, IconImage, IconType, IconSticker, IconTarget, IconWand, IconTag, IconLayers,
} from '../components/icons'

export function Panel({ title, children, icon }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      className="glass-strong rounded-[20px] p-4 shadow-soft"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-violetSoft">{icon}</span>
        <h3 className="font-display font-600 text-[15px] tracking-tight">{title}</h3>
      </div>
      {children}
    </motion.div>
  )
}

const row = 'flex gap-2 overflow-x-auto no-scrollbar pb-1'

export function GarmentPanel() {
  const draft = useStore((s) => s.draft)
  const mutate = useStore((s) => s.mutate)
  const toast = useStore((s) => s.toast)
  return (
    <Panel title="Garment">
      <div className="grid grid-cols-5 gap-2">
        {GARMENT_LIST.map((g) => (
          <button
            key={g.id}
            onClick={() => {
              mutate((d) => ({ ...d, garment: g.id }))
              toast(`${g.name} selected`, 'ok')
            }}
            className={`rounded-2xl p-2 flex flex-col items-center gap-1.5 border transition-all duration-200 active:scale-95 ${
              draft.garment === g.id ? 'bg-card2 border-violet shadow-glow' : 'bg-card border-line hover:border-zinc-600'
            }`}
          >
            <img src={g.img.front} alt={g.name} className="w-full aspect-square object-contain" draggable={false} />
            <span className="text-[10px] font-medium text-zinc-300 leading-none">{g.name}</span>
          </button>
        ))}
      </div>
    </Panel>
  )
}

export function ColorPanel() {
  const draft = useStore((s) => s.draft)
  const mutate = useStore((s) => s.mutate)
  const toast = useStore((s) => s.toast)
  return (
    <Panel title="Garment Color" icon={<IconImage size={17} />}>
      <div className={row}>
        {COLORS.map((c) => (
          <button
            key={c.id}
            onClick={() => {
              mutate((d) => ({ ...d, color: c.id }))
              toast(`${c.name} garment`, 'ok')
            }}
            className="flex flex-col items-center gap-1.5 shrink-0 active:scale-90 transition-transform"
          >
            <span
              className={`w-11 h-11 rounded-full border-2 transition-all duration-200 ${
                draft.color === c.id ? 'border-lime scale-110 shadow-lime' : 'border-white/10'
              }`}
              style={{ background: c.hex }}
            />
            <span className="text-[10px] text-zinc-400">{c.name}</span>
          </button>
        ))}
      </div>
    </Panel>
  )
}

export function UploadPanel() {
  const mutate = useStore((s) => s.mutate)
  const toast = useStore((s) => s.toast)
  const fileRef = useRef(null)
  const [busy, setBusy] = useState(false)

  function handleFile(f) {
    if (!f) return
    if (!/image\/(png|jpe?g|webp|svg)/.test(f.type)) {
      toast('Please use a PNG or JPG file', 'warn')
      return
    }
    setBusy(true)
    const r = new FileReader()
    r.onload = () => {
      const src = r.result
      mutate((d) => {
        d.layers[d.side].push({
          id: uid(), kind: 'image', src, x: 50, y: 50, rot: 0, w: 38, opacity: 0.95, effect: 'none',
        })
        return d
      })
      setBusy(false)
      toast('Artwork added — drag to move, scroll or pinch to resize', 'ok')
    }
    r.readAsDataURL(f)
  }

  return (
    <Panel title="Upload Artwork" icon={<IconUpload size={17} />}>
      <button
        onClick={() => fileRef.current?.click()}
        className="w-full rounded-2xl border-2 border-dashed border-zinc-700 hover:border-violet bg-card/60 py-6 flex flex-col items-center gap-2 transition-colors active:scale-[0.98]"
      >
        {busy ? <div className="shimmer w-10 h-10 rounded-xl" /> : <IconUpload size={22} className="text-violetSoft" />}
        <span className="text-sm font-medium">Tap to upload PNG / JPG</span>
        <span className="text-[11px] text-zinc-500">Transparent PNG works best · drag to move · pinch or scroll to resize</span>
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </Panel>
  )
}

export function AIPanel() {
  const mutate = useStore((s) => s.mutate)
  const toast = useStore((s) => s.toast)
  const [prompt, setPrompt] = useState('')
  const [style, setStyle] = useState('Streetwear')
  const [busy, setBusy] = useState(false)

  function generate() {
    if (!prompt.trim() || busy) return
    setBusy(true)
    setTimeout(() => {
      const layers = generateDesignLayers(prompt.trim(), style).map((l) => ({ ...l }))
      mutate((d) => {
        d.layers[d.side].push(...layers)
        d.aiPrompt = prompt.trim()
        return d
      })
      setBusy(false)
      toast('AI design placed on your garment', 'ok')
    }, 950)
  }

  return (
    <Panel title="AI Design" icon={<IconSpark size={17} />}>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Describe your design..."
        rows={2}
        className="w-full rounded-2xl bg-card border border-line px-3.5 py-3 text-sm placeholder:text-zinc-600 outline-none focus:border-violet resize-none"
      />
      <div className="flex gap-1.5 mt-2.5 overflow-x-auto no-scrollbar">
        {AI_STYLES.map((s) => (
          <button
            key={s}
            onClick={() => setStyle(s)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all active:scale-95 ${
              style === s ? 'bg-lime text-ink border-lime' : 'bg-card border-line text-zinc-300 hover:border-zinc-500'
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <button
        onClick={generate}
        disabled={!prompt.trim() || busy}
        className="mt-3 w-full py-3 rounded-2xl font-display font-700 text-sm bg-violet text-white shadow-glow hover:bg-violetSoft transition-all active:scale-[0.97] disabled:opacity-40 disabled:shadow-none flex items-center justify-center gap-2"
      >
        {busy ? (
          <>
            <span className="shimmer inline-block w-4 h-4 rounded-full" /> Generating…
          </>
        ) : (
          <>
            <IconSpark size={16} /> Generate Design
          </>
        )}
      </button>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {AI_EXAMPLES.slice(0, 3).map((e) => (
          <button key={e} onClick={() => setPrompt(e)} className="text-[11px] text-zinc-500 hover:text-lime transition-colors">
            {e}
          </button>
        ))}
      </div>
    </Panel>
  )
}

export function TextPanel() {
  const draft = useStore((s) => s.draft)
  const mutate = useStore((s) => s.mutate)
  const toast = useStore((s) => s.toast)
  const selectedId = useStore((s) => s.selectedLayerId)
  const selected = draft.layers[draft.side].find((l) => l.id === selectedId && l.kind === 'text')
  const [text, setText] = useState('')
  const [font, setFont] = useState('Archivo Black')
  const [size, setSize] = useState(8)
  const [color, setColor] = useState('#FFFFFF')
  const [outline, setOutline] = useState(false)
  const [curve, setCurve] = useState(false)

  useEffect(() => {
    if (selected) {
      setText(selected.text || '')
      setFont(selected.font || 'Archivo Black')
      setSize(selected.size || 8)
      setColor(selected.color || '#FFFFFF')
      setOutline(!!selected.outline)
      setCurve(!!selected.curve)
    } else {
      setText('')
    }
  }, [selected?.id])

  function applySelected(patch) {
    const id = useStore.getState().selectedLayerId
    mutate((d) => {
      const l = d.layers[d.side].find((x) => x.id === id)
      if (l) Object.assign(l, patch)
      return d
    }, `text-${id}`)
  }

  function add() {
    if (!text.trim()) return
    mutate((d) => {
      d.layers[d.side].push({
        id: uid(), kind: 'text', text: text.trim(), font, size, color,
        outline, outlineColor: '#0A0A0A', curve, x: 50, y: 48, rot: 0, opacity: 0.95, effect: 'none',
      })
      return d
    })
    toast('Text added', 'ok')
    setText('')
  }

  const swatches = ['#FFFFFF', '#0A0A0A', '#D4FF3F', '#8B5CF6', '#FF4D6D', '#E8B04B']

  return (
    <Panel title={selected ? 'Edit Text' : 'Add Text'} icon={<IconType size={17} />}>
      <input
        value={text}
        onChange={(e) => {
          setText(e.target.value)
          if (selected) applySelected({ text: e.target.value })
        }}
        placeholder="Your words..."
        className="w-full rounded-2xl bg-card border border-line px-3.5 py-3 text-sm placeholder:text-zinc-600 outline-none focus:border-violet"
      />
      <div className="grid grid-cols-2 gap-1.5 mt-2.5 max-h-36 overflow-y-auto no-scrollbar">
        {FONTS.map((f) => (
          <button
            key={f.id}
            onClick={() => {
              setFont(f.id)
              if (selected) applySelected({ font: f.id })
            }}
            className={`rounded-xl px-2.5 py-2 text-left text-[13px] border transition-all active:scale-95 ${
              font === f.id ? 'border-violet bg-violet/15 text-white' : 'border-line bg-card text-zinc-400'
            }`}
            style={{ fontFamily: `"${f.id}"` }}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3">
        <span className="text-[11px] text-zinc-500 w-8">Size</span>
        <input
          type="range" min="2.5" max="22" step="0.5" value={size}
          onChange={(e) => {
            const v = Number(e.target.value)
            setSize(v)
            if (selected) applySelected({ size: v })
          }}
          className="flex-1"
        />
      </div>
      <div className="flex items-center gap-1.5 mt-2.5">
        {swatches.map((c) => (
          <button
            key={c}
            onClick={() => {
              setColor(c)
              if (selected) applySelected({ color: c })
            }}
            className={`w-8 h-8 rounded-full border-2 transition-all active:scale-90 ${color === c ? 'border-lime scale-110' : 'border-white/10'}`}
            style={{ background: c }}
          />
        ))}
        <label className="flex items-center gap-1.5 ml-1 text-[11px] text-zinc-400 cursor-pointer">
          <input
            type="checkbox"
            checked={outline}
            onChange={(e) => {
              setOutline(e.target.checked)
              if (selected) applySelected({ outline: e.target.checked })
            }}
            className="accent-[#8B5CF6]"
          />
          Outline
        </label>
        <label className="flex items-center gap-1.5 ml-1 text-[11px] text-zinc-400 cursor-pointer">
          <input
            type="checkbox"
            checked={curve}
            onChange={(e) => {
              setCurve(e.target.checked)
              if (selected) applySelected({ curve: e.target.checked })
            }}
            className="accent-[#8B5CF6]"
          />
          Curve
        </label>
      </div>
      {!selected && (
        <button
          onClick={add}
          disabled={!text.trim()}
          className="mt-3 w-full py-3 rounded-2xl font-display font-700 text-sm bg-lime text-ink shadow-lime hover:brightness-110 transition-all active:scale-[0.97] disabled:opacity-40"
        >
          Add Text to Shirt
        </button>
      )}
    </Panel>
  )
}

export function StickersPanel() {
  const mutate = useStore((s) => s.mutate)
  const toast = useStore((s) => s.toast)
  const [color, setColor] = useState('#D4FF3F')
  const colors = ['#D4FF3F', '#FFFFFF', '#8B5CF6', '#FF4D6D', '#0A0A0A']
  return (
    <Panel title="Stickers" icon={<IconSticker size={17} />}>
      <div className="flex gap-1.5 mb-3">
        {colors.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            className={`w-7 h-7 rounded-full border-2 transition-all active:scale-90 ${color === c ? 'border-lime scale-110' : 'border-white/10'}`}
            style={{ background: c }}
          />
        ))}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {STICKERS.map((s) => (
          <button
            key={s.id}
            onClick={() => {
              mutate((d) => {
                d.layers[d.side].push({
                  id: uid(), kind: 'sticker', src: stickerSVG(s.id.toLowerCase(), color), sticker: s.id,
                  x: 50, y: 50, rot: 0, w: 16, opacity: 0.95, effect: 'none',
                })
                return d
              })
              toast(`${s.name} sticker added`, 'ok')
            }}
            className="rounded-2xl bg-card border border-line p-3 flex items-center justify-center hover:border-violet transition-all active:scale-90"
          >
            <img src={stickerSVG(s.id.toLowerCase(), color)} alt={s.name} className="w-9 h-9" draggable={false} />
          </button>
        ))}
      </div>
    </Panel>
  )
}

export function PlacementPanel() {
  const draft = useStore((s) => s.draft)
  const mutate = useStore((s) => s.mutate)
  const toast = useStore((s) => s.toast)
  const selectedId = useStore((s) => s.selectedLayerId)

  function apply(place) {
    const area = PRINT_AREAS[draft.garment][place === 'back' ? 'back' : draft.side]
    const key = place === 'back' ? 'full' : place
    const a = area[key]
    const side = place === 'back' ? 'back' : draft.side
    mutate((d) => {
      const layers = selectedId ? d.layers[side].filter((l) => l.id === selectedId) : d.layers[side]
      layers.forEach((l) => {
        l.x = a.x
        l.y = a.y
        if (l.kind === 'text') l.size = Math.max(3, a.w * (place === 'full' || place === 'back' ? 0.2 : 0.32))
        else l.w = a.w * (place === 'full' || place === 'back' ? 0.92 : 0.85)
        l.rot = 0
      })
      d.side = side
      return d
    })
    toast(`Placed: ${PLACEMENTS.find((p) => p.id === place)?.name}`, 'ok')
  }

  return (
    <Panel title="Placement" icon={<IconTarget size={17} />}>
      <div className="grid grid-cols-2 gap-2">
        {PLACEMENTS.map((p) => (
          <button
            key={p.id}
            onClick={() => apply(p.id)}
            className="rounded-2xl bg-card border border-line px-3 py-3.5 text-left text-[13px] font-medium hover:border-lime transition-all active:scale-95"
          >
            {p.name}
          </button>
        ))}
      </div>
      <p className="text-[11px] text-zinc-500 mt-2.5">Applies to the selected layer, or every layer if none is selected.</p>
    </Panel>
  )
}

export function EffectPanel() {
  const draft = useStore((s) => s.draft)
  const mutate = useStore((s) => s.mutate)
  const toast = useStore((s) => s.toast)
  const selectedId = useStore((s) => s.selectedLayerId)
  return (
    <Panel title="Print Effect" icon={<IconWand size={17} />}>
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
        {EFFECTS.map((e) => (
          <button
            key={e.id}
            onClick={() => {
              mutate((d) => {
                const layers = selectedId ? d.layers[d.side].filter((l) => l.id === selectedId) : d.layers[d.side]
                layers.forEach((l) => (l.effect = e.id))
                return d
              })
              toast(`Effect: ${e.name}`, 'ok')
            }}
            className="shrink-0 px-3.5 py-2.5 rounded-2xl bg-card border border-line text-[13px] font-medium hover:border-violet transition-all active:scale-95"
          >
            {e.name}
          </button>
        ))}
      </div>
    </Panel>
  )
}

export function BackgroundPanel() {
  const draft = useStore((s) => s.draft)
  const mutate = useStore((s) => s.mutate)
  const toast = useStore((s) => s.toast)
  const presets = [
    { id: 'studio', name: 'Studio' },
    { id: 'window', name: 'Window' },
    { id: 'palm', name: 'Palm' },
    { id: 'street', name: 'Street' },
  ]
  return (
    <Panel title="Background" icon={<IconImage size={17} />}>
      <div className="grid grid-cols-4 gap-2">
        {presets.map((p) => (
          <button
            key={p.id}
            onClick={() => {
              mutate((d) => ({ ...d, background: p.id }))
              toast(`Background: ${p.name}`, 'ok')
            }}
            className={`rounded-2xl overflow-hidden border-2 transition-all active:scale-95 ${
              draft.background === p.id ? 'border-lime' : 'border-line'
            }`}
          >
            <div className="h-12 bg-card2 flex items-center justify-center text-[10px] text-zinc-400">
              {p.name}
            </div>
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2.5 mt-3">
        <input
          type="color"
          value={draft.bgColor || '#141416'}
          onChange={(e) => mutate((d) => ({ ...d, background: 'color', bgColor: e.target.value }), `bgcol-${e.target.value}`)}
          className="w-10 h-10 rounded-full bg-transparent cursor-pointer"
        />
        <div className="text-[12px] text-zinc-400">
          Plain color backdrop
          <div className="text-[10px] text-zinc-600">Pick any hex for your studio shot</div>
        </div>
      </div>
    </Panel>
  )
}

export function BrandPanel() {
  const draft = useStore((s) => s.draft)
  const mutate = useStore((s) => s.mutate)
  const toast = useStore((s) => s.toast)
  return (
    <Panel title="Neck Label" icon={<IconTag size={17} />}>
      <label className="flex items-center justify-between rounded-2xl bg-card border border-line px-3.5 py-3 cursor-pointer">
        <span className="text-[13px] font-medium">Show woven neck label</span>
        <input
          type="checkbox"
          checked={!!draft.brand?.show}
          onChange={(e) => {
            mutate((d) => {
              d.brand = { ...d.brand, show: e.target.checked }
              return d
            })
            toast(e.target.checked ? 'Neck label added' : 'Neck label removed', 'ok')
          }}
          className="accent-[#8B5CF6] w-4 h-4"
        />
      </label>
      {draft.brand?.show && (
        <input
          value={draft.brand.text || ''}
          maxLength={14}
          onChange={(e) =>
            mutate((d) => {
              d.brand = { ...d.brand, text: e.target.value.toUpperCase() }
              return d
            }, `brand-${e.target.value}`)
          }
          placeholder="BRAND TEXT"
          className="mt-2.5 w-full rounded-2xl bg-card border border-line px-3.5 py-3 text-sm placeholder:text-zinc-600 outline-none focus:border-violet"
        />
      )}
    </Panel>
  )
}

export function LayersPanel() {
  const draft = useStore((s) => s.draft)
  const mutate = useStore((s) => s.mutate)
  const selectedId = useStore((s) => s.selectedLayerId)
  const selectLayer = useStore((s) => s.selectLayer)
  const toast = useStore((s) => s.toast)
  const layers = [...(draft.layers[draft.side] || [])].reverse()

  function duplicate(id) {
    mutate((d) => {
      const l = d.layers[d.side].find((x) => x.id === id)
      if (l) {
        d.layers[d.side].push({ ...JSON.parse(JSON.stringify(l)), id: uid(), x: l.x + 4, y: l.y + 4 })
      }
      return d
    })
    toast('Layer duplicated', 'ok')
  }
  function remove(id) {
    mutate((d) => {
      d.layers[d.side] = d.layers[d.side].filter((x) => x.id !== id)
      return d
    })
    toast('Layer deleted', 'warn')
  }

  if (!layers.length) {
    return (
      <Panel title={`Layers — ${draft.side}`} icon={<IconLayers size={17} />}>
        <p className="text-[12px] text-zinc-500">No layers yet. Add artwork, text, stickers or an AI design.</p>
      </Panel>
    )
  }

  return (
    <Panel title={`Layers — ${draft.side}`} icon={<IconLayers size={17} />}>
      <div className="flex flex-col gap-1.5 max-h-56 overflow-y-auto no-scrollbar">
        {layers.map((l) => (
          <div
            key={l.id}
            onClick={() => selectLayer(l.id === selectedId ? null : l.id)}
            className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 border cursor-pointer transition-all ${
              l.id === selectedId ? 'border-lime bg-lime/5' : 'border-line bg-card hover:border-zinc-600'
            }`}
          >
            <span className="w-8 h-8 rounded-lg bg-card2 flex items-center justify-center overflow-hidden shrink-0">
              {l.kind === 'text' ? (
                <IconType size={14} className="text-violetSoft" />
              ) : (
                <img src={l.src} alt="" className="w-7 h-7 object-contain" />
              )}
            </span>
            <span className="flex-1 text-[12px] font-medium truncate">
              {l.kind === 'text' ? l.text : l.kind === 'sticker' ? 'Sticker' : 'Artwork'}
            </span>
            <button
              onClick={(e) => { e.stopPropagation(); duplicate(l.id) }}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <IconCopy size={14} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); remove(l.id) }}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-[#FF4D6D] hover:bg-white/10 transition-colors"
            >
              <IconTrash size={14} />
            </button>
          </div>
        ))}
      </div>
    </Panel>
  )
}


