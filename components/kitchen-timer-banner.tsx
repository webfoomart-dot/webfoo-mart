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

const EMOTES = [
  {
    id: "watch",
    badge: "⏰ Checking Time...",
    line: '"Abhi 4 nahi baje! Thoda wait karo, tab tak menu explore karo!"'
  },
  {
    id: "wave",
    badge: "👋 Hey Foodie!",
    line: '"Welcome to WebFoo Mart! 4:00 PM se orders start honge!"'
  },
  {
    id: "tap",
    badge: "🦶 Waiting Mode...",
    line: '"Kitchen ready ho raha hai! Apni favourite items cart mein add kar lo!"'
  },
  {
    id: "jump",
    badge: "✨ Excited!",
    line: '"Bas 4:00 PM bajte hi order confirm kar dena — superfast delivery!"'
  }
]

function AnimatedClockMascot({ emoteIndex }: { emoteIndex: number }) {
  const currentEmote = EMOTES[emoteIndex].id

  return (
    <motion.div
      animate={
        currentEmote === "jump"
          ? { y: [0, -18, 0, -12, 0], scale: [1, 1.05, 0.97, 1.03, 1] }
          : currentEmote === "tap"
          ? { rotate: [-3, 3, -3, 3, 0], y: [0, -3, 0] }
          : { y: [0, -6, 0] }
      }
      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      className="relative w-40 h-44 mx-auto select-none drop-shadow-[0_14px_28px_rgba(255,140,0,0.55)]"
    >
      {/* Floating Sparkle Particles around Mascot */}
      <motion.div
        animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8], y: [0, -6, 0] }}
        transition={{ duration: 1.6, repeat: Infinity }}
        className="absolute -top-1 left-2 text-amber-300 text-sm font-black pointer-events-none"
      >
        ✦
      </motion.div>
      <motion.div
        animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.25, 0.8], y: [0, -8, 0] }}
        transition={{ duration: 2.1, repeat: Infinity, delay: 0.5 }}
        className="absolute top-3 right-1 text-orange-300 text-base font-black pointer-events-none"
      >
        ✦
      </motion.div>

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

        {/* Right Leg & Fast Impatient Tapping Shoe */}
        <motion.g
          animate={
            currentEmote === "tap"
              ? { rotate: [0, -18, 0, -18, 0] }
              : { rotate: [0, -8, 0] }
          }
          transition={{
            duration: currentEmote === "tap" ? 0.55 : 1.1,
            repeat: Infinity,
            ease: "easeInOut"
          }}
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

        {/* Left Arm & Gloved Hand — Emote Reactive (Wave / Watch Check / Cheer) */}
        <motion.g
          animate={
            currentEmote === "wave"
              ? { rotate: [25, 65, 25, 65, 25] }
              : currentEmote === "jump"
              ? { rotate: [45, 70, 45] }
              : currentEmote === "watch"
              ? { rotate: [-12, 4, -12] }
              : { rotate: [0, -8, 0] }
          }
          transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "45px 112px" }}
        >
          <path
            d="M44 112 Q16 120 35 135"
            fill="none"
            stroke="#FF8C00"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <ellipse cx="43" cy="135" rx="13" ry="10" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
          <path d="M37 132 Q43 129 49 133 M38 137 Q44 135 48 138" stroke="#111111" strokeWidth="2" fill="none" />
        </motion.g>

        {/* Right Arm — Hip Pose or Cheering Up */}
        <motion.g
          animate={
            currentEmote === "jump"
              ? { rotate: [-45, -70, -45] }
              : currentEmote === "tap"
              ? { rotate: [0, 6, 0] }
              : { rotate: [0, 0, 0] }
          }
          transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "175px 112px" }}
        >
          <path
            d="M176 112 Q204 124 184 142"
            fill="none"
            stroke="#FF8C00"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <ellipse cx="179" cy="144" rx="12" ry="10" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
        </motion.g>

        {/* Main Orange Clock Body */}
        <circle cx="110" cy="105" r="74" fill="#FF8C00" stroke="#111111" strokeWidth="5" />
        <circle cx="110" cy="105" r="67" fill="none" stroke="#FFB74D" strokeWidth="3" />

        {/* Clock Hour Ticks */}
        <line x1="110" y1="38" x2="110" y2="50" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
        <line x1="110" y1="160" x2="110" y2="172" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
        <line x1="43" y1="105" x2="55" y2="105" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
        <line x1="165" y1="105" x2="177" y2="105" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
        <line x1="63" y1="58" x2="70" y2="65" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
        <line x1="157" y1="58" x2="150" y2="65" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
        <line x1="63" y1="152" x2="70" y2="145" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
        <line x1="157" y1="152" x2="150" y2="145" stroke="#111111" strokeWidth="3" strokeLinecap="round" />

        {/* Left Eye with Blink + Pupil Look-Around */}
        <motion.g
          animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
          transition={{ duration: 3.2, times: [0, 0.46, 0.5, 0.54, 1], repeat: Infinity }}
          style={{ transformOrigin: "84px 96px" }}
        >
          <path d="M72 74 L68 66 M80 71 L79 62 M89 72 L91 63 M96 75 L100 68" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="84" cy="96" rx="17" ry="23" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
          <motion.g
            animate={
              currentEmote === "watch"
                ? { x: [-4, -4, 0] }
                : currentEmote === "tap"
                ? { y: [-3, 0, -3] }
                : { x: [0, 3, -2, 0] }
            }
            transition={{ duration: 1.8, repeat: Infinity }}
          >
            <ellipse cx="87" cy="97" rx="8" ry="13" fill="#111111" />
            <circle cx="84" cy="91" r="2.8" fill="#FFFFFF" />
          </motion.g>
        </motion.g>

        {/* Right Eye with Blink + Pupil Look-Around */}
        <motion.g
          animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
          transition={{ duration: 3.2, times: [0, 0.46, 0.5, 0.54, 1], repeat: Infinity }}
          style={{ transformOrigin: "136px 96px" }}
        >
          <path d="M124 75 L120 68 M131 72 L129 63 M140 71 L141 62 M148 74 L152 66" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="136" cy="96" rx="17" ry="23" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
          <motion.g
            animate={
              currentEmote === "watch"
                ? { x: [-4, -4, 0] }
                : currentEmote === "tap"
                ? { y: [-3, 0, -3] }
                : { x: [0, 3, -2, 0] }
            }
            transition={{ duration: 1.8, repeat: Infinity }}
          >
            <ellipse cx="133" cy="97" rx="8" ry="13" fill="#111111" />
            <circle cx="130" cy="91" r="2.8" fill="#FFFFFF" />
          </motion.g>
        </motion.g>

        {/* Expressive Mouth (Talks / Smiles / Open Happy) */}
        {currentEmote === "jump" || currentEmote === "wave" ? (
          <motion.path
            d="M94 131 Q110 148 126 131 Z"
            fill="#7F1D1D"
            stroke="#111111"
            strokeWidth="3"
            animate={{ scaleY: [0.85, 1.15, 0.85] }}
            transition={{ duration: 0.45, repeat: Infinity }}
            style={{ transformOrigin: "110px 135px" }}
          />
        ) : (
          <path
            d="M95 132 Q110 143 125 132"
            fill="none"
            stroke="#111111"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        )}

        {/* Animated Clock Hands */}
        <motion.line
          x1="110"
          y1="105"
          x2="110"
          y2="46"
          stroke="#111111"
          strokeWidth="4.5"
          strokeLinecap="round"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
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
  const [emoteIndex, setEmoteIndex] = React.useState(0)

  // Cycle Miss Minutes emotes every 2.8 seconds
  React.useEffect(() => {
    if (isOpen || !isPopupOpen) return
    const emoteTimer = setInterval(() => {
      setEmoteIndex((prev) => (prev + 1) % EMOTES.length)
    }, 2800)
    return () => clearInterval(emoteTimer)
  }, [isOpen, isPopupOpen])

  if (isOpen) return null

  return (
    <>
      {/* 1. Top Slim Ticker Bar — High Contrast Pure White Text */}
      <div className="w-full bg-zinc-950/95 border-b border-orange-500/50 backdrop-blur-md px-4 py-2.5 text-center shadow-md">
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white">
          <span className="flex items-center gap-1.5 text-white">
            <Clock className="w-3.5 h-3.5 text-orange-400 animate-spin" />
            Orders Start at 4:00 PM
          </span>
          <span className="font-mono text-white bg-orange-500/25 px-2.5 py-0.5 rounded border border-orange-400/50">
            {timeLeft}
          </span>
          <button
            onClick={() => setIsPopupOpen(true)}
            className="underline text-orange-300 hover:text-white text-[11px] ml-1 font-extrabold"
          >
            Show Timer
          </button>
        </div>
      </div>

      {/* 2. Homepage Animated Miss Minutes Modal — Crisp White Text on Dark Card */}
      <AnimatePresence>
        {isPopupOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.75, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="relative w-full max-w-sm rounded-3xl bg-zinc-950 border-2 border-orange-500/60 p-6 text-center text-white shadow-[0_0_60px_rgba(255,140,0,0.35)] overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsPopupOpen(false)}
                aria-label="Close"
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Live Emote Status Pill */}
              <div className="mb-2">
                <span className="inline-block px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/40 text-white text-[11px] font-black uppercase tracking-widest">
                  {EMOTES[emoteIndex].badge}
                </span>
              </div>

              {/* Dynamic Speech Bubble — Pure White Text */}
              <div className="relative bg-white/10 border border-orange-400/50 rounded-2xl px-4 py-3 mb-3 min-h-[68px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={emoteIndex}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="text-sm sm:text-base font-black text-white leading-snug drop-shadow-sm"
                  >
                    {EMOTES[emoteIndex].line}
                  </motion.p>
                </AnimatePresence>
                <div className="w-3 h-3 bg-zinc-900 border-r border-b border-orange-400/50 rotate-45 mx-auto -bottom-1.5 left-1/2 -translate-x-1/2 absolute" />
              </div>

              {/* Animated Orange Clock Character with Live Emotes */}
              <AnimatedClockMascot emoteIndex={emoteIndex} />

              {/* Live Countdown Box — Pure White Text */}
              <div className="mt-3 p-3.5 rounded-2xl bg-white/5 border border-white/15">
                <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/90 mb-1">
                  Kitchen Opens Today At 4:00 PM
                </p>
                <p className="text-2xl sm:text-3xl font-black font-mono text-white tracking-wider drop-shadow-[0_0_12px_rgba(255,140,0,0.6)]">
                  {timeLeft}
                </p>
              </div>

              {/* Action Button to Dismiss & Browse Menu */}
              <button
                onClick={() => setIsPopupOpen(false)}
                className="mt-4 w-full h-12 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black uppercase tracking-wider text-sm hover:opacity-95 transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(255,140,0,0.45)] [text-shadow:0_1px_2px_rgba(0,0,0,0.5)]"
              >
                <Sparkles className="w-4 h-4 text-white" /> Explore Menu Now
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}