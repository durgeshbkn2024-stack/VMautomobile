/**
 * Vector recreation of VM Automobile (ESTD. 1962) emblem from the business card:
 * Segmented rising arc + sleek aerodynamic car silhouette + VM AUTO MOBILE + ESTD. 1962.
 */
export default function VmLogo({ variant = 'light', compact = false }) {
  const isDarkBg = variant === 'dark'
  const vmColor = isDarkBg ? '#F8FAFC' : '#0F172A'
  const silverUpper = isDarkBg ? '#E2E8F0' : '#334155'
  const silverLower = isDarkBg ? '#94A3B8' : '#64748B'
  const estdText = isDarkBg ? '#E2E8F0' : '#1E293B'

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 280 96"
        className={compact ? 'h-12 w-auto sm:h-14' : 'h-14 w-auto sm:h-16'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="VM Auto Mobile Estd. 1962"
      >
        <defs>
          <linearGradient id={`vm-orange-${variant}`} x1="60" y1="6" x2="235" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="55%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <linearGradient id={`vm-silver-${variant}`} x1="30" y1="22" x2="220" y2="55" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={silverLower} />
            <stop offset="50%" stopColor={silverUpper} />
            <stop offset="100%" stopColor={silverLower} />
          </linearGradient>
        </defs>

        {/* Segmented Speedometer / Rising Sun Arc */}
        <path d="M96 24 L100 20 L103 22 L99 26 Z" fill={`url(#vm-orange-${variant})`} />
        <path d="M106 18 L112 13 L115 17 L109 21 Z" fill={`url(#vm-orange-${variant})`} />
        <path d="M119 11 L127 7 L130 13 L122 17 Z" fill={`url(#vm-orange-${variant})`} />
        <path d="M134 6 L144 4 L145 12 L136 14 Z" fill={`url(#vm-orange-${variant})`} />
        <path d="M150 4 L161 5 L159 14 L149 13 Z" fill={`url(#vm-orange-${variant})`} />
        <path d="M167 7 L177 11 L172 19 L163 15 Z" fill={`url(#vm-orange-${variant})`} />
        <path d="M182 14 L191 20 L183 26 L176 21 Z" fill={`url(#vm-orange-${variant})`} />

        {/* Sleek Aerodynamic Roofline */}
        <path
          d="M84 34 C112 21, 148 21, 212 36 C172 30, 126 28, 84 34 Z"
          fill={`url(#vm-silver-${variant})`}
        />
        {/* Inner Cabin / Shoulder Line */}
        <path
          d="M72 44 C106 42, 134 38, 166 36 C140 42, 108 46, 72 44 Z"
          fill={`url(#vm-silver-${variant})`}
        />

        {/* Lower Left Orange Fender Swoosh */}
        <path
          d="M36 53 C52 38, 76 37, 114 40 C80 41, 56 44, 36 53 Z"
          fill={`url(#vm-orange-${variant})`}
        />
        {/* Front Left Highlight Slash */}
        <path
          d="M46 53 L64 46 L56 54 Z"
          fill={`url(#vm-silver-${variant})`}
        />

        {/* Right Orange Rear Fender / Wrap */}
        <path
          d="M170 39 C202 38, 224 41, 232 48 C234 52, 227 60, 221 63 C224 55, 224 48, 214 45 C200 42, 184 41, 170 39 Z"
          fill={`url(#vm-orange-${variant})`}
        />

        {/* VM Wordmark */}
        <text
          x="64"
          y="69"
          fill={vmColor}
          fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
          fontWeight="800"
          fontStyle="italic"
          fontSize="30"
          letterSpacing="-1"
        >
          VM
        </text>

        {/* AUTO MOBILE Wordmark */}
        <text
          x="116"
          y="69"
          fill={`url(#vm-orange-${variant})`}
          fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
          fontWeight="800"
          fontStyle="italic"
          fontSize="16"
          letterSpacing="0.5"
        >
          AUTO MOBILE
        </text>

        {/* ESTD. 1962 Winged Bar */}
        <rect x="92" y="81" width="24" height="4" rx="1" fill={`url(#vm-orange-${variant})`} />
        <text
          x="146"
          y="86"
          textAnchor="middle"
          fill={estdText}
          fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
          fontWeight="700"
          fontSize="9.5"
          letterSpacing="1.2"
        >
          ESTD. 1962
        </text>
        <rect x="176" y="81" width="24" height="4" rx="1" fill={`url(#vm-orange-${variant})`} />
      </svg>
    </div>
  )
}
