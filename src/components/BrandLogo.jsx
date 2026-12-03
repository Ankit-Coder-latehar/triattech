import { useId } from 'react'

/**
 * Tria Tech Network brand mark + wordmark rendered as crisp vector SVG
 * matching the official coral-orange (#FF785A) to magenta-pink (#FC2D7A) logo.
 */
export default function BrandLogo({
  theme = 'light',      // 'light' (dark text on white bg) | 'dark' (white text on dark bg)
  layout = 'horizontal', // 'horizontal' (header) | 'stacked' (footer / loader)
  size = 'md',          // 'sm' | 'md' | 'lg'
  showText = true,
}) {
  const gradId = useId()
  const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900'
  const subColor  = theme === 'dark' ? 'text-gray-300' : 'text-gray-700'

  const iconSizes = {
    sm: layout === 'stacked' ? 'w-11 h-10' : 'w-9 h-8',
    md: layout === 'stacked' ? 'w-14 h-12' : 'w-10 h-9',
    lg: layout === 'stacked' ? 'w-20 h-16' : 'w-12 h-11',
  }

  const mark = (
    <svg
      viewBox="0 0 88 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${iconSizes[size]} flex-shrink-0`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="14" x2="82" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF7A59" />
          <stop offset="50%" stopColor="#FD486E" />
          <stop offset="100%" stopColor="#FC2B7B" />
        </linearGradient>
      </defs>
      {/* Rounded corner T-stem */}
      <path
        d="M16 18H44V60"
        stroke={`url(#${gradId})`}
        strokeWidth="17"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Upper-right network node dot */}
      <circle cx="71" cy="18" r="9.5" fill={`url(#${gradId})`} />
    </svg>
  )

  if (!showText) return mark

  if (layout === 'stacked') {
    return (
      <div className="inline-flex flex-col items-center text-center select-none">
        <div className="mb-1.5">{mark}</div>
        <span
          className={`font-black tracking-[0.04em] leading-none uppercase ${textColor} ${
            size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-base' : 'text-lg'
          }`}
        >
          TRIA TECH
        </span>
        <span
          className={`font-bold tracking-[0.26em] uppercase mt-1 leading-none ${subColor} ${
            size === 'lg' ? 'text-[11px]' : 'text-[9px]'
          }`}
        >
          NETWORK
        </span>
      </div>
    )
  }

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {mark}
      <div className="flex flex-col leading-none">
        <span
          className={`font-black tracking-[0.04em] uppercase leading-none ${textColor} ${
            size === 'lg' ? 'text-xl' : size === 'sm' ? 'text-base' : 'text-[17px]'
          }`}
        >
          TRIA TECH
        </span>
        <span
          className={`font-bold tracking-[0.28em] uppercase mt-1 leading-none ${subColor} ${
            size === 'lg' ? 'text-[10px]' : 'text-[9px]'
          }`}
        >
          NETWORK
        </span>
      </div>
    </div>
  )
}
