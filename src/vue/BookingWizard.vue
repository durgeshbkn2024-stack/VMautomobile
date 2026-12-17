<script setup>
import { computed, inject, reactive, ref, watch } from 'vue'
import {
  BUSINESS_INFO,
  CAR_BRANDS,
  POPULAR_MODELS_BY_BRAND,
  SERVICES
} from '../data/businessData.js'
import { saveServiceInquiry } from '../lib/supabaseClient.js'

const emit = defineEmits(['close', 'bookingConfirmed'])
const bridgeProps = inject('bridgeProps', reactive({}))

const isOpen = computed(() => Boolean(bridgeProps.isOpen))

const selectedServiceIds = ref(['pdi'])
const selectedAddons = ref([])
const carBrand = ref('Hyundai')
const carModel = ref('Creta')
const fuelType = ref('Petrol')
const regNumber = ref('')
const visitMode = ref('workshop')
const claimMode = ref('self')
const preferredDate = ref(new Date(Date.now() + 86400000).toISOString().split('T')[0])
const preferredSlot = ref('11:30 AM')
const customerName = ref('')
const customerPhone = ref('')
const notes = ref('')
const confirmedBooking = ref(null)
const formError = ref('')
const isSubmitting = ref(false)
const cloudSaved = ref(false)

const timeSlots = [
  { time: '09:30 AM', status: 'Available' },
  { time: '11:30 AM', status: 'Fast Bay' },
  { time: '02:00 PM', status: 'Available' },
  { time: '04:30 PM', status: '2 Slots Left' },
  { time: '06:00 PM', status: 'Express' }
]

const fuelTypes = ['Petrol', 'Diesel', 'CNG', 'EV / Hybrid']

const availableModels = computed(() => {
  return POPULAR_MODELS_BY_BRAND[carBrand.value] || ['Other Model']
})

watch(
  () => [bridgeProps.isOpen, bridgeProps.initialPreset],
  ([open, preset]) => {
    if (!open) return
    confirmedBooking.value = null
    formError.value = ''
    if (preset) {
      if (Array.isArray(preset.serviceIds) && preset.serviceIds.length > 0) {
        selectedServiceIds.value = [...preset.serviceIds]
      }
      if (Array.isArray(preset.addons)) {
        selectedAddons.value = [...preset.addons]
      } else {
        selectedAddons.value = []
      }
      if (preset.brand) carBrand.value = preset.brand
      if (preset.model) carModel.value = preset.model
      if (preset.fuel) fuelType.value = preset.fuel
      if (preset.visitMode) visitMode.value = preset.visitMode
      if (preset.notes) notes.value = preset.notes
    }
  },
  { deep: true }
)

watch(carBrand, (newBrand) => {
  const models = POPULAR_MODELS_BY_BRAND[newBrand] || []
  if (models.length && !models.includes(carModel.value)) {
    carModel.value = models[0]
  }
})

function toggleService(id) {
  const idx = selectedServiceIds.value.indexOf(id)
  if (idx >= 0) {
    if (selectedServiceIds.value.length > 1 || selectedAddons.value.length > 0) {
      selectedServiceIds.value.splice(idx, 1)
    }
  } else {
    selectedServiceIds.value.push(id)
  }
}

function removeAddon(addonId) {
  selectedAddons.value = selectedAddons.value.filter((a) => a.id !== addonId)
}

const selectedServicesList = computed(() =>
  SERVICES.filter((s) => selectedServiceIds.value.includes(s.id))
)

function closeModal() {
  emit('close')
}

