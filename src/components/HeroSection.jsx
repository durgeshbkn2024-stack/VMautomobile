import { useState } from 'react'
import {
  Award,
  CalendarCheck,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  Wrench
} from 'lucide-react'
import {
  BUSINESS_INFO,
  CAR_BRANDS,
  POPULAR_MODELS_BY_BRAND,
  SERVICES
} from '../data/businessData'

export default function HeroSection({ onQuickReserve }) {
  const [activeTab, setActiveTab] = useState('service')
  const [brand, setBrand] = useState('Hyundai')
  const [model, setModel] = useState('Creta')
  const [serviceId, setServiceId] = useState('pdi')
  const [fuel, setFuel] = useState('Petrol')
  const [visitMode, setVisitMode] = useState('workshop')

  const models = POPULAR_MODELS_BY_BRAND[brand] || ['Other Model']

  const handleTabSelect = (tabKey) => {
    setActiveTab(tabKey)
    if (tabKey === 'pdi') setServiceId('pdi')
    else if (tabKey === 'checkup') setServiceId('full-car-checkup')
    else if (tabKey === 'upgrades') setServiceId('custom-upgrades')
    else if (tabKey === 'ac-scan') setServiceId('ac-service')
  }

  const handleBrandChange = (newBrand) => {
    setBrand(newBrand)
    const nextModels = POPULAR_MODELS_BY_BRAND[newBrand] || ['Other Model']
    setModel(nextModels[0])
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onQuickReserve({
      serviceIds: [serviceId],
      brand,
      model,
      fuel,
      visitMode
    })
  }

  return (
    <section id="home" className="hero-bg-mesh relative pb-14 pt-8 sm:pt-12 lg:pb-20 lg:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <div className="min-w-0 lg:col-span-6">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1652E8]" />
              <span className="truncate">Opp. Vaishno Dham Mandir, Jaipur Road, Bikaner</span>
            </div>

            <h1 className="mt-4 font-display text-3xl leading-[1.12] font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[52px]">
              Precision Care for Your Car.{' '}
              <span className="block sm:inline">
                Drive With <span className="text-[#1652E8]">Confidence</span>
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Bikaner&apos;s trusted multi-brand car workshop for engine repair &amp; service, vintage
              car restoration, 60-point PDI, booth denting &amp; painting, AC service, OBD scanning,
              detailing, foam wash &amp; custom upgrades. Work is also done through motor insurance
              with fast, easy claim approval.
            </p>

            {/* Primary Dual CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onQuickReserve({ serviceIds: [serviceId], brand, model, fuel, visitMode })}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1652E8] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:bg-[#1041BE] active:scale-[0.98]"
              >
                <CalendarCheck className="h-4.5 w-4.5" />
                <span>Book Workshop Slot</span>
              </button>

              <a
                href={`https://wa.me/91${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
                  'Hello VM Automobile, I want an estimate / service slot for my car.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 shadow-2xs transition hover:border-emerald-400 hover:text-emerald-700"
              >
                <MessageCircle className="h-4.5 w-4.5 text-emerald-600" />
                <span>WhatsApp Estimate</span>
              </a>
            </div>

            {/* Trust Stats Strip (matching DriveNest reference) */}
            <div className="mt-8 grid grid-cols-3 gap-2 border-t border-slate-200/70 pt-6 sm:gap-6">
              <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1652E8] sm:h-9 sm:w-9">
                  <Award className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-xs font-extrabold text-slate-900 sm:text-base">Est. 1962</div>
                  <div className="text-[10px] leading-tight text-slate-500 sm:text-[11px]">Trusted Legacy</div>
                </div>
              </div>
              <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1652E8] sm:h-9 sm:w-9">
                  <ShieldCheck className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-xs font-extrabold text-slate-900 sm:text-base">60-Point</div>
                  <div className="text-[10px] leading-tight text-slate-500 sm:text-[11px]">PDI &amp; OBD Scan</div>
                </div>
              </div>
              <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1652E8] sm:h-9 sm:w-9">
                  <Wrench className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-xs font-extrabold text-slate-900 sm:text-base">Insurance</div>
                  <div className="text-[10px] leading-tight text-slate-500 sm:text-[11px]">Easy Claim Pass</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Studio Car Showcase */}
          <div className="relative min-w-0 lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-card">
              <img
                src="/images/hero-cars.jpg"
                onError={(e) => {
                  e.currentTarget.src = '/images/service-upgrades.jpg'
                }}
                alt="Multi-brand cars serviced at VM Automobile Bikaner"
                className="aspect-[16/10] w-full object-cover object-center"
              />
              {/* Subtle soft edge blend */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent" />

              {/* Bottom Floating Workshop Badge */}
              <div className="absolute right-3 bottom-3 left-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-md sm:right-4 sm:bottom-4 sm:left-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600" />
                  <span className="text-xs font-bold text-slate-900 sm:text-sm">
                    Same-Day Service Bays Open in Bikaner
                  </span>
                </div>
                <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-[#1652E8]">
                  Pickup &amp; Drop Available
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Overlapping Booking & Service Finder Bar (matching DriveNest reference) */}
        <div className="relative z-10 mt-8 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-floating sm:mt-10 sm:rounded-3xl sm:p-6">
          {/* Bar Tabs */}
          <div className="mb-4 flex flex-wrap gap-2 border-b border-slate-100 pb-3">
            {[
              { key: 'service', label: 'Book Service' },
              { key: 'checkup', label: 'Full Car Checkup' },
              { key: 'pdi', label: 'PDI Inspection' },
              { key: 'upgrades', label: 'Custom Upgrades' },
              { key: 'ac-scan', label: 'AC & Diagnostics' }
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => handleTabSelect(tab.key)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  activeTab === tab.key
                    ? 'bg-[#1652E8] text-white shadow-sm'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.key === 'service' && <Search className="h-3.5 w-3.5" />}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Filter Form */}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
            <div>
              <label className="mb-1 block text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                Car Brand
              </label>
              <select
                value={brand}
                onChange={(e) => handleBrandChange(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-sm font-semibold text-slate-800 outline-hidden focus:border-[#1652E8] focus:bg-white"
              >
                {CAR_BRANDS.map((b) => (
                  <option key={b.name} value={b.name}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                Car Model
              </label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-sm font-semibold text-slate-800 outline-hidden focus:border-[#1652E8] focus:bg-white"
              >
                {models.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
                <option value="Other Model">Other Model</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                Service Needed
              </label>
              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-sm font-semibold text-slate-800 outline-hidden focus:border-[#1652E8] focus:bg-white"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.shortName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                Fuel Type
              </label>
              <select
                value={fuel}
                onChange={(e) => setFuel(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-sm font-semibold text-slate-800 outline-hidden focus:border-[#1652E8] focus:bg-white"
              >
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="CNG">CNG</option>
                <option value="EV / Hybrid">EV / Hybrid</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                Visit Type
              </label>
              <select
                value={visitMode}
                onChange={(e) => setVisitMode(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-sm font-semibold text-slate-800 outline-hidden focus:border-[#1652E8] focus:bg-white"
              >
                <option value="workshop">Workshop Visit (Jaipur Rd)</option>
                <option value="pickup">Free Pickup &amp; Drop</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full rounded-xl bg-[#1652E8] px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-600/25 transition hover:bg-[#1041BE] active:scale-[0.98]"
              >
                Reserve Slot →
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
