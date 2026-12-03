"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Clock, Sparkles, X } from "lucide-react"

export function useKitchenStatus() {
  const [status, setStatus] = React.useState({
    isOpen: true,
    timeLeft: ""
  })

  React.useEffect(() => {
    const checkTime = () => {
      const now = new Date()
      const istString = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
      const istNow = new Date(istString)

      const hours = istNow.getHours()
      // Open from 4:00 PM (16:00) to 11:59 PM (23:59)
      if (hours >= 16) {
        setStatus({ isOpen: true, timeLeft: "" })
      } else {
        const target = new Date(istNow)
        target.setHours(16, 0, 0, 0)
        const diff = target.getTime() - istNow.getTime()

        const h = Math.floor(diff / (1000 * 60 * 60))
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
        const s = Math.floor((diff % (1000 * 60)) / 1000)

        const formatted = `${String(h).padStart(2, "0")}h : ${String(m).padStart(2, "0")}m : ${String(s).padStart(2, "0")}s`
        setStatus({ isOpen: false, timeLeft: formatted })
      }
    }

    checkTime()
    const interval = setInterval(checkTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return status
}

function AnimatedClockMascot() {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      className="relative w-36 h-40 mx-auto select-none drop-shadow-[0_12px_25px_rgba(255,140,0,0.45)]"
    >
      <svg viewBox="0 0 220 250" className="w-full h-full overflow-visible">
        {/* Left Leg & Orange Shoe */}
        <g>
          <line x1="92" y1="175" x2="92" y2="215" stroke="#111111" strokeWidth="6" strokeLinecap="round" />
          <path
            d="M68 228 C68 214, 96 212, 98 224 L98 232 L66 232 Z"
            fill="#FF8C00"
            stroke="#111111"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M76 221 L82 221 M75 225 L81 225" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Right Leg & Tapping Orange Shoe */}
        <motion.g
          animate={{ rotate: [0, -8, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "128px 215px" }}
        >
          <line x1="128" y1="175" x2="128" y2="215" stroke="#111111" strokeWidth="6" strokeLinecap="round" />
          <path
            d="M122 224 C124 212, 152 214, 152 228 L154 232 L122 232 Z"
            fill="#FF8C00"
            stroke="#111111"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M138 221 L144 221 M139 225 L145 225" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
        </motion.g>

        {/* Left Arm & Gloved Hand (Waving / Pointing at Watch) */}
        <motion.g
          animate={{ rotate: [0, -14, 6, -10, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "45px 115px" }}
        >
          <path
            d="M44 112 Q18 122 36 136"
            fill="none"
            stroke="#FF8C00"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <path
            d="M44 112 Q18 122 36 136"
            fill="none"
            stroke="#111111"
            strokeWidth="15"
            strokeLinecap="round"
            opacity="0.15"
          />
          {/* White Cartoon Glove */}
          <ellipse cx="44" cy="136" rx="13" ry="10" fill="#E6F2FF" stroke="#111111" strokeWidth="3" />
          <path d="M38 133 Q44 130 50 134 M39 138 Q45 136 49 139" stroke="#111111" strokeWidth="2" fill="none" />
        </motion.g>

        {/* Right Arm on Hip */}
        <g>
          <path
            d="M176 112 Q204 124 184 142"
            fill="none"
            stroke="#FF8C00"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <ellipse cx="179" cy="144" rx="12" ry="10" fill="#E6F2FF" stroke="#111111" strokeWidth="3" />
        </g>

        {/* Main Orange Clock Body */}
        <circle cx="110" cy="105" r="74" fill="#FF8C00" stroke="#111111" strokeWidth="5" />
        <circle cx="110" cy="105" r="67" fill="none" stroke="#FFA726" strokeWidth="3" />

        {/* Clock Hour Ticks */}
        <line x1="110" y1="38" x2="110" y2="50" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
        <line x1="110" y1="160" x2="110" y2="172" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
        <line x1="43" y1="105" x2="55" y2="105" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
        <line x1="165" y1="105" x2="177" y2="105" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
        <line x1="63" y1="58" x2="70" y2="65" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
        <line x1="157" y1="58" x2="150" y2="65" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
        <line x1="63" y1="152" x2="70" y2="145" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
        <line x1="157" y1="152" x2="150" y2="145" stroke="#111111" strokeWidth="3" strokeLinecap="round" />

        {/* Left Eye with Blink Animation */}
        <motion.g
          animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
          transition={{ duration: 3.5, times: [0, 0.46, 0.5, 0.54, 1], repeat: Infinity }}
          style={{ transformOrigin: "84px 96px" }}
        >
          {/* Eyelashes */}
          <path d="M72 74 L68 66 M80 71 L79 62 M89 72 L91 63 M96 75 L100 68" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="84" cy="96" rx="17" ry="23" fill="#E6F2FF" stroke="#111111" strokeWidth="3" />
          <ellipse cx="87" cy="97" rx="8" ry="13" fill="#111111" />
          <circle cx="84" cy="91" r="2.5" fill="#FFFFFF" />
        </motion.g>

        {/* Right Eye with Blink Animation */}
        <motion.g
          animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
          transition={{ duration: 3.5, times: [0, 0.46, 0.5, 0.54, 1], repeat: Infinity }}
          style={{ transformOrigin: "136px 96px" }}
        >
          {/* Eyelashes */}
          <path d="M124 75 L120 68 M131 72 L129 63 M140 71 L141 62 M148 74 L152 66" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="136" cy="96" rx="17" ry="23" fill="#E6F2FF" stroke="#111111" strokeWidth="3" />
          <ellipse cx="133" cy="97" rx="8" ry="13" fill="#111111" />
          <circle cx="130" cy="91" r="2.5" fill="#FFFFFF" />
        </motion.g>

        {/* Friendly Smile */}
        <path
          d="M95 132 Q110 142 125 132"
          fill="none"
          stroke="#111111"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Animated Clock Hands (Pointing toward 4 o'clock) */}
        <motion.line
          x1="110"
          y1="105"
          x2="110"
          y2="46"
          stroke="#111111"
          strokeWidth="4.5"
          strokeLinecap="round"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "110px 105px" }}
        />
        <line
          x1="110"
          y1="105"
          x2="132"
          y2="132"
          stroke="#111111"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <circle cx="110" cy="105" r="5" fill="#FF8C00" stroke="#111111" strokeWidth="3" />
      </svg>
    </motion.div>
  )
}

export function KitchenTimerBanner() {
  const { isOpen, timeLeft } = useKitchenStatus()
  const [isPopupOpen, setIsPopupOpen] = React.useState(true)

  if (isOpen) return null

  return (
    <>
      {/* 1. Top Slim Ticker Bar (Always visible before 4 PM) */}
      <div className="w-full bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/20 border-b border-orange-500/40 backdrop-blur-md px-4 py-2 text-center">
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-2 text-xs font-black uppercase tracking-wider">
          <span className="flex items-center gap-1.5 text-orange-500">
            <Clock className="w-3.5 h-3.5 animate-spin" />
            Orders Start at 4:00 PM
          </span>
          <span className="font-mono text-primary bg-background/80 dark:bg-black/60 px-2 py-0.5 rounded border border-primary/30">
            {timeLeft}
          </span>
          <button
            onClick={() => setIsPopupOpen(true)}
            className="underline text-amber-500 hover:text-amber-400 text-[11px] ml-1"
          >
            Show Timer
          </button>
        </div>
      </div>

      {/* 2. Homepage Animated Clock Mascot Modal */}
      <AnimatePresence>
        {isPopupOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.75, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="relative w-full max-w-sm rounded-3xl bg-card border-2 border-orange-500/50 p-6 text-center shadow-[0_0_50px_rgba(255,140,0,0.3)] overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsPopupOpen(false)}
                aria-label="Close"
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-muted/80 hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Speech Bubble */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="relative bg-orange-500/15 border border-orange-500/40 rounded-2xl px-4 py-3 mb-3"
              >
                <p className="text-sm sm:text-base font-black text-foreground leading-snug">
                  &ldquo;Wait karo <span className="text-orange-500">4:00 PM</span> tak! Tab tak menu explore karo!&rdquo; 🍔✨
                </p>
                <div className="w-3 h-3 bg-orange-500/15 border-r border-b border-orange-500/40 rotate-45 mx-auto -mb-4 mt-1.5" />
              </motion.div>

              {/* Animated Orange Clock Character */}
              <AnimatedClockMascot />

              {/* Live Countdown Box */}
              <div className="mt-3 p-3 rounded-2xl bg-background/90 dark:bg-black/60 border border-border">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">
                  Kitchen Opens Today At 4:00 PM
                </p>
                <p className="text-2xl font-black font-mono text-orange-500 tracking-wider">
                  {timeLeft}
                </p>
              </div>

              {/* Action Button to Dismiss & Browse Menu */}
              <button
                onClick={() => setIsPopupOpen(false)}
                className="mt-4 w-full h-12 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-black font-black uppercase tracking-wider text-sm hover:opacity-95 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,140,0,0.4)]"
              >
                <Sparkles className="w-4 h-4" /> Explore Menu Now
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}