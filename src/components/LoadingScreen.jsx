import { useState, useEffect } from 'react'
import BrandLogo from './BrandLogo'

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [statusIndex, setStatusIndex] = useState(0)
  const [isExiting, setIsExiting] = useState(false)

  const statusMessages = [
    'Initializing Global Tech Network…',
    'Connecting 600K+ IT Specialists…',
    'Syncing Enterprise Solutions…',
    'Calibrating Workforce Intelligence…',
    'Welcome to Tria Tech Network.',
  ]

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    const startTime = Date.now()
    const targetDuration = 1900

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime
      const rawPercent = Math.min((elapsed / targetDuration) * 100, 100)
      const easedPercent = Math.floor(rawPercent)
      setProgress(easedPercent)

      if (easedPercent >= 88) setStatusIndex(4)
      else if (easedPercent >= 65) setStatusIndex(3)
      else if (easedPercent >= 40) setStatusIndex(2)
      else if (easedPercent >= 18) setStatusIndex(1)
      else setStatusIndex(0)

      if (easedPercent >= 100) {
        clearInterval(timer)
        setTimeout(() => {
          setIsExiting(true)
          setTimeout(() => {
            document.body.style.overflow = ''
            if (onComplete) onComplete()
          }, 650)
        }, 280)
      }
    }, 25)

    return () => {
      clearInterval(timer)
      document.body.style.overflow = ''
    }
  }, [onComplete])

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center select-none overflow-hidden transition-all duration-700 ease-in-out
        ${isExiting ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100'}`}
      style={{
        background: 'radial-gradient(ellipse at 50% 35%, #1B1224 0%, #0D111C 55%, #070A12 100%)',
      }}
    >
      {/* ── Ambient Background Glows ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[140px] opacity-30 animate-pulse"
          style={{ background: 'linear-gradient(135deg, #FF7A59, #FC2B7B)', animationDuration: '3.5s' }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 max-w-md w-full">
        {/* ── Animated Brand Icon Emblem ── */}
        <div className="relative mb-6 flex items-center justify-center">
          <div
            className="absolute w-32 h-32 rounded-full border border-dashed border-[#FF7A59]/35 animate-spin"
            style={{ animationDuration: '14s' }}
          />
          <div
            className="absolute w-26 h-26 w-24 h-24 rounded-full border border-[#FC2B7B]/30 animate-spin"
            style={{ animationDuration: '9s', animationDirection: 'reverse' }}
          />
          <div
            className="relative w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl overflow-hidden border border-white/15 bg-white/5 backdrop-blur-md"
            style={{
              boxShadow: '0 0 40px rgba(253,72,110,0.35)',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
            <BrandLogo theme="dark" showText={false} size="md" />
          </div>
        </div>

        {/* ── Brand Typography ── */}
        <div className="text-center mb-7">
          <div className="flex items-center justify-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black tracking-[0.12em] text-white uppercase">
              TRIA TECH
            </h1>
            <span
              className="w-2 h-2 rounded-full mb-1 animate-ping"
              style={{ backgroundColor: '#FC2B7B' }}
            />
          </div>
          <p className="text-[11px] font-bold tracking-[0.3em] text-triatech-gradient uppercase mt-1.5">
            NETWORK
          </p>
        </div>

        {/* ── Progress Bar & Counter ── */}
        <div className="w-full max-w-[290px] mb-4">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-gray-400 font-medium tracking-wider text-[11px] uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FD486E] animate-pulse" />
              Loading Platform
            </span>
            <span className="text-white font-mono font-bold text-sm tracking-tight">
              {progress}%
            </span>
          </div>

          <div className="relative h-1.5 w-full bg-white/10 rounded-full overflow-hidden backdrop-blur-sm border border-white/5">
            <div
              className="h-full rounded-full transition-all duration-100 ease-out relative"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #FF7A59 0%, #FD486E 50%, #FC2B7B 100%)',
                boxShadow: '0 0 14px rgba(252,43,123,0.75)',
              }}
            >
              <div className="absolute right-0 top-0 bottom-0 w-3 bg-white blur-[1px] opacity-90 rounded-full" />
            </div>
          </div>
        </div>

        {/* ── Dynamic Status Message ── */}
        <div className="h-6 flex items-center justify-center">
          <p className="text-xs text-gray-400/90 font-medium tracking-wide">
            {statusMessages[statusIndex]}
          </p>
        </div>

        {/* ── Bottom Tech Pills ── */}
        <div className="mt-8 flex items-center gap-3 text-[10px] text-gray-500 tracking-widest uppercase font-semibold">
          <span className="flex items-center gap-1.5">
            <i className="fas fa-shield-alt text-[#FF7A59] text-[9px]"></i> Enterprise Grade
          </span>
          <span className="text-gray-700">•</span>
          <span className="flex items-center gap-1.5">
            <i className="fas fa-bolt text-[#FC2B7B] text-[9px]"></i> Global Talent Network
          </span>
        </div>
      </div>
    </div>
  )
}
