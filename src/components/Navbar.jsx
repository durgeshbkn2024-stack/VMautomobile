import { useState } from 'react'
import { Heart, Menu, Phone, ShieldCheck, X } from 'lucide-react'
import { BUSINESS_INFO } from '../data/businessData'
import VmLogo from './VmLogo'

export default function Navbar({
  savedCount = 0,
  bookingsCount = 0,
  onOpenSaved,
  onOpenBooking
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'PDI & Upgrades', href: '#planner' },
    { label: 'Brands', href: '#brands' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Visit Workshop', href: '#workshop' }
  ]

  const totalBadge = savedCount + bookingsCount

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur-md">
      {/* Subtle Top Utility Strip on Desktop */}
      <div className="hidden border-b border-slate-100 bg-slate-50/90 py-1.5 text-xs text-slate-600 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="font-medium text-slate-700">
              Opp. to Vaishno Dham Mandir, Jaipur Road, Bikaner 334001
            </span>
            <span className="text-slate-300">|</span>
            <span className="text-emerald-700 font-semibold">Open Today: 9:00 AM – 8:30 PM</span>
          </div>
          <div className="flex items-center gap-4">
            <a href={`tel:${BUSINESS_INFO.phonePrimary}`} className="font-semibold text-slate-800 hover:text-blue-600">
              +91 {BUSINESS_INFO.phonePrimary}
            </a>
            <a href={`tel:${BUSINESS_INFO.phoneSecondary}`} className="font-medium text-slate-600 hover:text-blue-600">
              +91 {BUSINESS_INFO.phoneSecondary}
            </a>
            <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-blue-600">
              {BUSINESS_INFO.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[70px] sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center">
          <VmLogo variant="light" compact />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-[#1652E8]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSaved}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-blue-300 hover:text-[#1652E8]"
            aria-label="Saved services and reservations"
            title="Saved Services & My Bookings"
          >
            <Heart className="h-4.5 w-4.5" />
            {totalBadge > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1652E8] px-1 text-[10px] font-bold text-white">
                {totalBadge}
              </span>
            )}
          </button>

          <a
            href={`tel:${BUSINESS_INFO.phonePrimary}`}
            className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 transition hover:border-blue-300 hover:text-[#1652E8] sm:inline-flex"
          >
            <Phone className="h-4 w-4 text-[#1652E8]" />
            <span>{BUSINESS_INFO.phonePrimary}</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="hidden items-center gap-1.5 rounded-xl bg-[#1652E8] px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-[#1041BE] sm:inline-flex"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>Book Service</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Slide-Down Menu */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 shadow-xl lg:hidden">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-[#1652E8]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
            <a
              href={`tel:${BUSINESS_INFO.phonePrimary}`}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-800"
            >
              <Phone className="h-3.5 w-3.5 text-[#1652E8]" />
              Call {BUSINESS_INFO.phonePrimary}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenBooking()
              }}
              className="rounded-xl bg-[#1652E8] py-2.5 text-xs font-bold text-white"
            >
              Book Workshop Slot
            </button>
          </div>
          <p className="mt-3 text-center text-[11px] text-slate-500">
            {BUSINESS_INFO.address}
          </p>
        </div>
      )}
    </header>
  )
}
