import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store'
import { TRENDING } from '../data/templates'
import { stickerSVG } from '../utils/stickers'
import DesignThumb from '../components/DesignThumb'
import GarmentVisual from '../components/GarmentVisual'
import {
  IconSpark, IconUpload, IconShirt, IconTrend, IconEdit, IconCopy, IconExport, IconTrash, IconArrowRight,
} from '../components/icons'

const HERO_DESIGN = {
  garment: 'tshirt',
  color: 'white',
  side: 'front',
  background: 'studio',
  bgColor: '#141416',
  brand: { show: true, text: 'THREADLAB' },
  layers: {
    front: [
      { id: 'h1', kind: 'sticker', src: stickerSVG('sunburst', '#D4FF3F'), x: 50, y: 42, rot: 0, w: 34, opacity: 0.95, effect: 'none' },
      { id: 'h2', kind: 'text', text: 'SELL OUT', font: 'Anton', size: 7.5, color: '#0A0A0A', x: 50, y: 58, rot: 0, opacity: 0.95, effect: 'none' },
      { id: 'h3', kind: 'text', text: 'WORLD TOUR 2026', font: 'Bebas Neue', size: 3.2, color: '#0A0A0A', x: 50, y: 65, rot: 0, opacity: 0.95, effect: 'none' },
    ],
    back: [],
  },
}

