export const BUSINESS_INFO = {
  name: 'VM Automobile',
  tagline: 'Precision Repair, Diagnostics & Custom Upgrades',
  established: 'Since 1962 Heritage Trust',
  address: 'Opp. to Vaishno Dham Mandir, Jaipur Road, Bikaner 334001',
  shortAddress: 'Opp. Vaishno Dham Mandir, Jaipur Rd, Bikaner',
  city: 'Bikaner, Rajasthan',
  pincode: '334001',
  phonePrimary: '8955155370',
  phoneSecondary: '6350352615',
  whatsapp: '8955155370',
  email: 'Vmautomobile1962@gmail.com',
  hours: 'Mon – Sun: 9:00 AM – 8:30 PM',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Vaishno+Dham+Mandir+Jaipur+Road+Bikaner+334001'
};

export const SERVICES = [
  {
    id: 'pdi',
    name: 'Pre-Delivery Inspection',
    shortName: 'PDI Check',
    category: 'Inspection & Diagnostics',
    tagline: '60-Point New & Used Car Audit Before Delivery',
    enquiryLabel: 'Quote on Enquiry',
    duration: '90 Mins',
    highlightTag: 'Digital PDF Report',
    badge: 'Most Popular',
    locationTag: 'Workshop / Dealership Visit',
    image: '/images/service-pdi.jpg',
    description:
      'Complete bumper-to-bumper paint thickness gauge test, OBD-II ECU scan, odometer verification, suspension check, and road test before you take delivery.',
    highlights: [
      'Digital Paint Micrometer Check (Repaint Detection)',
      'Full OBD-II Sensor & Battery Health Scan',
      'Tyres, Brakes, Fluids & Chassis Verification',
      'Instant PDF Inspection Report on WhatsApp'
    ]
  },
  {
    id: 'full-car-checkup',
    name: 'Full Car Diagnostic & Checkup',
    shortName: 'Full Car Checkup',
    category: 'Inspection & Diagnostics',
    tagline: 'Unsure About Your Current Car’s Condition? Full Health Checkup',
    enquiryLabel: 'Quote on Enquiry',
    duration: '90 Mins',
    highlightTag: 'Complete Health Report',
    badge: 'Condition Check',
    locationTag: 'Diagnostic & Lift Bay',
    image: '/images/service-checkup.jpg',
    description:
      'Designed for owners unsure about their current car’s mechanical, electrical, or safety condition. Includes hydraulic lift underbody check, suspension, brakes, engine health, fluid leaks, battery/AC test, and full OBD-II scan with honest priority recommendations.',
    highlights: [
      'Complete Engine, Cooling, Belts & Fluid Leak Check',
      'Hydraulic Lift Underbody, Suspension & Brake Inspection',
      'Multi-Module OBD-II Scan & Battery / Alternator Load Test',
      'Clear Honest Condition Summary & Priority Repair Advice'
    ]
  },
  {
    id: 'engine-repair',
    name: 'Engine Repair & Service',
    shortName: 'Engine Service',
    category: 'Mechanical & Engine',
    tagline: 'Complete Engine Overhaul, Timing, Clutch & Periodic Care',
    enquiryLabel: 'Quote on Enquiry',
    duration: 'Same Day – 48 Hrs',
    highlightTag: 'OEM-Spec Parts',
    badge: 'Core Mechanical',
    locationTag: 'Engine & Gearbox Bay',
    image: '/images/service-engine.jpg',
    description:
      'Precision mechanical repairs covering engine tuning, timing belt & chain replacement, head gasket & cylinder work, clutch & flywheel overhaul, oil & filter service, and cooling systems.',
    highlights: [
      'Complete Periodic Oil, Filters & Spark Plug Service',
      'Timing Belt / Chain & Water Pump Replacement',
      'Clutch Plate, Pressure Plate & Transmission Overhaul',
      'Engine Compression, Misfire & Oil Leak Resolution'
    ]
  },
  {
    id: 'denting',
    name: 'Precision Denting',
    shortName: 'Denting',
    category: 'Body & Paint',
    tagline: 'Hydraulic Pulling & Paintless Dent Removal',
    enquiryLabel: 'Quote on Enquiry',
    duration: 'Same Day – 24 Hrs',
    highlightTag: 'Insurance Claim Ready',
    badge: 'Body Shop',
    locationTag: 'Jaipur Road Bay',
    image: '/images/service-dent-paint.jpg',
    description:
      'Laser-accurate panel realignment, bumper restoration, crease removal, and structural dent pulling using modern stud-welders. Work is also done through motor insurance with smooth claim approval support.',
    highlights: [
      'Paintless Dent Removal (PDR) for Minor Dents',
      'Hydraulic Frame & Fender Straightening',
      'Easy Motor Insurance Claim & Surveyor Support',
      'Zero-Gap Door & Hood Alignment'
    ]
  },
  {
    id: 'painting',
    name: 'Booth Car Painting',
    shortName: 'Painting',
    category: 'Body & Paint',
    tagline: '2K PU & OEM Color-Matched Spray Booth',
    enquiryLabel: 'Quote on Enquiry',
    duration: '24 – 48 Hrs',
    highlightTag: 'Insurance Claim Ready',
    badge: 'OEM Grade',
    locationTag: 'Dust-Free Booth',
    image: '/images/service-dent-paint.jpg',
    description:
      'Computerized spectrophotometer color matching with multi-coat primer, basecoat, and high-gloss 2K clearcoat baked for factory-finish durability. Accepted under all major motor insurance policies.',
    highlights: [
      'Computerized OEM Shade Matching',
      'Dust-Free Heated Paint Booth Finish',
      'Hassle-Free Insurance Claim Paperwork & Approval',
      'Full Body Rubbing, Polishing & Seal'
    ]
  },
  {
    id: 'ac-service',
    name: 'Car AC Service',
    shortName: 'AC Service',
    category: 'Climate & Electrical',
    tagline: 'Built for Bikaner Summers — Peak Cooling',
    enquiryLabel: 'Quote on Enquiry',
    duration: '75 Mins',
    highlightTag: 'Cooling Temp Verified',
    badge: 'Summer Ready',
    locationTag: 'AC Tech Bay',
    image: '/images/service-ac.jpg',
    description:
      'Complete R134a / R1234yf refrigerant recovery, vacuum leak test, compressor oil top-up, condenser foam flush, and cabin cooling vent temperature check.',
    highlights: [
      'Automated Gas Recovery & Exact Weight Refill',
      'Nitrogen Pressure Leak Detection',
      'Cooling Coil & Condenser High-Pressure Wash',
      'Cabin Filter Sanitization & Vent Temp Check'
    ]
  },
  {
    id: 'scanning',
    name: 'Car Scanning & Diagnostics',
    shortName: 'Car Scanning',
    category: 'Inspection & Diagnostics',
    tagline: 'OEM-Level ECU, ABS, Airbag & Sensor Scanning',
    enquiryLabel: 'Quote on Enquiry',
    duration: '45 Mins',
    highlightTag: 'Live Telemetry Report',
    badge: 'Pro Scanner',
    locationTag: 'Diagnostic Lab',
    image: '/images/service-scanning.jpg',
    description:
      'Advanced multi-brand OBD-II diagnostic scanning to pinpoint check-engine lights, ABS/SRS faults, DPF regeneration, injector coding, and battery charging issues.',
    highlights: [
      'Engine, Transmission, ABS & Airbag DTC Read/Clear',
      'Live Sensor Graph & Fuel Trim Analysis',
      'Throttle Body & Steering Angle Calibration',
      'DPF Regeneration & Service Light Reset'
    ]
  },
  {
    id: 'vintage-restoration',
    name: 'Vintage Car Restoration',
    shortName: 'Vintage Restoration',
    category: 'Heritage & Restoration',
    tagline: 'Authentic Classic & Heritage Automobile Rebuilds (Est. 1962)',
    enquiryLabel: 'Quote on Enquiry',
    duration: 'Custom Timeline',
    highlightTag: 'Heritage Craftsmanship',
    badge: 'Est. 1962 Specialty',
    locationTag: 'Restoration Studio',
    image: '/images/service-vintage.jpg',
    description:
      'Dedicated frame-off and mechanical restoration for classic & vintage cars — preserving original character with rust treatment, period engine rebuilds, chrome refinishing, and hand-stitched interiors.',
    highlights: [
      'Bare-Metal Bodywork & Anti-Corrosion Chassis Prep',
      'Period-Correct Carburetor, Ignition & Engine Rebuild',
      'Custom Heritage Upholstery, Chrome & Trim Polishing',
      'Concours-Grade Classic Paint & Wiring Restoration'
    ]
  },
  {
    id: 'detailing',
    name: 'Car Detailing',
    shortName: 'Detailing',
    category: 'Detailing & Care',
    tagline: '9H Ceramic Coating, Paint Correction & Gloss Shield',
    enquiryLabel: 'Quote on Enquiry',
    duration: '4 – 8 Hrs',
    highlightTag: 'Multi-Stage Gloss',
    badge: 'Studio Gloss',
    locationTag: 'Ceramic Studio',
    image: '/images/service-detailing.jpg',
    description:
      'Multi-stage machine paint correction to remove swirl marks and oxidation, finished with hydrophobic 9H ceramic or graphene coating, leather conditioning, and trim revival.',
    highlights: [
      '3-Stage Swirl & Scratch Paint Correction',
      '9H Ceramic / Graphene Hydrophobic Paint Protection',
      'Deep Leather Conditioning & Trim UV Protection',
      'Headlight Clarity Restoration & Alloy Coating'
    ]
  },
  {
    id: 'custom-upgrades',
    name: 'Custom Upgrades',
    shortName: 'Upgrades',
    category: 'Styling & Tech',
    tagline: 'Android Stereos, Projectors, Alloys & Ambient Lighting',
    enquiryLabel: 'Quote on Enquiry',
    duration: '3 – 6 Hrs',
    highlightTag: 'Zero Wire-Cut Fitment',
    badge: 'Custom Studio',
    locationTag: 'Mod Lounge',
    image: '/images/service-upgrades.jpg',
    description:
      'Transform your daily drive with coupler-to-coupler Android head units, 360-degree cameras, Bi-LED projector headlights, damping sheets, and symphony ambient lighting.',
    highlights: [
      'Coupler-to-Coupler Zero Wire-Cut Installation',
      'Wireless CarPlay / Android Auto & 360° Cameras',
      'Bi-LED Projector Headlights & Fog Lamps',
      'Acoustic Door Damping & Audio Amplifier Tuning'
    ]
  },
  {
    id: 'foam-steam-wash',
    name: 'Foam & Steam Wash',
    shortName: 'Foam & Steam',
    category: 'Detailing & Care',
    tagline: 'pH-Neutral Snow Foam & 160°C Steam Sanitization',
    enquiryLabel: 'Quote on Enquiry',
    duration: '60 Mins',
    highlightTag: '160°C Steam Clean',
    badge: 'Express Slot',
    locationTag: 'Detailing Bay',
    image: '/images/service-wash.jpg',
    description:
      'Swirl-free snow foam wash, underbody pressure rinse, alloy wheel iron decontamination, and dry-steam interior sanitization for bacteria-free, desert-dust-free cabins.',
    highlights: [
      'Thick pH-Neutral Snow Foam Exterior Wash',
      '160°C Steam Sanitization for Vents & Upholstery',
      'Underbody Mud & Desert Dust High-Pressure Flush',
      'Dashboard UV Dressing & Tyre Gloss Finish'
    ]
  },
  {
    id: 'accessories-seat-covers',
    name: 'Accessories & Seat Covers',
    shortName: 'Seat Covers',
    category: 'Styling & Tech',
    tagline: 'Bucket-Fit Napa Leatherette Covers & 7D Mats',
    enquiryLabel: 'Quote on Enquiry',
    duration: '2 – 4 Hrs',
    highlightTag: 'Custom Bucket Fit',
    badge: 'Custom Fit',
    locationTag: 'Upholstery Studio',
    image: '/images/service-accessories.jpg',
    description:
      'Precision-stitched custom bucket seat covers (airbag-compatible), 7D floor mats, sun films, rain visors, chrome kits, and genuine interior & exterior accessories.',
    highlights: [
      'Airbag-Safe Custom Bucket Fit Seat Covers',
      'Perforated Sweat-Free Napa & Italian PU Options',
      '7D Waterproof Floor Mats & Boot Organizers',
      'Window Sun-Control Films, Roof Rails & Body Cladding'
    ]
  }
];

