import { Calendar, Heart, Trash2, X } from 'lucide-react'
import { SERVICES } from '../data/businessData'

export default function SavedBookingsDrawer({
  isOpen,
  onClose,
  savedIds,
  onToggleSave,
  bookings,
  onClearBookings,
  onBookSaved
}) {
  if (!isOpen) return null

  const savedServices = SERVICES.filter((s) => savedIds.includes(s.id))

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs dark:bg-black/70"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl dark:border-l dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Saved Services &amp; Bookings
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Your shortlisted care &amp; workshop slots
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Close drawer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-5">
          {/* Saved Services */}
          <div>
            <div className="flex items-center justify-between">
              <h4 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-400 uppercase">
                <Heart className="h-3.5 w-3.5 text-[#1652E8] dark:text-blue-400" />
                Saved Services ({savedServices.length})
              </h4>
              {savedServices.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onClose()
                    onBookSaved(savedServices.map((s) => s.id))
                  }}
                  className="text-xs font-bold text-[#1652E8] hover:underline dark:text-blue-400"
                >
                  Book All →
                </button>
              )}
            </div>

            {savedServices.length === 0 ? (
              <p className="mt-3 rounded-2xl border border-dashed border-slate-200 p-4 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                Tap the heart icon on any service card to save it for quick booking.
              </p>
            ) : (
              <div className="mt-3 space-y-2.5">
                {savedServices.map((srv) => (
                  <div
                    key={srv.id}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 p-3 dark:border-slate-800 dark:bg-slate-800/60"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={srv.image}
                        onError={(e) => {
                          e.currentTarget.src = '/images/service-upgrades.jpg'
                        }}
                        alt={srv.name}
                        className="h-12 w-12 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold text-slate-900 dark:text-white">
                          {srv.name}
                        </div>
                        <div className="text-xs font-semibold text-[#1652E8] dark:text-blue-400">
                          {srv.enquiryLabel}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSave(srv.id)}
                      className="p-2 text-slate-400 hover:text-red-500"
                      aria-label={`Remove ${srv.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Active Reservations */}
          <div>
            <div className="flex items-center justify-between">
              <h4 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-400 uppercase">
                <Calendar className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                Recent Workshop Reservations ({bookings.length})
              </h4>
              {bookings.length > 0 && (
                <button
                  type="button"
                  onClick={onClearBookings}
                  className="text-xs font-medium text-slate-400 hover:text-red-600"
                >
                  Clear
                </button>
              )}
            </div>

            {bookings.length === 0 ? (
              <p className="mt-3 rounded-2xl border border-dashed border-slate-200 p-4 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                No reservations placed yet in this browser.
              </p>
            ) : (
              <div className="mt-3 space-y-3">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4 text-xs dark:border-emerald-800/70 dark:bg-emerald-950/30"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900 dark:text-white">{b.id}</span>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-900/70 dark:text-emerald-300">
                        {b.preferredDate} • {b.preferredSlot}
                      </span>
                    </div>
                    <div className="mt-1.5 font-semibold text-slate-800 dark:text-slate-200">
                      {b.carBrand} {b.carModel} ({b.fuelType})
                    </div>
                    <div className="mt-1 text-slate-600 dark:text-slate-300">
                      {b.services.map((s) => s.name).join(', ')}
                    </div>
                    <div className="mt-2 flex items-center justify-between border-t border-emerald-100 pt-2 font-bold dark:border-emerald-900/60">
                      <span className="text-slate-500 dark:text-slate-400">
                        {b.visitMode === 'pickup' ? 'Pickup & Drop' : 'Workshop Visit'}
                      </span>
                      <span className="text-[#1652E8] dark:text-blue-400">Quote on Enquiry</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
