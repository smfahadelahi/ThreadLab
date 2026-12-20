import React from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store'
import { TRENDING } from '../data/templates'
import DesignThumb from '../components/DesignThumb'

export default function Templates() {
  const newDesign = useStore((s) => s.newDesign)
  const designs = useStore((s) => s.designs)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-28">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-700 text-3xl tracking-tight">Templates</h1>
        <p className="text-zinc-500 text-[13px] mt-1.5">Six styles trending on print-on-demand this week. One tap, fully editable.</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mt-7">
        {TRENDING.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i }}
            className="rounded-[20px] bg-card border border-line overflow-hidden hover:border-violet/70 transition-colors group"
          >
            <DesignThumb design={t.build()} className="h-56" />
            <div className="p-4 flex items-center justify-between gap-3">
              <div>
                <div className="font-display font-600 text-[15px]">{t.name}</div>
                <div className="text-[11px] text-zinc-500 mt-0.5">{t.tag} · {t.garment}</div>
              </div>
              <button
                onClick={() => newDesign(t.build(), t.name)}
                className="shrink-0 px-4 py-2.5 rounded-xl bg-violet text-white text-[12px] font-bold font-display shadow-glow hover:bg-violetSoft transition-all active:scale-95"
              >
                Use
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        className="mt-10 rounded-[24px] glass p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className="flex-1">
          <h3 className="font-display font-700 text-xl">Start from a blank garment</h3>
          <p className="text-zinc-500 text-[13px] mt-1.5">Full control — you bring the idea, the studio handles the mockup, print file and product pack.</p>
        </div>
        <button
          onClick={() => newDesign()}
          className="px-6 py-3.5 rounded-full bg-lime text-ink font-display font-700 text-sm shadow-lime hover:brightness-110 transition-all active:scale-95"
        >
          Open blank editor
        </button>
      </motion.div>

      {designs.length > 0 && (
        <p className="text-center text-[11px] text-zinc-600 mt-8">You have {designs.length} saved design{designs.length > 1 ? 's' : ''} in My Designs on the home screen.</p>
      )}
    </div>
  )
}
