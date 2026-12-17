import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BUSINESS_INFO, SERVICES } from '../data/businessData'
import VmLogo from './VmLogo'

export default function Footer({ onBookService }) {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 pb-20 pt-14 text-slate-300 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <div className="flex items-center">
              <VmLogo variant="dark" />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Complete multi-brand car workshop in Bikaner offering Pre-Delivery Inspection (PDI),
              denting, booth painting, AC service, OBD car scanning, foam &amp; steam wash, custom
              upgrades, and seat covers.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={`https://wa.me/91${BUSINESS_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
              <button
                type="button"
                onClick={() => onBookService(['pdi'])}
                className="rounded-xl bg-[#1652E8] px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-500"
              >
                Book Slot
              </button>
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Workshop Services
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <button
                    type="button"
                    onClick={() => onBookService([srv.id])}
                    className="text-left text-slate-400 transition hover:text-white"
                  >
                    {srv.shortName}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Contact &amp; Location
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-blue-400" />
                <span>
                  <a href={`tel:${BUSINESS_INFO.phonePrimary}`} className="text-white hover:underline">
                    +91 {BUSINESS_INFO.phonePrimary}
                  </a>
                  {' / '}
                  <a href={`tel:${BUSINESS_INFO.phoneSecondary}`} className="text-white hover:underline">
                    +91 {BUSINESS_INFO.phoneSecondary}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-blue-400" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white">
                  {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} VM Automobile, Bikaner. All rights reserved.</p>
          <p>Built with React &amp; Vue.js • Multi-Brand Car Repair &amp; Customization</p>
        </div>
      </div>
    </footer>
  )
}
