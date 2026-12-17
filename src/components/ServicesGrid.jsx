import { Clock, Heart, MapPin, ShieldCheck } from 'lucide-react'
import { SERVICES } from '../data/businessData'

export default function ServicesGrid({
  selectedCategory,
  onSelectCategory,
  savedIds,
  onToggleSave,
  onViewService,
  onBookService
}) {
  const categories = [
    'All Services',
    'Mechanical & Engine',
    'Inspection & Diagnostics',
    'Body & Paint',
    'Climate & Electrical',
    'Heritage & Restoration',
    'Detailing & Care',
    'Styling & Tech'
  ]

  const filteredServices =
    selectedCategory === 'All Services'
      ? SERVICES
      : SERVICES.filter((s) => s.category === selectedCategory)

  return (
    <section id="services" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-wider text-[#1652E8] uppercase dark:text-blue-400">
              Complete Automotive Care
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
              Featured Workshop Services
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onBookService(SERVICES.map((s) => s.id).slice(0, 2))}
            className="self-start text-sm font-bold text-[#1652E8] hover:underline dark:text-blue-400 sm:self-auto"
          >
            Book Multiple Services →
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                selectedCategory === cat
                  ? 'border-[#1652E8] bg-[#1652E8] text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Responsive Cards Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredServices.map((service) => {
            const isSaved = savedIds.includes(service.id)
            return (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-card dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/60"
              >
                {/* Photo Header */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={service.image}
                    onError={(e) => {
                      e.currentTarget.src = '/images/service-upgrades.jpg'
                    }}
                    alt={service.name}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-800 shadow-xs backdrop-blur-xs dark:bg-slate-900/90 dark:text-slate-100">
                    {service.badge}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleSave(service.id)}
                    aria-label={`Save ${service.name}`}
                    className={`absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full shadow-xs backdrop-blur-xs transition ${
                      isSaved
                        ? 'bg-[#1652E8] text-white'
                        : 'bg-white/95 text-slate-600 hover:text-red-500 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:text-red-400'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {service.name}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                      {service.tagline}
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="inline-flex items-center rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-extrabold text-[#1652E8] dark:bg-blue-950/80 dark:text-blue-300">
                        {service.enquiryLabel}
                      </span>
                      <span className="text-[11px] font-medium text-slate-400">Free Inspection</span>
                    </div>

                    {/* Specs Row */}
                    <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          {service.duration}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                          {service.highlightTag}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                        <MapPin className="h-3.5 w-3.5 text-[#1652E8] dark:text-blue-400" />
                        {service.locationTag}
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onViewService(service)}
                      className="rounded-xl border border-slate-200 bg-white py-2 text-xs font-bold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-700"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onBookService([service.id])}
                      className="rounded-xl bg-[#1652E8] py-2 text-xs font-bold text-white transition hover:bg-[#1041BE]"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
