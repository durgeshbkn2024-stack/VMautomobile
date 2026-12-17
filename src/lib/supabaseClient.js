import { createClient } from '@supabase/supabase-js'

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://zwgddyyoakzxkpuaswmp.supabase.co'
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_jciEhHPjl4dZh319sCrEgg_wFKMYFVz'

export const supabase = createClient(supabaseUrl, supabaseKey)

/**
 * Inserts a customer service booking / enquiry into public.service_inquiries.
 */
export async function saveServiceInquiry(record) {
  const payload = {
    reference_code: record.id,
    customer_name: record.customerName,
    customer_phone: record.customerPhone,
    car_brand: record.carBrand || 'Not Specified',
    car_model: record.carModel || 'Standard',
    fuel_type: record.fuelType || 'Petrol',
    reg_number: record.regNumber || null,
    visit_mode: record.visitMode || 'workshop',
    claim_mode: record.claimMode || 'self',
    preferred_date: record.preferredDate,
    preferred_slot: record.preferredSlot || 'Flexible',
    services: record.services || [],
    addons: record.addons || [],
    notes: record.notes || null,
    status: 'pending',
    source: record.source || 'booking_modal'
  }

  const { error } = await supabase.from('service_inquiries').insert([payload])
  if (error) {
    throw error
  }
  return payload
}
