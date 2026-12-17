import { useEffect, useState } from 'react'
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react'
import { BUSINESS_INFO } from './data/businessData'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ServicesGrid from './components/ServicesGrid'
import BrandCategorySplit from './components/BrandCategorySplit'
import WhyChooseUs from './components/WhyChooseUs'
import TestimonialsSection from './components/TestimonialsSection'
import PromoAndLocation from './components/PromoAndLocation'
import ServiceDetailModal from './components/ServiceDetailModal'
import SavedBookingsDrawer from './components/SavedBookingsDrawer'
import Footer from './components/Footer'
import VueBridge from './components/VueBridge'
import BookingWizard from './vue/BookingWizard.vue'
import InteractivePlanner from './vue/InteractivePlanner.vue'

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All Services')
  const [detailService, setDetailService] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const [theme, setTheme] = useState(() => {
    try {
      const stored = localStorage.getItem('vm_theme')
      if (stored === 'dark' || stored === 'light') return stored
      return 'light'
    } catch {
      return 'light'
    }
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    try {
      localStorage.setItem('vm_theme', theme)
    } catch {
      // Ignore storage errors in private mode
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const [bookingState, setBookingState] = useState({
    isOpen: false,
    initialPreset: null
  })

  const [savedIds, setSavedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('vm_saved_services') || '[]')
    } catch {
      return []
    }
  })

  const [bookings, setBookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('vm_bookings') || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('vm_saved_services', JSON.stringify(savedIds))
  }, [savedIds])

  useEffect(() => {
    localStorage.setItem('vm_bookings', JSON.stringify(bookings))
  }, [bookings])

  const toggleSaveService = (id) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const openBooking = (preset = null) => {
    setBookingState({
      isOpen: true,
      initialPreset: preset
    })
  }

  const handleBookServiceIds = (ids) => {
    openBooking({ serviceIds: Array.isArray(ids) ? ids : [ids] })
  }

  const handleBrandSelect = (brandName) => {
    openBooking({
      serviceIds: ['scanning'],
      brand: brandName
    })
  }

  const handleBookingConfirmed = (record) => {
    setBookings((prev) => [record, ...prev])
  }

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-white text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        savedCount={savedIds.length}
        bookingsCount={bookings.length}
        onOpenSaved={() => setDrawerOpen(true)}
        onOpenBooking={() => openBooking()}
      />

      <main>
        <HeroSection onQuickReserve={(preset) => openBooking(preset)} />

        <ServicesGrid
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          savedIds={savedIds}
          onToggleSave={toggleSaveService}
          onViewService={setDetailService}
          onBookService={handleBookServiceIds}
        />

        <BrandCategorySplit
          onSelectBrand={handleBrandSelect}
          onSelectService={(serviceId) => handleBookServiceIds([serviceId])}
        />

        {/* Interactive Vue 3 PDI & Custom Upgrades Studio Section */}
        <section id="planner" className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <VueBridge
              component={InteractivePlanner}
              listeners={{
                onBookPackage: (payload) => openBooking(payload)
              }}
            />
          </div>
        </section>

        <WhyChooseUs />
        <TestimonialsSection />
        <PromoAndLocation
          onOpenBooking={() => openBooking()}
          onInquirySaved={handleBookingConfirmed}
        />
      </main>

      <Footer onBookService={handleBookServiceIds} />

      {/* React Service Details Modal */}
      <ServiceDetailModal
        service={detailService}
        onClose={() => setDetailService(null)}
        onBook={handleBookServiceIds}
      />

      {/* React Saved Services & Bookings Drawer */}
      <SavedBookingsDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        savedIds={savedIds}
        onToggleSave={toggleSaveService}
        bookings={bookings}
        onClearBookings={() => setBookings([])}
        onBookSaved={handleBookServiceIds}
      />

      {/* Vue 3 Interactive Booking & Live Estimator Modal */}
      <VueBridge
        component={BookingWizard}
        props={bookingState}
        listeners={{
          onClose: () => setBookingState((prev) => ({ ...prev, isOpen: false })),
          onBookingConfirmed: handleBookingConfirmed
        }}
      />

      {/* Mobile Sticky Bottom Quick-Action Bar */}
      <div className="fixed right-0 bottom-0 left-0 z-40 grid grid-cols-3 border-t border-slate-200 bg-white/95 p-2 shadow-lg backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95 md:hidden">
        <a
          href={`tel:${BUSINESS_INFO.phonePrimary}`}
          className="flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold text-slate-800 dark:text-slate-100"
        >
          <Phone className="h-4 w-4 text-[#1652E8] dark:text-blue-400" />
          <span>Call Now</span>
        </a>
        <a
          href={`https://wa.me/91${BUSINESS_INFO.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold text-emerald-700 dark:text-emerald-400"
        >
          <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => openBooking()}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-[#1652E8] py-2.5 text-xs font-bold text-white shadow-sm"
        >
          <CalendarCheck className="h-4 w-4" />
          <span>Book Slot</span>
        </button>
      </div>
    </div>
  )
}
