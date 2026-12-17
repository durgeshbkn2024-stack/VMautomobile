/**
 * Crisp inline SVG emblems for each car brand serviced at VM Automobile.
 */
export default function BrandLogo({ brandName }) {
  switch (brandName) {
    case 'Maruti Suzuki':
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <path
            d="M24 6 L37 16 L25 22 L33 27 L24 42 L11 32 L23 26 L15 21 Z"
            fill="#E11D48"
          />
          <path d="M24 6 L37 16 L25 22 L19 18 Z" fill="#1D4ED8" opacity="0.9" />
        </svg>
      )

    case 'Hyundai':
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <ellipse cx="24" cy="24" rx="20" ry="13" fill="none" stroke="#0369A1" strokeWidth="3" />
          <path
            d="M17 16 L14 32 M34 16 L31 32 M16 25 C21 22, 27 26, 32 23"
            stroke="#0369A1"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      )

    case 'Tata Motors':
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <ellipse cx="24" cy="24" rx="20" ry="13" fill="none" stroke="#1E40AF" strokeWidth="3" />
          <path
            d="M11 20 C17 17, 31 17, 37 20 M24 18 L24 35"
            stroke="#1E40AF"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      )

    case 'Mahindra':
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <path
            d="M8 31 L14 17 L24 27 L34 17 L40 31 L35 31 L32 23 L24 31 L16 23 L13 31 Z"
            fill="#DC2626"
          />
          <path d="M19 20 L24 25 L29 20" stroke="#475569" strokeWidth="2" fill="none" />
        </svg>
      )

    case 'Toyota':
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <ellipse cx="24" cy="24" rx="19" ry="13" fill="none" stroke="#B91C1C" strokeWidth="2.8" />
          <ellipse cx="24" cy="19" rx="11" ry="5.5" fill="none" stroke="#B91C1C" strokeWidth="2.5" />
          <ellipse cx="24" cy="24" rx="5.5" ry="12" fill="none" stroke="#B91C1C" strokeWidth="2.5" />
        </svg>
      )

    case 'Kia':
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <rect x="4" y="13" width="40" height="22" rx="6" fill="#0F172A" />
          <path
            d="M11 30 L11 18 M11 24 L17 18 M13 22 L18 30 M23 18 L23 30 M29 30 L33 18 L37 30"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      )

    case 'Honda':
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <rect x="9" y="10" width="30" height="28" rx="6" fill="none" stroke="#991B1B" strokeWidth="2.8" />
          <path
            d="M16 15 L18 33 M32 15 L30 33 M17 24 L31 24"
            stroke="#991B1B"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      )

    case 'Volkswagen':
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="none" stroke="#1D4ED8" strokeWidth="3" />
          <path
            d="M16 12 L24 25 L32 12 M13 18 L19 35 L24 25 L29 35 L35 18"
            stroke="#1D4ED8"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      )

    case 'Skoda':
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="none" stroke="#15803D" strokeWidth="3" />
          <path
            d="M13 28 C17 18, 26 17, 34 21 L27 24 L33 28 C25 27, 19 29, 13 28 Z"
            fill="#15803D"
          />
          <circle cx="28" cy="24" r="2" fill="#FFFFFF" />
        </svg>
      )

    case 'MG Motor':
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <polygon
            points="16,7 32,7 41,16 41,32 32,41 16,41 7,32 7,16"
            fill="none"
            stroke="#B91C1C"
            strokeWidth="2.8"
          />
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fill="#B91C1C"
            fontFamily="sans-serif"
            fontWeight="800"
            fontSize="14"
          >
            MG
          </text>
        </svg>
      )

    case 'BMW':
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="#0F172A" />
          <circle cx="24" cy="24" r="12" fill="#FFFFFF" />
          <path d="M24 12 A12 12 0 0 0 12 24 L24 24 Z" fill="#2563EB" />
          <path d="M24 36 A12 12 0 0 0 36 24 L24 24 Z" fill="#2563EB" />
          <circle cx="24" cy="24" r="12" fill="none" stroke="#94A3B8" strokeWidth="1.2" />
        </svg>
      )

    case 'Mercedes':
      return (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="none" stroke="#334155" strokeWidth="3" />
          <path
            d="M24 7 L24 24 M24 24 L10 33 M24 24 L38 33"
            stroke="#334155"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      )

    default:
      return (
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
          {brandName?.slice(0, 2).toUpperCase()}
        </div>
      )
  }
}
