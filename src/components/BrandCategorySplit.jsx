import {
  Activity,
  AirVent,
  CarFront,
  ClipboardCheck,
  Cog,
  Cpu,
  Droplets,
  Gem,
  Hammer,
  History,
  Paintbrush,
  Sparkles
} from 'lucide-react'
import { CAR_BRANDS } from '../data/businessData'
import BrandLogo from './BrandLogo'

export default function BrandCategorySplit({ onSelectBrand, onSelectService }) {
  const categoryTiles = [
    { id: 'pdi', label: 'Pre-Delivery PDI', icon: ClipboardCheck },
    { id: 'full-car-checkup', label: 'Full Car Checkup', icon: Activity },
    { id: 'engine-repair', label: 'Engine Repair', icon: Cog },
    { id: 'denting', label: 'Denting', icon: Hammer },
    { id: 'painting', label: 'Painting', icon: Paintbrush },
    { id: 'ac-service', label: 'AC Service', icon: AirVent },
    { id: 'scanning', label: 'Car Scanning', icon: Cpu },
    { id: 'vintage-restoration', label: 'Vintage Rebuild', icon: History },
    { id: 'detailing', label: 'Car Detailing', icon: Gem },
    { id: 'custom-upgrades', label: 'Custom Upgrades', icon: Sparkles },
    { id: 'foam-steam-wash', label: 'Foam & Steam', icon: Droplets },
    { id: 'accessories-seat-covers', label: 'Seat Covers', icon: CarFront }
  ]

  return (
    <section id="brands" className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Panel: Browse by Brand with real brand logos */}
          <div className="min-w-0 rounded-3xl border border-slate-200/90 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-900/90 sm:p-8 lg:col-span-6">
            <div>
              <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                Cars &amp; Brands We Service
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                Tap any manufacturer to enquire for brand-specific scanning, repairs &amp; care.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {CAR_BRANDS.map((brand) => (
                <button
                  key={brand.name}
                  type="button"
                  onClick={() => onSelectBrand(brand.name)}
                  className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-3.5 text-center transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-800/80 dark:hover:border-blue-500"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 ring-1 ring-slate-200/80 transition group-hover:scale-105 group-hover:bg-blue-50/60 group-hover:ring-blue-200 dark:bg-white">
                    <BrandLogo brandName={brand.name} />
                  </div>
                  <span className="mt-2 w-full truncate text-xs font-bold text-slate-700 group-hover:text-[#1652E8] dark:text-slate-200 dark:group-hover:text-blue-400">
                    {brand.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Panel: Browse by Service Category */}
          <div className="flex min-w-0 flex-col justify-between rounded-3xl bg-[#1652E8] p-6 text-white shadow-xl shadow-blue-600/20 sm:p-8 lg:col-span-6">
            <div>
              <h2 className="font-display text-xl font-extrabold sm:text-2xl">
                Browse by Workshop Bay
              </h2>
              <p className="mt-1 text-xs text-blue-100 sm:text-sm">
                Dedicated specialists &amp; equipment for every repair, restoration, and upgrade.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {categoryTiles.map((tile) => {
                  const Icon = tile.icon
                  return (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => onSelectService(tile.id)}
                      className="flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-2 py-3.5 text-center backdrop-blur-xs transition hover:bg-white/20"
                    >
                      <Icon className="h-5 w-5 text-white" />
                      <span className="mt-1.5 text-[11px] font-semibold leading-tight text-white">
                        {tile.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5">
              <span className="text-xs font-medium text-blue-100">
                Unsure about your current car&apos;s condition? Get a full diagnostic &amp; checkup.
              </span>
              <button
                type="button"
                onClick={() => onSelectService('full-car-checkup')}
                className="rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-[#1652E8] shadow-sm transition hover:bg-blue-50"
              >
                Book Full Checkup
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