export const CAR_BRANDS = [
  { name: 'Maruti Suzuki', code: 'MS', color: '#1D4ED8' },
  { name: 'Hyundai', code: 'HY', color: '#0369A1' },
  { name: 'Tata Motors', code: 'TA', color: '#1E40AF' },
  { name: 'Mahindra', code: 'MH', color: '#DC2626' },
  { name: 'Toyota', code: 'TY', color: '#B91C1C' },
  { name: 'Kia', code: 'KA', color: '#0F172A' },
  { name: 'Honda', code: 'HN', color: '#991B1B' },
  { name: 'Volkswagen', code: 'VW', color: '#1D4ED8' },
  { name: 'Skoda', code: 'SK', color: '#15803D' },
  { name: 'MG Motor', code: 'MG', color: '#B91C1C' },
  { name: 'BMW', code: 'BM', color: '#2563EB' },
  { name: 'Mercedes', code: 'MB', color: '#334155' }
];

export const POPULAR_MODELS_BY_BRAND = {
  'Maruti Suzuki': ['Swift', 'Baleno', 'Brezza', 'Grand Vitara', 'Dzire', 'Ertiga', 'Fronx'],
  Hyundai: ['Creta', 'i20', 'Venue', 'Verna', 'Exter', 'Alcazar'],
  'Tata Motors': ['Nexon', 'Punch', 'Harrier', 'Safari', 'Altroz', 'Tiago'],
  Mahindra: ['Scorpio-N', 'Thar', 'XUV700', 'XUV 3XO', 'Bolero'],
  Toyota: ['Innova Hycross', 'Fortuner', 'Urban Cruiser Hyryder', 'Glanza'],
  Kia: ['Seltos', 'Sonet', 'Carens', 'Syros'],
  Honda: ['City', 'Elevate', 'Amaze'],
  Volkswagen: ['Virtus', 'Taigun', 'Polo'],
  Skoda: ['Slavia', 'Kushaq', 'Kodiaq'],
  'MG Motor': ['Hector', 'Astor', 'Windsor EV'],
  BMW: ['3 Series', '5 Series', 'X1', 'X3'],
  Mercedes: ['C-Class', 'E-Class', 'GLA', 'GLC']
};

