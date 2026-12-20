import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../store'
import GarmentVisual, { stageBgStyle } from './GarmentVisual'
import { COLORS } from '../data/garments'
import { renderMockup, renderPrintFile, downloadCanvas } from '../utils/exportImage'
import { generatePack } from '../utils/caption'
import { IconX, IconExport, IconSpark, IconCopy, IconCheck, IconCrown, IconImage } from './icons'

function DownloadButton({ label, sub, icon: Icon, onRun, busy }) {
  return (
    <button
      onClick={onRun}
      disabled={busy}
      className="rounded-2xl bg-card border border-line p-3.5 text-left hover:border-violet transition-all active:scale-[0.97] disabled:opacity-50 flex items-center gap-3"
    >
      <span className="w-9 h-9 rounded-xl bg-violet/15 text-violetSoft flex items-center justify-center shrink-0">
        {busy ? <span className="shimmer w-4 h-4 rounded-full" /> : <Icon size={16} />}
      </span>
      <span className="min-w-0">
        <span className="block text-[13px] font-semibold truncate">{label}</span>
        <span className="block text-[10.5px] text-zinc-500">{sub}</span>
      </span>
    </button>
  )
}

function Closeup({ design }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl" style={stageBgStyle(design)}>
      <div className="absolute inset-0 flex items-center justify-center">
        <div style={{ width: '210%', transform: 'scale(2.1)', transformOrigin: '50% 42%' }}>
          <GarmentVisual design={design} side="front" showBrand={false} />
        </div>
      </div>
    </div>
  )
}