async function submitBooking() {
  formError.value = ''
  if (selectedServiceIds.value.length === 0 && selectedAddons.value.length === 0) {
    formError.value = 'Please select at least one service or upgrade option.'
    return
  }
  if (!customerName.value.trim()) {
    formError.value = 'Please enter your name so our advisor can greet you.'
    return
  }
  const cleanPhone = customerPhone.value.replace(/\D/g, '')
  if (cleanPhone.length < 10) {
    formError.value = 'Please enter a valid 10-digit mobile number.'
    return
  }

  isSubmitting.value = true
  cloudSaved.value = false

  const bookingId = 'VM-' + Math.floor(100000 + Math.random() * 900000)
  const bookingRecord = {
    id: bookingId,
    createdAt: new Date().toISOString(),
    customerName: customerName.value.trim(),
    customerPhone: cleanPhone.slice(-10),
    carBrand: carBrand.value,
    carModel: carModel.value || 'Standard',
    fuelType: fuelType.value,
    regNumber: regNumber.value.trim().toUpperCase(),
    visitMode: visitMode.value,
    claimMode: claimMode.value,
    preferredDate: preferredDate.value,
    preferredSlot: preferredSlot.value,
    services: selectedServicesList.value.map((s) => ({ id: s.id, name: s.name })),
    addons: selectedAddons.value.map((a) => ({ id: a.id, name: a.name })),
    notes: notes.value.trim(),
    source: 'booking_modal'
  }

  try {
    await saveServiceInquiry(bookingRecord)
    cloudSaved.value = true
  } catch (err) {
    console.error('Supabase save error:', err)
    formError.value =
      'Could not save your enquiry right now. Please check your connection or call +91 ' +
      BUSINESS_INFO.phonePrimary +
      '.'
    isSubmitting.value = false
    return
  }

  isSubmitting.value = false
  confirmedBooking.value = bookingRecord
  emit('bookingConfirmed', bookingRecord)
}

const whatsappBookingUrl = computed(() => {
  if (!confirmedBooking.value) return '#'
  const b = confirmedBooking.value
  const serviceNames = [
    ...b.services.map((s) => `• ${s.name}`),
    ...b.addons.map((a) => `• ${a.name}`)
  ].join('\n')

  const message =
    `Hello VM Automobile (Bikaner),\n` +
    `Service Enquiry / Booking Ref: *${b.id}*\n\n` +
    `*Customer:* ${b.customerName} (${b.customerPhone})\n` +
    `*Vehicle:* ${b.carBrand} ${b.carModel} (${b.fuelType})${b.regNumber ? ' - ' + b.regNumber : ''}\n` +
    `*Visit Mode:* ${b.visitMode === 'pickup' ? 'Free Doorstep Pickup & Drop' : 'Workshop Visit (Jaipur Road)'}\n` +
    `*Work Mode:* ${b.claimMode === 'insurance' ? 'Motor Insurance Claim (Claim Assistance Needed)' : 'Direct / Self-Pay Enquiry'}\n` +
    `*Date & Slot:* ${b.preferredDate} at ${b.preferredSlot}\n\n` +
    `*Requested Services:*\n${serviceNames}\n\n` +
    `*Pricing:* Please share quote on enquiry.\n` +
    (b.notes ? `*Notes:* ${b.notes}\n` : '') +
    `\nPlease confirm my workshop slot & estimate.`

  return `https://wa.me/91${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(message)}`
})

