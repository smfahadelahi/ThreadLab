import React from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store'
import { GARMENTS } from '../data/garments'
import DesignThumb from '../components/DesignThumb'
import { IconBag, IconTrend, IconEye, IconSpark } from '../components/icons'

export default function Shop() {
  const designs = useStore((s) => s.designs)
  const newDesign = useStore((s) => s.newDesign)
  const openExport = useStore((s) => s.openExport)
  const toast = useStore((s) => s.toast)

  const views = designs.length * 340 + 128
  const revenue = designs.reduce((sum, d) => sum + (GARMENTS[d.garment]?.price || 15) * 3, 0)
  const conversion = designs.length ? (2.4 + designs.length * 0.2).toFixed(1) : '0.0'

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-28">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-lime/15 text-lime flex items-center justify-center">
          <IconBag size={21} />
        </div>
        <div>
          <h1 className="font-display font-700 text-3xl tracking-tight">My Shop</h1>
          <p className="text-zinc-500 text-[13px]">Your designs listed as sellable products</p>
        </div>
      </motion.div>

      {/* stats */}
      <div className="grid grid-cols-3 gap-3 mt-6">
        {[
          { icon: IconEye, label: 'Store views', value: views.toLocaleString(), accent: 'text-violetSoft' },
          { icon: IconTrend, label: 'Conversion', value: `${conversion}%`, accent: 'text-lime' },
          { icon: IconBag, label: 'Est. revenue', value: `$${revenue.toFixed(0)}`, accent: 'text-violetSoft' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 * i }}
            className="glass rounded-[20px] p-4"
          >
            <s.icon size={17} className={s.accent} />
            <div className="font-display font-700 text-xl sm:text-2xl mt-2">{s.value}</div>
            <div className="text-[10.5px] text-zinc-500">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* listings */}
      <h2 className="font-display font-700 text-xl mt-9 mb-4">Live listings</h2>
      {designs.length === 0 ? (
        <div className="rounded-[24px] border-2 border-dashed border-line py-14 flex flex-col items-center text-center px-6">
          <div className="w-16 h-16 rounded-[20px] bg-lime/15 flex items-center justify-center mb-4">
            <IconBag size={26} className="text-lime" />
          </div>
          <h3 className="font-display font-700 text-lg">Your shop is empty</h3>
          <p className="text-zinc-500 text-[13px] mt-1.5 max-w-xs">Design something first — every saved design becomes a sellable listing here.</p>
          <button onClick={() => newDesign()} className="mt-5 px-6 py-3 rounded-full bg-lime text-ink font-display font-700 text-sm shadow-lime hover:brightness-110 transition-all">
            Design a product
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {designs.map((d, i) => {
            const price = (GARMENTS[d.garment]?.price || 15 + 4).toFixed(2)
            return (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
                className="glass rounded-[20px] p-3 flex items-center gap-3.5"
              >
                <DesignThumb design={d} className="w-20 h-20 shrink-0 rounded-2xl" />
                <div className="flex-1 min-w-0">
                  <div className="font-display font-600 text-[14.5px] truncate">{d.name}</div>
                  <div className="text-[11px] text-zinc-500 mt-0.5">{GARMENTS[d.garment]?.name} · ${price}</div>
                  <div className="text-[10.5px] text-lime font-semibold mt-1">Live · 3 sales</div>
                </div>
                <div className="flex flex-col gap-1.5 shrink-0">
                  <button
                    onClick={() => toast('Boost started — your listing is trending', 'ok')}
                    className="px-3.5 py-2 rounded-xl bg-violet/15 text-violetSoft text-[11px] font-bold hover:bg-violet hover:text-white transition-all active:scale-95 flex items-center gap-1"
                  >
                    <IconSpark size={12} /> Boost
                  </button>
                  <button
                    onClick={() => openExport(d)}
                    className="px-3.5 py-2 rounded-xl bg-lime/10 text-lime text-[11px] font-bold hover:bg-lime hover:text-ink transition-all active:scale-95"
                  >
                    Pack
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