export default function ExportModal() {
  const exportDesign = useStore((s) => s.exportDesign)
  const closeExport = useStore((s) => s.closeExport)
  const plan = useStore((s) => s.plan)
  const setUpgradeOpen = useStore((s) => s.setUpgradeOpen)
  const toast = useStore((s) => s.toast)
  const [busyKey, setBusyKey] = useState(null)
  const [pack, setPack] = useState(null)
  const [packBusy, setPackBusy] = useState(false)
  const [copied, setCopied] = useState('')

  if (!exportDesign) return null
  const design = exportDesign
  const wm = plan === 'free'

  async function run(key, fn, filename) {
    setBusyKey(key)
    try {
      const cv = await fn()
      downloadCanvas(cv, filename)
      toast('Download started — check your files', 'ok')
    } catch (e) {
      toast('Export failed — try again', 'warn')
    }
    setBusyKey(null)
  }

  const base = design.name.replace(/\s+/g, '-').toLowerCase()

  const downloads = [
    { key: 'mockup', label: 'PNG Mockup', sub: '1200 × 1500 · front view', icon: IconImage, fn: () => renderMockup({ design, side: 'front', width: 1200, height: 1500, watermark: wm }), file: `${base}-mockup.png` },
    { key: 'print', label: 'Transparent Print File', sub: '300 DPI · 3600 × 3600 · PNG', icon: IconExport, fn: () => renderPrintFile({ design, side: design.side || 'front' }), file: `${base}-printfile.png` },
    { key: 'insta', label: 'Instagram Post', sub: '1:1 · 1080 × 1080', icon: IconImage, fn: () => renderMockup({ design, side: 'front', width: 1080, height: 1080, watermark: wm }), file: `${base}-instagram.png` },
    { key: 'story', label: 'Story / Reel', sub: '9:16 · 1080 × 1920', icon: IconImage, fn: () => renderMockup({ design, side: 'front', width: 1080, height: 1920, watermark: wm }), file: `${base}-story.png` },
    { key: 'store', label: 'Daraz / Shopify', sub: 'White background · 1200 × 1200', icon: IconImage, fn: () => renderMockup({ design: { ...design, background: 'color', bgColor: '#ffffff' }, side: 'front', width: 1200, height: 1200, watermark: wm }), file: `${base}-store.png` },
  ]

  function genPack() {
    setPackBusy(true)
    setPack(null)
    setTimeout(() => {
      setPack(generatePack(design, design.aiPrompt?.match(/অ|আ/) ? 'Bangla' : 'Streetwear'))
      setPackBusy(false)
    }, 1100)
  }

  async function copy(text, key) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(''), 1600)
      toast('Copied to clipboard', 'ok')
    } catch {
      toast('Copy not available in this browser', 'warn')
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
        onClick={closeExport}
      >
        <motion.div
          initial={{ y: 60, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 26 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-4xl max-h-[94vh] sm:max-h-[88vh] overflow-y-auto no-scrollbar glass-strong rounded-t-[28px] sm:rounded-[28px] p-5 sm:p-7 shadow-soft"
        >
          {/* header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display font-700 text-2xl tracking-tight">Export & Product Pack</h2>
              <p className="text-zinc-500 text-[12.5px] mt-1">
                {design.name} · {wm ? 'Free plan — watermark included' : 'Pro — no watermark'}
              </p>
            </div>
            <button onClick={closeExport} className="p-2.5 rounded-xl hover:bg-white/10 text-zinc-400 transition-colors">
              <IconX size={18} />
            </button>
          </div>

          {/* preview grid */}
          <div className="grid grid-cols-3 gap-3 mt-6">
            <div>
              <div className="rounded-2xl overflow-hidden border border-line h-44 sm:h-56">
                <div className="h-full w-full p-2" style={stageBgStyle(design)}>
                  <GarmentVisual design={design} side="front" />
                </div>
              </div>
              <div className="text-center text-[11px] text-zinc-500 mt-2 font-medium">Front</div>
            </div>
            <div>
              <div className="rounded-2xl overflow-hidden border border-line h-44 sm:h-56">
                <div className="h-full w-full p-2" style={stageBgStyle(design)}>
                  <GarmentVisual design={design} side="back" />
                </div>
              </div>
              <div className="text-center text-[11px] text-zinc-500 mt-2 font-medium">Back</div>
            </div>
            <div>
              <div className="rounded-2xl overflow-hidden border border-line h-44 sm:h-56">
                <Closeup design={design} />
              </div>
              <div className="text-center text-[11px] text-zinc-500 mt-2 font-medium">Close-up</div>
            </div>
          </div>

          {/* colorways */}
          <div className="mt-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500 mb-2">5 color variations</div>
            <div className="grid grid-cols-5 gap-2">
              {COLORS.slice(0, 5).map((c) => (
                <div key={c.id} className="rounded-2xl overflow-hidden border border-line h-24 sm:h-28 relative">
                  <div className="h-full w-full p-1.5" style={stageBgStyle(design)}>
                    <GarmentVisual design={{ ...design, color: c.id }} side="front" showBrand={false} />
                  </div>
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[8.5px] font-bold px-1.5 py-0.5 rounded-full bg-black/60 text-white whitespace-nowrap">
                    {c.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* downloads */}
          <div className="mt-6">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500 mb-2">Download</div>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {downloads.map((d) => (
                <DownloadButton key={d.key} {...d} busy={busyKey === d.key} onRun={() => run(d.key, d.fn, d.file)} />
              ))}
            </div>
          </div>

          {/* AI caption */}
          <div className="mt-6 rounded-[20px] border border-violet/40 bg-violet/5 p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <IconSpark size={17} className="text-violetSoft" />
                <h3 className="font-display font-700 text-[16px]">AI Product Copy</h3>
              </div>
              <button
                onClick={genPack}
                disabled={packBusy}
                className="px-4 py-2 rounded-full bg-violet text-white text-[12px] font-bold shadow-glow hover:bg-violetSoft transition-all active:scale-95 disabled:opacity-50"
              >
                {packBusy ? 'Writing…' : pack ? 'Regenerate' : 'Generate'}
              </button>
            </div>
            {packBusy && (
              <div className="mt-4 flex flex-col gap-2">
                <div className="shimmer h-4 rounded-full w-1/3" />
                <div className="shimmer h-3 rounded-full w-full" />
                <div className="shimmer h-3 rounded-full w-2/3" />
              </div>
            )}
            {pack && !packBusy && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 flex flex-col gap-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider w-20">Name</span>
                  <span className="font-display font-700 text-[15px] text-lime">{pack.name}</span>
                  <span className="ml-auto px-3 py-1 rounded-full bg-lime/15 text-lime text-[12px] font-bold">{pack.price}</span>
                </div>
                <div>
                  <div className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1">English caption</div>
                  <p className="text-[13px] text-zinc-300 leading-relaxed">{pack.en}</p>
                </div>
                <div>
                  <div className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1">বাংলা ক্যাপশন</div>
                  <p className="text-[13px] text-zinc-300 leading-relaxed text-right" style={{ fontFamily: '"Hind Siliguri", sans-serif' }}>{pack.bn}</p>
                </div>
                <div>
                  <div className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1">Hashtags</div>
                  <p className="text-[12px] text-violetSoft leading-relaxed">{pack.hashtags}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => copy(`${pack.name}\n\n${pack.en}\n\n${pack.bn}\n\n${pack.hashtags}`, 'all')} className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-lime text-ink text-[12px] font-bold shadow-lime hover:brightness-110 transition-all active:scale-95">
                    {copied === 'all' ? <IconCheck size={13} /> : <IconCopy size={13} />} Copy full pack
                  </button>
                  <button onClick={() => copy(pack.hashtags, 'tags')} className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-card border border-line text-[12px] font-bold hover:border-violet transition-all active:scale-95">
                    {copied === 'tags' ? <IconCheck size={13} /> : <IconCopy size={13} />} Hashtags
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* upgrade */}
          {wm && (
            <div className="mt-6 rounded-[20px] border border-lime/30 bg-lime/5 p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-lime/15 text-lime flex items-center justify-center shrink-0">
                <IconCrown size={20} />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-700 text-[15px]">Remove the watermark with Pro</h3>
                <p className="text-zinc-500 text-[12px] mt-0.5">$5/month · no watermark, 300 DPI print files, unlimited AI designs</p>
              </div>
              <button
                onClick={() => { closeExport(); setUpgradeOpen(true) }}
                className="px-5 py-3 rounded-full bg-lime text-ink font-display font-700 text-[13px] shadow-lime hover:brightness-110 transition-all active:scale-95"
              >
                Upgrade
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
