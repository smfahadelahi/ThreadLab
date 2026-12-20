import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../store'
import { IconX, IconCheck, IconCrown } from './icons'

const PERKS = [
  'No watermark on any export',
  '300 DPI transparent print files',
  'Unlimited AI designs',
  'All 7 garment colors & 5 garments',
  'Priority mockup rendering',
]

export default function UpgradeModal() {
  const open = useStore((s) => s.upgradeOpen)
  const setOpen = useStore((s) => s.setUpgradeOpen)
  const plan = useStore((s) => s.plan)
  const setPlan = useStore((s) => s.setPlan)
  const toast = useStore((s) => s.toast)

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl glass-strong rounded-t-[28px] sm:rounded-[28px] p-6 sm:p-8 shadow-soft max-h-[92vh] overflow-y-auto no-scrollbar"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-violet flex items-center justify-center shadow-glow">
                  <IconCrown size={19} className="text-white" />
                </div>
                <div>
                  <h2 className="font-display font-700 text-2xl tracking-tight">Go Pro</h2>
                  <p className="text-zinc-500 text-[12px]">One tap. No account. Cancel anytime.</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="p-2.5 rounded-xl hover:bg-white/10 text-zinc-400">
                <IconX size={17} />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              {/* free */}
              <div className={`rounded-[20px] border p-5 ${plan === 'free' ? 'border-line bg-card' : 'border-line/50 bg-card/40'}`}>
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500">Free</div>
                <div className="mt-2 font-display font-700 text-3xl">$0</div>
                <ul className="mt-4 flex flex-col gap-2 text-[12.5px] text-zinc-400">
                  <li className="flex gap-2"><span className="text-zinc-600">•</span> Watermarked mockups</li>
                  <li className="flex gap-2"><span className="text-zinc-600">•</span> 720p social exports</li>
                  <li className="flex gap-2"><span className="text-zinc-600">•</span> 3 AI designs / day</li>
                  <li className="flex gap-2"><span className="text-zinc-600">•</span> Local saves only</li>
                </ul>
                {plan === 'free' && <div className="mt-4 text-[11px] font-bold text-zinc-500 uppercase tracking-wider">Current plan</div>}
              </div>
              {/* pro */}
              <div className="relative rounded-[20px] border border-violet bg-gradient-to-b from-violet/20 to-card p-5 overflow-hidden">
                <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-violet/30 blur-2xl" />
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-violetSoft">Pro</div>
                <div className="mt-2 font-display font-700 text-3xl">
                  $5<span className="text-base text-zinc-500 font-500">/mo</span>
                </div>
                <ul className="mt-4 flex flex-col gap-2 text-[12.5px] text-zinc-200">
                  {PERKS.map((p) => (
                    <li key={p} className="flex gap-2 items-center">
                      <span className="w-4 h-4 rounded-full bg-lime/20 text-lime flex items-center justify-center shrink-0"><IconCheck size={9} strokeWidth={3.2} /></span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {plan === 'pro' ? (
              <div className="mt-5 rounded-2xl bg-lime/10 border border-lime/30 p-4 text-center text-lime font-bold text-sm">
                You are on Pro — everything is unlocked
              </div>
            ) : (
              <button
                onClick={() => {
                  setPlan('pro')
                  setOpen(false)
                  toast('Welcome to ThreadLab Pro — watermark removed', 'ok')
                }}
                className="mt-5 w-full py-4 rounded-full bg-lime text-ink font-display font-700 text-[15px] shadow-lime hover:brightness-110 transition-all active:scale-[0.98]"
              >
                Upgrade now — $5/month
              </button>
            )}
            <p className="text-center text-[10.5px] text-zinc-600 mt-3">Demo checkout — no payment is processed in this build.</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
