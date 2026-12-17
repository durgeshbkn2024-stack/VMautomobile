import { BadgePercent, Car, Clock, ShieldCheck, Wrench } from 'lucide-react'
import { TRUST_PILLARS } from '../data/businessData'

const ICON_MAP = {
  shield: ShieldCheck,
  badge: BadgePercent,
  wrench: Wrench,
  car: Car,
  clock: Clock
}

export default function WhyChooseUs() {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Why Choose <span className="text-[#1652E8]">VM Automobile</span>?
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-500">
            Dealership-grade equipment with local Bikaner transparency and honest advisory.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = ICON_MAP[pillar.icon] || ShieldCheck
            return (
              <div
                key={pillar.id}
                className="flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-5 text-center transition hover:border-blue-100 hover:shadow-card"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#1652E8] ring-1 ring-blue-100">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  {pillar.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
