import { CheckCircle2, Clock, MapPin, ShieldCheck, X } from 'lucide-react'

export default function ServiceDetailModal({ service, onClose, onBook }) {
  if (!service) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 backdrop-blur-xs dark:bg-black/75 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-t-3xl bg-white shadow-2xl dark:border dark:border-slate-800 dark:bg-slate-900 sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-slate-100 dark:bg-slate-800">
          <img
            src={service.image}
            onError={(e) => {
              e.currentTarget.src = '/images/service-upgrades.jpg'
            }}
            alt={service.name}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-md hover:bg-white dark:bg-slate-900/90 dark:text-slate-100 dark:hover:bg-slate-800"
            aria-label="Close service details"
          >
            <X className="h-4.5 w-4.5" />
          </button>
          <span className="absolute bottom-4 left-4 rounded-xl bg-white/95 px-3 py-1 text-xs font-bold text-[#1652E8] shadow-sm dark:bg-slate-900/90 dark:text-blue-400">
            {service.category}
          </span>
        </div>

        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                {service.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{service.tagline}</p>
            </div>
            <div className="text-right">
              <div className="text-xs font-medium text-slate-400">Service Pricing</div>
              <div className="font-display text-lg font-extrabold text-[#1652E8] dark:text-blue-400">
                {service.enquiryLabel}
              </div>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {service.description}
          </p>

          <div className="mt-5 grid grid-cols-3 gap-2.5 rounded-2xl bg-slate-50 p-3.5 text-xs dark:bg-slate-800/80">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
              <Clock className="h-4 w-4 text-[#1652E8] dark:text-blue-400" />
              <span className="font-semibold">{service.duration}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="font-semibold">{service.highlightTag}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
              <MapPin className="h-4 w-4 text-[#1652E8] dark:text-blue-400" />
              <span className="font-semibold">{service.locationTag}</span>
            </div>
          </div>

          <div className="mt-5">
            <h4 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
              What&apos;s Included
            </h4>
            <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
              {service.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 text-xs font-medium text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose()
                onBook([service.id])
              }}
              className="rounded-xl bg-[#1652E8] px-6 py-3 text-sm font-bold text-white shadow-md shadow-blue-600/20 hover:bg-[#1041BE]"
            >
              Enquire &amp; Book {service.shortName} →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