export const TRUST_PILLARS = [
  {
    id: 'heritage',
    title: '60+ Years Heritage',
    description: 'Serving Bikaner motorists since 1962 with honest diagnostics and dependable craftsmanship.',
    icon: 'shield'
  },
  {
    id: 'insurance',
    title: 'Easy Insurance Claims',
    description: 'Work is also done through motor insurance — we manage documentation & surveyor steps so claims pass easily.',
    icon: 'badge'
  },
  {
    id: 'genuine',
    title: 'OEM-Grade Parts',
    description: 'Genuine lubricants, factory-matched 2K paints, and precision-fit accessories.',
    icon: 'wrench'
  },
  {
    id: 'pickup',
    title: 'Free Pickup & Drop',
    description: 'Convenient doorstep pickup across Bikaner or comfortable lounge while you wait.',
    icon: 'car'
  },
  {
    id: 'whatsapp',
    title: 'Live Photo Updates',
    description: 'Receive inspection reports and repair progress photos directly on WhatsApp.',
    icon: 'clock'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Navdeep Gwal',
    location: 'Local Guide • 80 Reviews',
    car: 'Skoda Superb',
    service: 'Service, Paint & Sensor Calibration',
    timeAgo: '5 months ago',
    rating: 5,
    quote:
      'Highly impressed! Maine apni Skoda Superb ki complete service, premium paint job aur sensor calibration sab kuch yahin se karvaya hai. Honestly, pure Bikaner mein VW group (Skoda, Volkswagen, Audi) ki cars ki aisi deep technical knowledge aur professional scanning kisi aur ke paas hona namumkin hai. Yahan ke head Er. Vishal ji ka kaam karne ka tareeka kamaal ka hai— wo pehle proper system diagnosis karte hain aur sab samjhane ke baad hi genuine OEM parts ke sath kaam shuru karte hain. Truly the best car workshop in Bikaner for premium and luxury cars. 10/10 recommended.'
  },
  {
    id: 2,
    name: 'Anand Kanwar',
    location: 'Bikaner • Google Review',
    car: 'Roadside Help',
    service: 'Emergency Breakdown Assistance',
    timeAgo: '4 months ago',
    rating: 5,
    quote:
      'Excellent service! I got stuck on the way and called VM Automobiles for help. Vishal Ji immediately came to our assistance along with his colleague. Both of them were extremely supportive, helpful, and professional. They went out of their way to help us when we were in need. Thank you so much, Vishal Ji, and your colleague, for your prompt and excellent service. Highly recommended!'
  },
  {
    id: 3,
    name: 'Subhash Purohit',
    location: '35-Year Customer • Bikaner',
    car: '35+ Years Trust',
    service: 'Transmission, Body, Paint & AC',
    timeAgo: '5 months ago',
    rating: 5,
    quote:
      'Ense me apni gadi 35 saal se service karwa raha hoo ....reasonable rate he...kam tasaly se ..badhiya kam hota he...kam me aaj tak koi sikayat nahi aayi he.'
  },
  {
    id: 4,
    name: 'Jitendra Patel',
    location: 'Bikaner • 5 Reviews',
    car: 'Ford EcoSport',
    service: 'Complete Car Care & Parts',
    timeAgo: '2 months ago',
    rating: 5,
    quote:
      'Recently i got serviced my ecosoprt at vm motors. Parts used are genuine and pricing is satisfactory. they have good knowledge of machines. This duo of father and son is doing great work. must visit place as they have almost all the car care facilities.'
  },
  {
    id: 5,
    name: 'Abhi',
    location: 'Bikaner • 6 Reviews',
    car: 'Google Verified',
    service: 'Diagnostics & Timely Service',
    timeAgo: '5 months ago',
    rating: 5,
    quote:
      'Had a great experience with VM Automobile. The staff was polite, knowledgeable, and transparent throughout the process. They diagnosed the issue quickly and completed the work on time. The quality of service was excellent, and my vehicle is running perfectly now. Highly recommended for anyone looking for reliable and trustworthy automobile service!'
  },
  {
    id: 6,
    name: 'Shekhar Chauhan',
    location: 'Bikaner • Google Review',
    car: 'Body & Spoiler',
    service: 'Spoiler Repair & Service',
    timeAgo: '4 months ago',
    rating: 5,
    quote:
      'Mne apni car ka spoiler yahi se repair karvaya muje inki service best lagi pure bikaner m or inka behavior b.'
  }
];

