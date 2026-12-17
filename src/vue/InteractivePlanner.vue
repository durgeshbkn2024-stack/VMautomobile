<script setup>
import { computed, ref } from 'vue'
import { PDI_CHECKLIST_ITEMS, UPGRADE_ADDONS } from '../data/businessData.js'

const emit = defineEmits(['bookPackage'])

const activeTab = ref('upgrades')
const checkedPdi = ref(PDI_CHECKLIST_ITEMS.map((i) => i.id))
const selectedUpgradeIds = ref(['napa-seat', 'mats-7d'])
const activeCategory = ref('All')

const categories = ['All', 'Infotainment', 'Safety', 'Lighting', 'Interior', 'Audio & Comfort', 'Detailing']

const filteredAddons = computed(() => {
  if (activeCategory.value === 'All') return UPGRADE_ADDONS
  return UPGRADE_ADDONS.filter((a) => a.category === activeCategory.value)
})

const selectedAddons = computed(() =>
  UPGRADE_ADDONS.filter((a) => selectedUpgradeIds.value.includes(a.id))
)

function toggleUpgrade(id) {
  const idx = selectedUpgradeIds.value.indexOf(id)
  if (idx >= 0) {
    selectedUpgradeIds.value.splice(idx, 1)
  } else {
    selectedUpgradeIds.value.push(id)
  }
}

function togglePdiItem(id) {
  const idx = checkedPdi.value.indexOf(id)
  if (idx >= 0) checkedPdi.value.splice(idx, 1)
  else checkedPdi.value.push(id)
}

function bookCustomBundle() {
  emit('bookPackage', {
    serviceIds: ['custom-upgrades'],
    addons: selectedAddons.value,
    notes: `Custom Upgrade Enquiry (${selectedAddons.value.length} items selected)`
  })
}

function bookPdiNow() {
  emit('bookPackage', {
    serviceIds: ['pdi'],
    addons: [],
    notes: `60-Point Pre-Delivery Inspection Enquiry (${checkedPdi.value.length} priority checks selected)`
  })
}
</script>