function timeAgo(ts) {
  const s = Math.floor((Date.now() - ts) / 1000)
  if (s < 60) return 'just now'
  if (s < 3600) return `${Math.floor(s / 60)}m ago`
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`
  return `${Math.floor(s / 86400)}d ago`
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { type: 'spring', stiffness: 120, damping: 18 },
}

export default function Home() {
  const designs = useStore((s) => s.designs)
  const q = useStore((s) => s.searchQuery)
  const newDesign = useStore((s) => s.newDesign)
  const openDesign = useStore((s) => s.openDesign)
  const duplicateDesign = useStore((s) => s.duplicateDesign)
  const deleteDesign = useStore((s) => s.deleteDesign)
  const openExport = useStore((s) => s.openExport)
  const setActiveTool = useStore((s) => s.setActiveTool)
  const setScreen = useStore((s) => s.setScreen)
  const trendRef = useRef(null)

  const filtered = designs.filter((d) => d.name.toLowerCase().includes(q.toLowerCase()))

  function useTemplate(t) {
    newDesign(t.build(), t.name)
  }

  const quick = [
    {
      icon: IconSpark, title: 'AI Design', desc: 'Describe it, we draw it', accent: 'violet',
      action: () => { newDesign(); setActiveTool('ai') },
    },
    {
      icon: IconUpload, title: 'Upload Design', desc: 'Your PNG or JPG art', accent: 'lime',
      action: () => { newDesign(); setActiveTool('upload') },
    },
    {
      icon: IconShirt, title: 'Blank Tee', desc: 'Start from scratch', accent: 'lime',
      action: () => newDesign(),
    },
    {
      icon: IconTrend, title: 'Trending', desc: '6 hot styles this week', accent: 'violet',
      action: () => trendRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    },
  ]

  return (
    <div className="pb-28">
      {/* HERO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-14 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 mb-5">
            <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
            <span className="text-[11.5px] font-semibold text-zinc-300">Print-on-demand design studio</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.55 }}
            className="font-display font-700 text-[42px] leading-[1.02] sm:text-6xl tracking-tight">
            What will you <span className="text-gradient">sell today?</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16, duration: 0.55 }}
            className="mt-4 text-zinc-400 text-[15px] leading-relaxed max-w-md">
            Design a sellable t-shirt in 30 seconds. Realistic mockups, print-ready files and a product pack that is ready for your store.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24, duration: 0.55 }}
            className="mt-7 flex flex-wrap gap-3">
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => newDesign()}
              className="px-6 py-3.5 rounded-full bg-lime text-ink font-display font-700 text-sm shadow-lime hover:brightness-110 transition-all flex items-center gap-2">
              Start designing <IconArrowRight size={16} strokeWidth={2.4} />
            </motion.button>
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => setScreen('templates')}
              className="px-6 py-3.5 rounded-full glass font-display font-600 text-sm hover:border-violet transition-all">
              Browse templates
            </motion.button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="mt-9 flex gap-8">
            {[['30s', 'avg. design time'], ['7', 'garments & colors'], ['300', 'DPI print files']].map(([n, l]) => (
              <div key={l}>
                <div className="font-display font-700 text-2xl text-lime">{n}</div>
                <div className="text-[11px] text-zinc-500">{l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* hero mockup */}
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.7 }}
          className="relative mx-auto w-full max-w-[420px]">
          <div className="absolute inset-0 -z-10 blur-3xl opacity-60"
            style={{ background: 'radial-gradient(45% 45% at 50% 45%, rgba(139,92,246,0.5), transparent 70%)' }} />
          <div className="absolute inset-x-8 bottom-2 h-10 rounded-full blur-2xl" style={{ background: 'radial-gradient(50% 50% at 50% 50%, rgba(0,0,0,0.7), transparent 75%)' }} />
          <div className="animate-floaty">
            <GarmentVisual design={HERO_DESIGN} side="front" />
          </div>
          <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }}
            className="absolute -right-2 top-8 glass rounded-2xl px-3.5 py-2.5 shadow-card rotate-3">
            <div className="text-[10px] text-zinc-500">Suggested price</div>
            <div className="font-display font-700 text-lime">$22.99</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 }}
            className="absolute -left-2 bottom-16 glass rounded-2xl px-3.5 py-2.5 shadow-card -rotate-2">
            <div className="text-[10px] text-zinc-500">Print cost</div>
            <div className="font-display font-700 text-white">$6.74</div>
          </motion.div>
        </motion.div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {quick.map((a, i) => (
            <motion.button
              key={a.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
              whileTap={{ scale: 0.96 }}
              onClick={a.action}
              className="glass rounded-[20px] p-4 text-left hover:border-violet/60 transition-colors group"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110 ${a.accent === 'violet' ? 'bg-violet/20 text-violetSoft' : 'bg-lime/15 text-lime'}`}>
                <a.icon size={19} />
              </div>
              <div className="font-display font-600 text-[14px]">{a.title}</div>
              <div className="text-[11px] text-zinc-500 mt-0.5">{a.desc}</div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* TRENDING */}
      <section ref={trendRef} className="mt-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-end justify-between mb-4">
          <div>
            <h2 className="font-display font-700 text-2xl tracking-tight">Trending This Week</h2>
            <p className="text-[12px] text-zinc-500 mt-1">Styles selling across print-on-demand stores</p>
          </div>
          <button onClick={() => setScreen('templates')} className="text-[12px] font-semibold text-violetSoft hover:text-lime transition-colors flex items-center gap-1">
            All templates <IconArrowRight size={14} />
          </button>
        </div>
        <div className="flex gap-3.5 overflow-x-auto no-scrollbar px-4 sm:px-6 pb-2 snap-x" style={{ scrollPaddingLeft: '1.5rem' }}>
          {TRENDING.map((t, i) => (
            <motion.button
              key={t.id}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * i }}
              whileTap={{ scale: 0.97 }}
              onClick={() => useTemplate(t)}
              className="shrink-0 w-[188px] snap-start text-left group"
            >
              <div className="relative rounded-[20px] overflow-hidden border border-line group-hover:border-violet transition-colors duration-300">
                <DesignThumb design={t.build()} className="h-[210px]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute top-2.5 left-2.5 text-[9.5px] font-bold uppercase tracking-wider bg-black/60 backdrop-blur px-2 py-1 rounded-full text-lime border border-white/10">
                  {t.tag}
                </span>
                <div className="absolute bottom-2.5 inset-x-3">
                  <div className="font-display font-600 text-[13.5px] leading-tight">{t.name}</div>
                  <div className="text-[10.5px] text-lime font-semibold mt-1 opacity-0 group-hover:opacity-100 transition-opacity">Use template →</div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* MY DESIGNS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-14">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="font-display font-700 text-2xl tracking-tight">My Designs</h2>
            <p className="text-[12px] text-zinc-500 mt-1">{designs.length} saved locally · free to edit anytime</p>
          </div>
          {designs.length > 0 && (
            <button onClick={() => newDesign()} className="text-[12px] font-semibold text-lime hover:text-white transition-colors">
              + New design
            </button>
          )}
        </div>

        {designs.length === 0 ? (
          <div className="rounded-[24px] border-2 border-dashed border-line py-16 flex flex-col items-center text-center px-6">
            <div className="w-20 h-20 rounded-[24px] bg-violet/15 flex items-center justify-center mb-5 animate-pulse-glow">
              <IconShirt size={34} className="text-violetSoft" />
            </div>
            <h3 className="font-display font-700 text-xl">No designs yet</h3>
            <p className="text-zinc-500 text-[13px] mt-2 max-w-xs">Your saved designs will live here. Start with a blank tee or let AI sketch something.</p>
            <button onClick={() => newDesign()} className="mt-6 px-6 py-3 rounded-full bg-lime text-ink font-display font-700 text-sm shadow-lime hover:brightness-110 transition-all">
              Create your first design
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-[24px] border border-line bg-card py-14 text-center">
            <p className="text-zinc-400 font-medium">No designs match “{q}”</p>
            <p className="text-zinc-600 text-[12px] mt-1">Try a different search</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * i }}
                className="rounded-[20px] bg-card border border-line overflow-hidden group hover:border-zinc-600 transition-colors"
              >
                <button onClick={() => openDesign(d.id)} className="block w-full">
                  <DesignThumb design={d} className="h-44" />
                </button>
                <div className="p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-display font-600 text-[13.5px] truncate">{d.name}</div>
                      <div className="text-[10.5px] text-zinc-500 mt-0.5">{timeAgo(d.createdAt)}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mt-2.5">
                    <button
                      onClick={() => openDesign(d.id)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-lime/10 text-lime text-[11.5px] font-bold hover:bg-lime hover:text-ink transition-all active:scale-95"
                    >
                      <IconEdit size={13} /> Edit
                    </button>
                    <button onClick={() => duplicateDesign(d.id)} className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors" aria-label="Duplicate">
                      <IconCopy size={14} />
                    </button>
                    <button onClick={() => openExport(d)} className="p-2 rounded-xl text-zinc-400 hover:text-violetSoft hover:bg-white/10 transition-colors" aria-label="Download">
                      <IconExport size={14} />
                    </button>
                    <button onClick={() => deleteDesign(d.id)} className="p-2 rounded-xl text-zinc-400 hover:text-[#FF4D6D] hover:bg-white/10 transition-colors" aria-label="Delete">
                      <IconTrash size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
