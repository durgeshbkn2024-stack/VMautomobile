import { useState } from 'react'
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send
} from 'lucide-react'
import { BUSINESS_INFO, CAR_BRANDS, SERVICES } from '../data/businessData'
import { saveServiceInquiry } from '../lib/supabaseClient'

export default function PromoAndLocation({ onOpenBooking, onInquirySaved }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [brand, setBrand] = useState('Maruti Suzuki')
  const [serviceId, setServiceId] = useState('full-car-checkup')
  const [claimMode, setClaimMode] = useState('self')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [submittedRef, setSubmittedRef] = useState('')

  const handleQuickSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmittedRef('')

    if (!name.trim()) {
      setError('Please enter your name.')
      return
    }
    const cleanPhone = phone.replace(/\D/g, '')
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }

    const selectedService = SERVICES.find((s) => s.id === serviceId) || SERVICES[0]
    const refId = 'VM-' + Math.floor(100000 + Math.random() * 900000)
    const record = {
      id: refId,
      createdAt: new Date().toISOString(),
      customerName: name.trim(),
      customerPhone: cleanPhone.slice(-10),
      carBrand: brand,
      carModel: 'Enquiry',
      fuelType: 'Petrol',
      visitMode: 'workshop',
      claimMode,
      preferredDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      preferredSlot: 'Callback Requested',
      services: [{ id: selectedService.id, name: selectedService.name }],
      addons: [],
      notes: notes.trim(),
      source: 'quick_enquiry_form'
    }

    setSubmitting(true)
    try {
      await saveServiceInquiry(record)
      setSubmittedRef(refId)
      setName('')
      setPhone('')
      setNotes('')
      onInquirySaved?.(record)
    } catch (err) {
      console.error('Quick inquiry error:', err)
      setError(`Could not submit right now. Please call +91 ${BUSINESS_INFO.phonePrimary}.`)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      {/* Vibrant Blue Split Banner */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#1652E8] to-[#0F3CB3] text-white shadow-xl shadow-blue-600/20">
            <div className="grid items-center lg:grid-cols-12">
              <div className="p-7 sm:p-10 lg:col-span-7">
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold tracking-wider text-blue-100 uppercase">
                  Workshop &amp; Easy Insurance Claim Support
                </span>
                <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-4xl">
                  Ready to Give Your Car Showroom-Grade Care?
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-blue-100 sm:text-base">
                  Whether you need engine repair, vintage restoration, denting &amp; painting, AC service,
                  detailing, or custom seat covers — work is also done through motor insurance so your
                  insurance claims pass smoothly and easily.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenBooking()}
                    className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#1652E8] shadow-md transition hover:bg-blue-50"
                  >
                    Reserve Your Bay Now
                  </button>
                  <a
                    href={`https://wa.me/91${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
                      'Hello VM Automobile Bikaner, I would like to book a service.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className="relative h-64 sm:h-80 lg:col-span-5 lg:h-full">
                <img
                  src="/images/banner-workshop.jpg"
                  alt="VM Automobile Bikaner Service Advisors"
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#0F3CB3]/70 via-transparent to-transparent lg:block" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visit Our Workshop, Map & Quick Enquiry Form */}
      <section id="workshop" className="pb-16 pt-4">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:grid-cols-12">
            <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
              <div>
                <span className="text-xs font-bold tracking-wider text-[#1652E8] uppercase dark:text-blue-400">
                  Visit Our Bikaner Workshop
                </span>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                  VM Automobile — Jaipur Road
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Conveniently located right opposite Vaishno Dham Mandir on Jaipur Road with spacious drive-in service bays, dedicated paint booth, and customer waiting lounge.
                </p>

                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1652E8] dark:bg-blue-950/80 dark:text-blue-400">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase">Workshop Address</div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {BUSINESS_INFO.address}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1652E8] dark:bg-blue-950/80 dark:text-blue-400">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase">Phone &amp; Helpline</div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                        <a href={`tel:${BUSINESS_INFO.phonePrimary}`} className="hover:text-[#1652E8] dark:hover:text-blue-400">
                          +91 {BUSINESS_INFO.phonePrimary}
                        </a>
                        <a href={`tel:${BUSINESS_INFO.phoneSecondary}`} className="hover:text-[#1652E8] dark:hover:text-blue-400">
                          +91 {BUSINESS_INFO.phoneSecondary}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1652E8] dark:bg-blue-950/80 dark:text-blue-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase">Email</div>
                      <a
                        href={`mailto:${BUSINESS_INFO.email}`}
                        className="text-sm font-semibold text-slate-900 hover:text-[#1652E8] dark:text-slate-100 dark:hover:text-blue-400"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/80 dark:text-emerald-400">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase">Working Hours</div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{BUSINESS_INFO.hours}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-xs font-bold text-white transition hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 sm:text-sm"
                >
                  <MapPin className="h-4 w-4" />
                  Get Google Maps Directions
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`https://wa.me/91${BUSINESS_INFO.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-xs font-bold text-white transition hover:bg-emerald-700 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp: {BUSINESS_INFO.whatsapp}
                </a>
              </div>
            </div>

            {/* Map Embed Card */}
            <div className="relative min-h-[300px] min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800 lg:col-span-6">
              <iframe
                title="VM Automobile Location - Opp Vaishno Dham Mandir Jaipur Road Bikaner"
                src="https://www.google.com/maps?q=Vaishno+Dham+Mandir+Jaipur+Road+Bikaner+334001&output=embed"
                className="h-full min-h-[320px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Inline Quick Workshop Enquiry Form (Saves directly to Supabase) */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900/90 sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold tracking-wider text-[#1652E8] uppercase dark:text-blue-400">
                  Direct Workshop Callback
                </span>
                <h3 className="mt-1 font-display text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                  Request an Instant Callback or Insurance Claim Enquiry
                </h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Saved securely for our Jaipur Road service advisor to call you back.
              </p>
            </div>

            {submittedRef ? (
              <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-800 dark:bg-emerald-950/60 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <div>
                    <div className="font-display text-base font-bold text-slate-900 dark:text-white">
                      Enquiry Saved! Reference: {submittedRef}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                      Our service advisor at VM Automobile Bikaner has received your request and will contact you shortly.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmittedRef('')}
                  className="shrink-0 rounded-xl bg-white px-4 py-2 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100 dark:bg-slate-800 dark:text-emerald-300 dark:ring-emerald-700"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit} className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name *"
                  className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-hidden focus:border-[#1652E8] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Mobile Number (10 digits) *"
                  className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-hidden focus:border-[#1652E8] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400"
                />
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 outline-hidden focus:border-[#1652E8] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  {CAR_BRANDS.map((b) => (
                    <option key={b.name} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                </select>
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 outline-hidden focus:border-[#1652E8] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.shortName}
                    </option>
                  ))}
                </select>
                <select
                  value={claimMode}
                  onChange={(e) => setClaimMode(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 outline-hidden focus:border-[#1652E8] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  <option value="self">Standard Enquiry</option>
                  <option value="insurance">Through Insurance Claim</option>
                </select>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1652E8] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1041BE] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? 'Saving...' : 'Submit Enquiry'}</span>
                </button>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional note (e.g. car model, issue, or preferred callback time)"
                  className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-800 outline-hidden focus:border-[#1652E8] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 sm:col-span-2 lg:col-span-6"
                />
                {error && (
                  <p className="text-xs font-semibold text-red-600 dark:text-red-400 sm:col-span-2 lg:col-span-6">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
