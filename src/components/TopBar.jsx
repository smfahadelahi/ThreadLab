import React from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store'
import { IconSearch, IconCrown } from './icons'

export function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-9 h-9 rounded-[12px] bg-violet flex items-center justify-center shadow-glow">
        <span className="font-display font-700 text-white text-lg leading-none">T</span>
      </div>
      <span className="font-display font-700 text-[19px] tracking-tight">
        ThreadLab<span className="text-lime">.</span>
      </span>
    </div>
  )
}

export default function TopBar() {
  const plan = useStore((s) => s.plan)
  const setUpgradeOpen = useStore((s) => s.setUpgradeOpen)
  const setScreen = useStore((s) => s.setScreen)
  const q = useStore((s) => s.searchQuery)
  const setQ = useStore((s) => s.setSearchQuery)

  return (
    <header className="sticky top-0 z-50 glass-strong border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-3">
        <button onClick={() => setScreen('home')} className="shrink-0 active:scale-95 transition-transform">
          <Logo />
        </button>
        <div className="flex-1 max-w-md mx-auto hidden sm:block">
          <div className="relative">
            <IconSearch size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value)
                setScreen('home')
              }}
              placeholder="Search your designs..."
              className="w-full bg-card border border-line rounded-full pl-10 pr-4 py-2.5 text-sm placeholder:text-zinc-600 outline-none focus:border-violet transition-colors"
            />
          </div>
        </div>
        <div className="flex-1 sm:hidden" />
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={() => setUpgradeOpen(true)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wide transition-all ${
            plan === 'pro' ? 'bg-lime text-ink shadow-lime' : 'bg-gradient-to-r from-violet to-violetSoft text-white shadow-glow'
          }`}
        >
          <IconCrown size={13} /> {plan === 'pro' ? 'PRO' : 'GO PRO'}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setScreen('profile')}
          className="w-9 h-9 rounded-full bg-card border border-line flex items-center justify-center text-sm font-bold text-violetSoft overflow-hidden"
        >
          <span className="bg-violet/20 w-full h-full flex items-center justify-center">A</span>
        </motion.button>
      </div>
    </header>
  )
}
