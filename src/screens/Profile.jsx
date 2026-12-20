import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store'
import { IconCrown, IconShield, IconRefresh, IconCheck } from '../components/icons'

export default function Profile() {
  const plan = useStore((s) => s.plan)
  const setPlan = useStore((s) => s.setPlan)
  const setUpgradeOpen = useStore((s) => s.setUpgradeOpen)
  const designs = useStore((s) => s.designs)
  const resetAll = useStore((s) => s.resetAll)
  const [confirmReset, setConfirmReset] = useState(false)

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 pb-28">
      {/* user card */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-[24px] p-6 flex items-center gap-4">
        <div className="w-16 h-16 rounded-[20px] bg-violet flex items-center justify-center font-display font-700 text-2xl text-white shadow-glow">
          A
        </div>
        <div className="flex-1">
          <h1 className="font-display font-700 text-2xl tracking-tight">Arena Creator</h1>
          <p className="text-zinc-500 text-[12.5px] mt-0.5">{designs.length} designs · Local workspace · No account needed</p>
        </div>
        {plan === 'pro' && (
          <span className="px-3 py-1.5 rounded-full bg-lime text-ink text-[11px] font-800 font-bold flex items-center gap-1">
            <IconCrown size={12} /> PRO
          </span>
        )}
      </motion.div>

      {/* plan */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
        className="mt-5 rounded-[24px] border border-violet/40 bg-gradient-to-br from-violet/15 via-card to-card p-6 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-violet/25 blur-3xl" />
        <div className="flex items-center gap-2 text-violetSoft font-bold text-[12px] uppercase tracking-[0.14em]">
          <IconCrown size={15} /> ThreadLab Pro
        </div>
        <div className="mt-2 flex items-end gap-2">
          <span className="font-display font-700 text-4xl">$5</span>
          <span className="text-zinc-500 text-sm mb-1.5">/ month</span>
        </div>
        <ul className="mt-4 grid sm:grid-cols-2 gap-2">
          {['No watermark on exports', '300 DPI transparent print files', 'Unlimited AI designs', 'Priority render queue'].map((f) => (
            <li key={f} className="flex items-center gap-2 text-[13px] text-zinc-300">
                      <span className="w-4 h-4 rounded-full bg-lime/20 text-lime flex items-center justify-center shrink-0"><IconCheck size={10} strokeWidth={3} /></span>
              {f}
            </li>
          ))}
        </ul>
        {plan === 'pro' ? (
          <div className="mt-5 flex items-center gap-2 text-lime font-bold text-sm">
            <IconCheck size={16} /> You are on Pro — watermark removed everywhere
          </div>
        ) : (
          <button
            onClick={() => setUpgradeOpen(true)}
            className="mt-5 px-6 py-3.5 rounded-full bg-violet text-white font-display font-700 text-sm shadow-glow hover:bg-violetSoft transition-all active:scale-95"
          >
            Upgrade to Pro — $5/month
          </button>
        )}
      </motion.div>

      {/* settings */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}
        className="mt-5 rounded-[24px] bg-card border border-line p-2">
        <div className="flex items-center gap-3 px-4 py-3.5">
          <IconShield size={17} className="text-zinc-500" />
          <div className="flex-1">
            <div className="text-[13.5px] font-medium">Watermark</div>
            <div className="text-[11px] text-zinc-500">{plan === 'pro' ? 'Off — Pro removes all watermarks' : 'On free plan · upgrade to remove'}</div>
          </div>
          {plan !== 'pro' && (
            <button onClick={() => setUpgradeOpen(true)} className="text-[11.5px] font-bold text-violetSoft hover:text-lime transition-colors">
              Remove
            </button>
          )}
        </div>
        <div className="h-px bg-line mx-4" />
        <div className="flex items-center gap-3 px-4 py-3.5">
          <IconRefresh size={17} className="text-zinc-500" />
          <div className="flex-1">
            <div className="text-[13.5px] font-medium">Reset workspace</div>
            <div className="text-[11px] text-zinc-500">Clears saved designs and restores samples</div>
          </div>
          <button
            onClick={() => {
              if (confirmReset) {
                resetAll()
                setConfirmReset(false)
              } else {
                setConfirmReset(true)
                setTimeout(() => setConfirmReset(false), 3000)
              }
            }}
            className={`text-[11.5px] font-bold transition-colors ${confirmReset ? 'text-[#FF4D6D]' : 'text-zinc-400 hover:text-white'}`}
          >
            {confirmReset ? 'Tap again to confirm' : 'Reset'}
          </button>
        </div>
      </motion.div>

      <p className="text-center text-[11px] text-zinc-600 mt-8">ThreadLab v1.0 — designed for streetwear creators. Data stays in your browser.</p>
    </div>
  )
}