export const PDI_CHECKLIST_ITEMS = [
  { id: 'paint', label: 'Digital Paint Micrometer Thickness Scan (All 12 Panels)', critical: true },
  { id: 'obd', label: 'OBD-II ECU, ABS, Airbag & Live Sensor Fault Check', critical: true },
  { id: 'vin', label: 'VIN, Chassis, Engine Number & Manufacturing Month Match', critical: true },
  { id: 'glass', label: 'Windshield & Window Glass OEM Date Code Inspection', critical: false },
  { id: 'tyres', label: 'Tyre Manufacturing Week, Tread Depth & Spare Wheel Check', critical: false },
  { id: 'ac-test', label: 'AC Vent Temperature Drop & Blower Noise Test', critical: true },
  { id: 'fluids', label: 'Engine Oil, Coolant, Brake Fluid & Battery Load Test', critical: false },
  { id: 'road-test', label: 'Suspension Knock, Clutch Bite & Wheel Alignment Check', critical: true }
];

export const UPGRADE_ADDONS = [
  { id: 'android-screen', name: '10.1" QLED Wireless CarPlay / Android Auto Unit', tag: 'Coupler-to-Coupler', category: 'Infotainment' },
  { id: 'camera-360', name: '360° Bird-View HD Parking Camera Kit', tag: 'HD Night Vision', category: 'Safety' },
  { id: 'biled-proj', name: 'Bi-LED 130W Projector Headlight Upgrade', tag: 'High-Focus Beam', category: 'Lighting' },
  { id: 'napa-seat', name: 'Custom Bucket-Fit Napa Leather Seat Covers', tag: 'Airbag Compatible', category: 'Interior' },
  { id: 'mats-7d', name: '7D Luxury Waterproof Floor Mats (Full Set)', tag: 'Custom Fit', category: 'Interior' },
  { id: 'damping', name: '4-Door Acoustic Sound & Heat Damping Sheets', tag: '2.2mm Butyl', category: 'Audio & Comfort' },
  { id: 'ambient', name: 'App-Controlled 64-Color Symphony Ambient Lights', tag: 'Zero Wire-Cut', category: 'Lighting' },
  { id: 'ceramic-detail', name: '9H Ceramic Coating + Multi-Stage Paint Detailing', tag: 'Hydrophobic Gloss', category: 'Detailing' }
];