const mailtoBookingUrl = computed(() => {
  if (!confirmedBooking.value) return '#'
  const b = confirmedBooking.value
  const subject = `Service Enquiry ${b.id} - ${b.carBrand} ${b.carModel} (${b.customerName})`
  const body =
    `Enquiry ID: ${b.id}\n` +
    `Name: ${b.customerName}\n` +
    `Phone: ${b.customerPhone}\n` +
    `Car: ${b.carBrand} ${b.carModel} (${b.fuelType})\n` +
    `Date & Time: ${b.preferredDate} at ${b.preferredSlot}\n` +
    `Mode: ${b.visitMode === 'pickup' ? 'Pickup & Drop' : 'Workshop Visit'}\n` +
    `Services: ${b.services.map((s) => s.name).join(', ')}\n` +
    `Quote: Requested on Enquiry`
  return `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 backdrop-blur-xs dark:bg-black/75 sm:items-center sm:p-4"
      @click.self="closeModal"
    >
      <div
        class="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl dark:border dark:border-slate-800 dark:bg-slate-900 sm:rounded-3xl"
      >
        <!-- Top Header -->
        <div class="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-5 py-4 dark:border-slate-800 dark:bg-slate-950/70 sm:px-7">
          <div>
            <div class="flex items-center gap-2">
              <span class="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                Vue 3 Service Enquiry &amp; Slot Reservation
              </span>
              <span class="text-xs text-slate-500 dark:text-slate-400">Jaipur Road, Bikaner</span>
            </div>
            <h3 class="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
              {{ confirmedBooking ? 'Enquiry & Slot Reserved!' : 'Service Enquiry & Workshop Reservation' }}
            </h3>
          </div>
          <button
            type="button"
            @click="closeModal"
            class="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
            aria-label="Close booking modal"
          >
            ✕
          </button>
        </div>

        <!-- Confirmed State -->
        <div v-if="confirmedBooking" class="overflow-y-auto p-6 sm:p-8">
          <div class="mx-auto max-w-xl text-center">
            <div class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-3xl text-emerald-600 ring-1 ring-emerald-200 dark:bg-emerald-950 dark:text-emerald-400 dark:ring-emerald-800">
              ✓
            </div>
            <p class="text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              {{ cloudSaved ? 'Saved to Workshop System & Slot Logged' : 'Enquiry & Slot Logged' }}
            </p>
            <h4 class="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
              Reference ID: {{ confirmedBooking.id }}
            </h4>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Thank you, <strong>{{ confirmedBooking.customerName }}</strong>! Your service enquiry for
              <strong>{{ confirmedBooking.carBrand }} {{ confirmedBooking.carModel }}</strong> is scheduled for
              <strong>{{ confirmedBooking.preferredDate }}</strong> at <strong>{{ confirmedBooking.preferredSlot }}</strong>.
            </p>

            <div class="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left text-sm dark:border-slate-800 dark:bg-slate-800/60">
              <div class="flex items-center justify-between border-b border-slate-200 pb-2.5 dark:border-slate-700">
                <span class="font-medium text-slate-600 dark:text-slate-400">Workshop Location</span>
                <span class="text-right font-semibold text-slate-900 dark:text-white">{{ BUSINESS_INFO.shortAddress }}</span>
              </div>
              <div class="mt-2.5 space-y-1.5">
                <div
                  v-for="srv in confirmedBooking.services"
                  :key="srv.id"
                  class="flex items-center justify-between text-slate-700 dark:text-slate-200"
                >
                  <span>{{ srv.name }}</span>
                  <span class="rounded bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">On Enquiry</span>
                </div>
                <div
                  v-for="addon in confirmedBooking.addons"
                  :key="addon.id"
                  class="flex items-center justify-between text-slate-700 dark:text-slate-200"
                >
                  <span>+ {{ addon.name }}</span>
                  <span class="rounded bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">On Enquiry</span>
                </div>
              </div>
              <div class="mt-3 flex items-center justify-between border-t border-slate-200 pt-2.5 text-sm font-bold text-slate-900 dark:border-slate-700 dark:text-white">
                <span>Pricing &amp; Estimate</span>
                <span class="text-blue-600 dark:text-blue-400">Shared on Enquiry</span>
              </div>
            </div>

            <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                :href="whatsappBookingUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                Send Enquiry on WhatsApp ({{ BUSINESS_INFO.whatsapp }})
              </a>
              <a
                :href="mailtoBookingUrl"
                class="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Email Copy
              </a>
            </div>
            <button
              type="button"
              @click="closeModal"
              class="mt-4 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              Return to VM Automobile
            </button>
          </div>
        </div>

        <!-- Form Body -->
        <div v-else class="grid flex-1 overflow-y-auto lg:grid-cols-12">
          <!-- Left 7 Cols: Services + Vehicle + Schedule -->
          <div class="space-y-6 p-5 sm:p-7 lg:col-span-7">
            <!-- Step 1: Services -->
            <div>
              <label class="mb-2.5 block text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                1. Select Required Services
              </label>
              <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  v-for="srv in SERVICES"
                  :key="srv.id"
                  type="button"
                  @click="toggleService(srv.id)"
                  :class="[
                    'flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition',
                    selectedServiceIds.includes(srv.id)
                      ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600 dark:bg-blue-950/40'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:border-slate-600'
                  ]"
                >
                  <div class="min-w-0 pr-2">
                    <div class="truncate text-sm font-semibold text-slate-900 dark:text-white">{{ srv.shortName }}</div>
                    <div class="text-xs text-slate-500 dark:text-slate-400">{{ srv.duration }}</div>
                  </div>
                  <div class="shrink-0 text-right">
                    <div class="text-[11px] font-bold text-blue-600 dark:text-blue-400">Enquiry</div>
                    <div
                      class="mt-0.5 inline-block h-4 w-4 rounded-full text-center text-[10px] leading-4 font-bold"
                      :class="
                        selectedServiceIds.includes(srv.id)
                          ? 'bg-blue-600 text-white'
                          : 'border border-slate-300 text-transparent dark:border-slate-600'
                      "
                    >
                      ✓
                    </div>
                  </div>
                </button>
              </div>
            </div>

            <!-- Selected Upgrade Addons -->
            <div v-if="selectedAddons.length > 0" class="rounded-2xl border border-blue-200 bg-blue-50/50 p-3.5 dark:border-blue-800 dark:bg-blue-950/40">
              <div class="mb-2 flex items-center justify-between">
                <span class="text-xs font-bold text-blue-800 uppercase dark:text-blue-300">Custom Upgrade Add-ons</span>
                <span class="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-semibold text-blue-700 dark:bg-blue-900 dark:text-blue-200">
                  Quote on Enquiry
                </span>
              </div>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="addon in selectedAddons"
                  :key="addon.id"
                  class="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-slate-800 shadow-2xs ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700"
                >
                  {{ addon.name }}
                  <button type="button" @click="removeAddon(addon.id)" class="text-slate-400 hover:text-red-600">×</button>
                </span>
              </div>
            </div>

            <!-- Step 2: Vehicle Details -->
            <div>
              <label class="mb-2.5 block text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                2. Your Vehicle Details
              </label>
              <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <span class="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">Brand</span>
                  <select
                    v-model="carBrand"
                    class="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <option v-for="b in CAR_BRANDS" :key="b.name" :value="b.name">{{ b.name }}</option>
                  </select>
                </div>
                <div>
                  <span class="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">Model</span>
                  <select
                    v-model="carModel"
                    class="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <option v-for="m in availableModels" :key="m" :value="m">{{ m }}</option>
                    <option value="Other Model">Other Model</option>
                  </select>
                </div>
                <div>
                  <span class="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">Fuel Type</span>
                  <select
                    v-model="fuelType"
                    class="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <option v-for="f in fuelTypes" :key="f" :value="f">{{ f }}</option>
                  </select>
                </div>
              </div>
              <div class="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  v-model="regNumber"
                  type="text"
                  placeholder="Vehicle Reg. No (e.g. RJ 07 CA 1962) - Optional"
                  class="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                <div class="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                  <button
                    type="button"
                    @click="visitMode = 'workshop'"
                    :class="[
                      'rounded-lg py-2 text-xs font-semibold transition',
                      visitMode === 'workshop'
                        ? 'bg-white text-blue-600 shadow-xs dark:bg-slate-700 dark:text-blue-300'
                        : 'text-slate-600 dark:text-slate-300'
                    ]"
                  >
                    Workshop Visit
                  </button>
                  <button
                    type="button"
                    @click="visitMode = 'pickup'"
                    :class="[
                      'rounded-lg py-2 text-xs font-semibold transition',
                      visitMode === 'pickup'
                        ? 'bg-white text-blue-600 shadow-xs dark:bg-slate-700 dark:text-blue-300'
                        : 'text-slate-600 dark:text-slate-300'
                    ]"
                  >
                    Pickup &amp; Drop
                  </button>
                </div>
              </div>

              <!-- Insurance Claim Support Toggle -->
              <div class="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                <button
                  type="button"
                  @click="claimMode = 'self'"
                  :class="[
                    'rounded-lg py-2 text-xs font-semibold transition',
                    claimMode === 'self'
                      ? 'bg-white text-blue-600 shadow-xs dark:bg-slate-700 dark:text-blue-300'
                      : 'text-slate-600 dark:text-slate-300'
                  ]"
                >
                  Standard Service Enquiry
                </button>
                <button
                  type="button"
                  @click="claimMode = 'insurance'"
                  :class="[
                    'rounded-lg py-2 text-xs font-semibold transition',
                    claimMode === 'insurance'
                      ? 'bg-white text-emerald-700 shadow-xs dark:bg-slate-700 dark:text-emerald-300'
                      : 'text-slate-600 dark:text-slate-300'
                  ]"
                >
                  Through Insurance Claim
                </button>
              </div>
              <p v-if="claimMode === 'insurance'" class="mt-2 rounded-xl bg-emerald-50 px-3 py-2 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                Insurance Claim Support: We assist with estimates, surveyor inspection &amp; paperwork so your claim passes easily.
              </p>
            </div>

            <!-- Step 3: Date & Slot -->
            <div>
              <label class="mb-2.5 block text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                3. Preferred Date &amp; Time Slot
              </label>
              <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input
                  v-model="preferredDate"
                  type="date"
                  class="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-800 outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                <div class="flex flex-wrap gap-1.5 sm:col-span-2">
                  <button
                    v-for="slot in timeSlots"
                    :key="slot.time"
                    type="button"
                    @click="preferredSlot = slot.time"
                    :class="[
                      'rounded-xl border px-3 py-2 text-xs font-semibold transition',
                      preferredSlot === slot.time
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500'
                    ]"
                  >
                    {{ slot.time }}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Right 5 Cols: Customer Info + Enquiry Summary -->
          <div class="flex flex-col justify-between border-t border-slate-100 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/60 sm:p-7 lg:col-span-5 lg:border-t-0 lg:border-l">
            <div class="space-y-4">
              <div>
                <h4 class="font-display text-base font-bold text-slate-900 dark:text-white">4. Contact &amp; Enquiry Summary</h4>
                <p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Our workshop advisor will inspect and share an upfront quote.
                </p>
              </div>

              <div class="space-y-3">
                <input
                  v-model="customerName"
                  type="text"
                  placeholder="Your Full Name *"
                  class="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                <input
                  v-model="customerPhone"
                  type="tel"
                  placeholder="Mobile / WhatsApp Number (10 digits) *"
                  class="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                <textarea
                  v-model="notes"
                  rows="2"
                  placeholder="Any specific concern? (e.g. engine knock, vintage rebuild, ceramic coat...)"
                  class="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>

              <div class="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div class="mb-2 text-xs font-bold tracking-wider text-slate-400 uppercase">
                  Selected Services
                </div>
                <div class="max-h-36 space-y-1.5 overflow-y-auto pr-1 text-xs">
                  <div
                    v-for="srv in selectedServicesList"
                    :key="srv.id"
                    class="flex items-center justify-between text-slate-700 dark:text-slate-200"
                  >
                    <span class="truncate pr-2">{{ srv.name }}</span>
                    <span class="shrink-0 font-semibold text-blue-600 dark:text-blue-400">Enquiry</span>
                  </div>
                  <div
                    v-for="addon in selectedAddons"
                    :key="addon.id"
                    class="flex items-center justify-between text-slate-700 dark:text-slate-200"
                  >
                    <span class="truncate pr-2">+ {{ addon.name }}</span>
                    <span class="shrink-0 font-semibold text-blue-600 dark:text-blue-400">Enquiry</span>
                  </div>
                </div>
                <div class="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                  <div>
                    <div class="text-xs text-slate-500 dark:text-slate-400">Pricing</div>
                    <div class="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                      {{ visitMode === 'pickup' ? 'Free Bikaner Pickup Included' : 'Jaipur Road Priority Bay' }}
                    </div>
                  </div>
                  <div class="font-display text-lg font-extrabold text-blue-600 dark:text-blue-400">
                    Quote on Enquiry
                  </div>
                </div>
              </div>

              <p v-if="formError" class="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600 dark:bg-red-950/60 dark:text-red-300">
                {{ formError }}
              </p>
            </div>

            <div class="mt-5 space-y-2.5">
              <button
                type="button"
                :disabled="isSubmitting"
                @click="submitBooking"
                class="w-full rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {{ isSubmitting ? 'Saving Enquiry...' : 'Submit Enquiry & Reserve Slot →' }}
              </button>
              <div class="flex items-center justify-center gap-4 text-[11px] text-slate-500 dark:text-slate-400">
                <span>Call: {{ BUSINESS_INFO.phonePrimary }}</span>
                <span>•</span>
                <span>Alt: {{ BUSINESS_INFO.phoneSecondary }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
