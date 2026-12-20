import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../store'
import { IconHome, IconGrid, IconPlus, IconBag, IconUser } from './icons'

export default function BottomNav() {
  const screen = useStore((s) => s.screen)
  const setScreen = useStore((s) => s.setScreen)
  const newDesign = useStore((s) => s.newDesign)

  const item = (id, Icon, label) => {
    const active = screen === id
    return (
      <button
        onClick={() => setScreen(id)}
        className={`flex flex-col items-center gap-1 flex-1 py-2 transition-colors ${active ? 'text-lime' : 'text-zinc-500'}`}
      >
        <Icon size={21} />
        <span className="text-[9.5px] font-semibold">{label}</span>
      </button>
    )
  }

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 lg:hidden">
      <div className="glass-strong border-t border-line mx-3 mb-3 rounded-[22px] px-2 py-1.5 flex items-end shadow-soft safe-bottom">
        {item('home', IconHome, 'Home')}
        {item('templates', IconGrid, 'Templates')}
        <div className="flex-1 flex justify-center">
          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={() => newDesign()}
            className="w-14 h-14 -mt-7 rounded-[18px] bg-lime text-ink flex items-center justify-center shadow-lime border-4 border-ink"
            aria-label="Create"
          >
            <IconPlus size={26} strokeWidth={2.4} />
          </motion.button>
        </div>
        {item('shop', IconBag, 'My Shop')}
        {item('profile', IconUser, 'Profile')}
      </div>
    </nav>
  )
}