<template>
  <div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-8">
    <div class="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 dark:border-slate-800 md:flex-row md:items-center">
      <div>
        <div class="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/80 dark:text-blue-300">
          <span>Interactive Studio Planner</span>
          <span class="rounded bg-blue-600 px-1.5 py-0.5 text-[10px] text-white">Vue.js</span>
        </div>
        <h3 class="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          Build Your Upgrade Pack or Preview Our 60-Point PDI
        </h3>
        <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Shortlist seat covers, Android infotainment &amp; detailing — or preview what we inspect before you buy a new car.
        </p>
      </div>

      <!-- Mode Switcher -->
      <div class="grid w-full grid-cols-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800 sm:inline-flex sm:w-auto sm:shrink-0">
        <button
          type="button"
          @click="activeTab = 'upgrades'"
          :class="[
            'rounded-xl px-3 py-2.5 text-center text-xs font-bold transition sm:px-4 sm:text-sm',
            activeTab === 'upgrades'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
          ]"
        >
          Custom Upgrades
        </button>
        <button
          type="button"
          @click="activeTab = 'pdi'"
          :class="[
            'rounded-xl px-3 py-2.5 text-center text-xs font-bold transition sm:px-4 sm:text-sm',
            activeTab === 'pdi'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
          ]"
        >
          60-Point PDI Audit
        </button>
      </div>
    </div>

    <!-- TAB 1: CUSTOM UPGRADES & SEAT COVERS CONFIGURATOR -->
    <div v-if="activeTab === 'upgrades'" class="mt-6 grid gap-6 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-8">
        <div class="no-scrollbar mb-4 flex gap-2 overflow-x-auto pb-1">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            @click="activeCategory = cat"
            :class="[
              'shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition',
              activeCategory === cat
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-500'
            ]"
          >
            {{ cat }}
          </button>
        </div>

        <div class="grid gap-3 sm:grid-cols-2">
          <button
            v-for="item in filteredAddons"
            :key="item.id"
            type="button"
            @click="toggleUpgrade(item.id)"
            :class="[
              'group flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition',
              selectedUpgradeIds.includes(item.id)
                ? 'border-blue-600 bg-blue-50/60 ring-1 ring-blue-600 dark:bg-blue-950/40'
                : 'border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50/60 dark:border-slate-800 dark:bg-slate-800/60 dark:hover:border-blue-500/60 dark:hover:bg-slate-800'
            ]"
          >
            <div>
              <span class="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold tracking-wide text-slate-600 uppercase dark:bg-slate-700 dark:text-slate-300">
                {{ item.category }}
              </span>
              <h4 class="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">{{ item.name }}</h4>
              <div class="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
                <span>{{ item.tag }}</span>
                <span class="text-slate-300 dark:text-slate-600">•</span>
                <span>Enquiry</span>
              </div>
            </div>
            <div
              :class="[
                'mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold transition',
                selectedUpgradeIds.includes(item.id)
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-300 bg-white text-slate-400 group-hover:border-blue-400 dark:border-slate-600 dark:bg-slate-900'
              ]"
            >
              {{ selectedUpgradeIds.includes(item.id) ? '✓' : '+' }}
            </div>
          </button>
        </div>
      </div>

      <!-- Summary Panel -->
      <div class="flex min-w-0 flex-col justify-between rounded-2xl bg-gradient-to-br from-[#1652E8] to-[#0E3BB0] p-6 text-white lg:col-span-4">
        <div>
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold tracking-wider text-blue-100 uppercase">Your Custom Build</span>
            <span class="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-bold">
              {{ selectedAddons.length }} Selected
            </span>
          </div>
          <h4 class="mt-2 font-display text-xl font-bold">Custom Upgrade Enquiry</h4>
          <p class="mt-1 text-xs text-blue-100">
            Select your preferred upgrades &amp; accessories to receive a tailored workshop quote for your exact car model.
          </p>

          <div class="mt-5 space-y-2 border-t border-white/15 pt-4 text-xs">
            <div v-if="selectedAddons.length === 0" class="text-blue-100 italic">
              Pick upgrades from the left to build your enquiry list.
            </div>
            <div
              v-for="sel in selectedAddons"
              :key="sel.id"
              class="flex items-center justify-between gap-2 text-blue-50"
            >
              <span class="truncate">• {{ sel.name }}</span>
              <span class="shrink-0 rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold">Enquiry</span>
            </div>
          </div>
        </div>

        <div class="mt-6 border-t border-white/15 pt-4">
          <div class="flex items-baseline justify-between">
            <span class="text-xs text-blue-100">Pricing</span>
            <span class="font-display text-lg font-extrabold">Quote on Enquiry</span>
          </div>
          <button
            type="button"
            :disabled="selectedAddons.length === 0"
            @click="bookCustomBundle"
            class="mt-4 w-full rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 shadow-lg transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Send Upgrade Enquiry →
          </button>
        </div>
      </div>
    </div>

    <!-- TAB 2: 60-POINT PDI CHECKLIST -->
    <div v-else class="mt-6 grid gap-6 lg:grid-cols-12">
      <div class="grid gap-3 sm:grid-cols-2 lg:col-span-8">
        <button
          v-for="check in PDI_CHECKLIST_ITEMS"
          :key="check.id"
          type="button"
          @click="togglePdiItem(check.id)"
          :class="[
            'flex items-start gap-3 rounded-2xl border p-4 text-left transition',
            checkedPdi.includes(check.id)
              ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/35'
              : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-800/60'
          ]"
        >
          <span
            :class="[
              'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-xs font-bold',
              checkedPdi.includes(check.id) ? 'bg-blue-600 text-white' : 'border border-slate-300 text-transparent dark:border-slate-600'
            ]"
          >
            ✓
          </span>
          <div>
            <div class="text-sm font-semibold text-slate-900 dark:text-white">{{ check.label }}</div>
            <span
              v-if="check.critical"
              class="mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950/80 dark:text-amber-300"
            >
              Critical Dealership Check
            </span>
          </div>
        </button>
      </div>

      <div class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-800/60 lg:col-span-4">
        <div>
          <span class="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            New Car or Unsure About Your Current Car?
          </span>
          <h4 class="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
            Know Your Car&apos;s Exact Health Before Spending
          </h4>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Our certified engineer inspects your car at our Jaipur Road lift &amp; diagnostic bay (or dealership yard) with paint gauges, OBD-II scanners &amp; underbody checks.
          </p>
          <div class="mt-4 rounded-xl bg-white p-3.5 text-xs text-slate-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700">
            <div class="flex justify-between font-semibold">
              <span>Selected Audit Modules:</span>
              <span class="text-blue-600 dark:text-blue-400">{{ checkedPdi.length }} / {{ PDI_CHECKLIST_ITEMS.length }}</span>
            </div>
            <div class="mt-1 text-slate-500 dark:text-slate-400">Includes digital WhatsApp PDF report &amp; photos.</div>
          </div>
        </div>
        <div class="mt-6">
          <div class="mb-3 flex items-baseline justify-between">
            <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">PDI Inspection Fee</span>
            <span class="font-display text-lg font-extrabold text-blue-600 dark:text-blue-400">On Enquiry</span>
          </div>
          <button
            type="button"
            @click="bookPdiNow"
            class="w-full rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700"
          >
            Enquire &amp; Book PDI →
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
