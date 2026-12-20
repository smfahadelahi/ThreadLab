import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from './store'
import TopBar from './components/TopBar'
import BottomNav from './components/BottomNav'
import ExportModal from './components/ExportModal'
import UpgradeModal from './components/UpgradeModal'
import Home from './screens/Home'
import Templates from './screens/Templates'
import Shop from './screens/Shop'
import Profile from './screens/Profile'
import Editor from './editor/Editor'
import { IconCheck, IconSpark } from './components/icons'

function Toasts() {
  const toasts = useStore((s) => s.toasts)
  return (
    <div className="fixed bottom-24 lg:bottom-8 left-1/2 -translate-x-1/2 z-[100] flex flex-col items-center gap-2 pointer-events-none px-4 w-full max-w-sm">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            className="glass-strong rounded-full px-4 py-2.5 flex items-center gap-2 shadow-soft border-lime/20"
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${t.type === 'warn' ? 'bg-[#FF4D6D]/20 text-[#FF4D6D]' : 'bg-lime/20 text-lime'}`}>
              {t.type === 'warn' ? <IconSpark size={11} /> : <IconCheck size={11} strokeWidth={3} />}
            </span>
            <span className="text-[12.5px] font-medium truncate">{t.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default function App() {
  const screen = useStore((s) => s.screen)
  return (
    <div className="h-full min-h-full">
      {screen !== 'editor' && <TopBar />}
      {screen === 'home' && <Home />}
      {screen === 'templates' && <Templates />}
      {screen === 'shop' && <Shop />}
      {screen === 'profile' && <Profile />}
      {screen === 'editor' && <Editor />}
      {screen !== 'editor' && <BottomNav />}
      <ExportModal />
      <UpgradeModal />
      <Toasts />
    </div>
  )
}
