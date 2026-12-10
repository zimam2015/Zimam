export const BUSINESS_INFO = {
  name: 'Eagle Eye CCTV Network',
  shortName: 'Eagle Eye',
  since: '2015',
  domain: 'eagleeyecctvnetwork.lk',
  websiteUrl: 'https://eagleeyecctvnetwork.lk',
  email: 'EagleEyecctvNetwork2015@gmail.com',
  primaryPhoneDisplay: '076 125 4000',
  primaryPhoneRaw: '0761254000',
  primaryPhoneTel: 'tel:+94761254000',
  secondaryPhoneDisplay: '077 440 1795',
  secondaryPhoneRaw: '0774401795',
  secondaryPhoneTel: 'tel:+94774401795',
  whatsappNumberIntl: '94761254000',
  whatsappDisplay: '076 125 4000',
  address: '30, Post Office Road, Badulla, Sri Lanka',
  shortAddress: '30, Post Office Road, Badulla',
  hours: 'Mon – Sat: 8:30 AM – 7:00 PM · Sun: 9:30 AM – 2:30 PM',
  logoUrl: '/assets/aistudio/A26FF847-86AF-4065-AC8E-C8E5E05C8922_65350a36.jpeg',
  heroImage: '/src/assets/images/hero_security_showcase_1796818595141.jpg',
};

export const AUTHORIZED_BRANDS = [
  'Hikvision',
  'Dahua',
  'EZVIZ',
  'Imou',
  'TP-Link Tapo',
  'Apple',
  'Samsung',
  'Xiaomi',
  'Other Leading Brands',
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumberIntl}?text=${encodeURIComponent(message)}`;
}

export function formatLkr(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-LK')}`;
}

export const IMAGE_PRESETS = [
  {
    label: 'CCTV Cameras Studio',
    url: '/src/assets/images/cat_cctv_cameras_1796818595890.jpg',
  },
  {
    label: '4G & Wi-Fi Cameras',
    url: '/src/assets/images/cat_4g_wifi_cameras_1796818596632.jpg',
  },
  {
    label: 'DVR / NVR & Accessories',
    url: '/src/assets/images/cat_dvr_nvr_accessories_1796818596142.jpg',
  },
  {
    label: 'Showroom & Installation',
    url: '/src/assets/images/hero_security_showcase_1796818595141.jpg',
  },
  {
    label: 'Mobile Phones & Accessories',
    url: '/src/assets/images/cat_mobile_phones_accessories_1796818596037.jpg',
  },
  {
    label: 'GEM Tools & Instruments',
    url: '/src/assets/images/cat_gem_tools_installation_1796818596700.jpg',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Roshan Jayawardena',
    role: 'Managing Director',
    organization: 'Uva Highland Tea Traders, Badulla',
    quote:
      'Before upgrading our warehouse, blind spots caused constant stock audit delays. Eagle Eye mapped and installed 16 ColorVu cameras with an NVR in two days, giving us crystal-clear night monitoring from Colombo and Badulla.',
    outcome: '16-channel deployment completed in 48 hours',
  },
  {
    id: 't2',
    name: 'Fathima Rizwan',
    role: 'Proprietor',
    organization: 'Rizwan Gem & Jewellery House, Badulla',
    quote:
      'We needed both high-definition counter surveillance and reliable 10x triplet loupes plus digital calipers. Their showroom on Post Office Road supplied genuine instruments and calibrated our indoor dome cameras on the same visit.',
    outcome: 'Zero counter blind spots and precision grading tools',
  },
  {
    id: 't3',
    name: 'Kasun Bandara',
    role: 'Estate Superintendent',
    organization: 'Passara Timber & Estate Supply',
    quote:
      'Our perimeter gate had no fiber internet or grid power. Their solar 4G SIM PTZ camera has run through heavy Uva monsoon rains for over a year with instant phone alerts.',
    outcome: '12+ months continuous off-grid 4G surveillance',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Badulla Commercial Showroom Display',
    category: 'CCTV Camera Models & DVR/NVR',
    caption: 'Live 4K turret, dome, and bullet camera demonstration wall on Post Office Road, Badulla.',
    imageUrl: '/src/assets/images/hero_security_showcase_1796818595141.jpg',
  },
  {
    id: 'g2',
    title: '4K Dual-Lens & Vandal-Proof Dome Range',
    category: 'CCTV Camera Models',
    caption: 'Weatherproof IP67 housings engineered for Sri Lankan rain, heat, and perimeter coverage.',
    imageUrl: '/src/assets/images/cat_cctv_cameras_1796818595890.jpg',
  },
  {
    id: 'g3',
    title: 'Off-Grid Solar 4G & Smart Wi-Fi Units',
    category: '4G & Wi-Fi Camera Models',
    caption: 'SIM-enabled solar PTZ cameras for estates and compact dual-antenna indoor Wi-Fi cameras.',
    imageUrl: '/src/assets/images/cat_4g_wifi_cameras_1796818596632.jpg',
  },
  {
    id: 'g4',
    title: 'Enterprise NVR Backbones & Shielded Cabling',
    category: 'DVR & NVR Systems · Accessories',
    caption: '8-channel PoE recorders paired with pure copper Cat6 cabling and precision brass BNC fittings.',
    imageUrl: '/src/assets/images/cat_dvr_nvr_accessories_1796818596142.jpg',
  },
  {
    id: 'g5',
    title: 'Authorized Smartphones & Fast-Charge Gear',
    category: 'Mobile Phones & Accessories',
    caption: 'TRCSL-ready smartphones, GaN wall chargers, braided USB-C cables, and wireless audio.',
    imageUrl: '/src/assets/images/cat_mobile_phones_accessories_1796818596037.jpg',
  },
  {
    id: 'g6',
    title: 'Precision Gemological Inspection Instruments',
    category: 'GEM Tools',
    caption: 'Triplet 10x loupes, digital carat micrometers, 365nm UV torches, and parcel tweezers.',
    imageUrl: '/src/assets/images/cat_gem_tools_installation_1796818596700.jpg',
  },
];
