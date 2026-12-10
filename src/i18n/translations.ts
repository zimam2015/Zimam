export interface TranslationPack {
  nav: {
    home: string;
    products: string;
    services: string;
    about: string;
    gallery: string;
    contact: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaCall: string;
  };
  highlights: {
    yearsTitle: string;
    yearsSub: string;
    categoriesTitle: string;
    categoriesSub: string;
    installTitle: string;
    installSub: string;
    warrantyTitle: string;
    warrantySub: string;
  };
  catalog: {
    heading: string;
    subheading: string;
    allCategories: string;
    searchPlaceholder: string;
    viewDetails: string;
    whatsappEnquire: string;
    noResults: string;
    resetFilters: string;
  };
  contact: {
    heading: string;
    subheading: string;
    formTitle: string;
    nameLabel: string;
    phoneLabel: string;
    emailLabel: string;
    subjectLabel: string;
    messageLabel: string;
    submitBtn: string;
    successTitle: string;
    successBody: string;
  };
}

export const EN_COPY: TranslationPack = {
  nav: {
    home: 'Home',
    products: 'Products',
    services: 'Services',
    about: 'About Us',
    gallery: 'Gallery',
    contact: 'Contact',
  },
  hero: {
    kicker: 'Since 2015 · 30, Post Office Road, Badulla, Sri Lanka',
    headline: 'Complete Security Systems, Mobile Phones, Repairs & Gem Tools.',
    subheadline:
      'Authorized dealer for Hikvision, Dahua, EZVIZ, and leading global brands—delivering 4K CCTV, 4G & Wi-Fi cameras, DVR/NVR systems, smartphones, all kinds of mobile phone repairs, and precision gem tools.',
    ctaPrimary: 'Browse 9 Categories',
    ctaSecondary: 'WhatsApp 076 125 4000',
    ctaCall: 'Call Showroom',
  },
  highlights: {
    yearsTitle: '10+ Years',
    yearsSub: 'Serving Badulla & Uva Province since 2015',
    categoriesTitle: 'Top Brands',
    categoriesSub: 'Hikvision, Dahua, EZVIZ, Samsung, Apple & More',
    installTitle: 'CCTV & Phone Repair',
    installSub: 'Pro CCTV installation & all kinds of phone repairs',
    warrantyTitle: 'Genuine Warranty',
    warrantySub: '1 to 2-year local replacement & workshop support',
  },
  catalog: {
    heading: 'Products & Specialized Categories',
    subheading:
      'Explore all nine divisions featuring Hikvision, Dahua, EZVIZ, and other trusted brands—check live availability and enquire instantly.',
    allCategories: 'All 9 Categories',
    searchPlaceholder: 'Search Hikvision, Dahua, EZVIZ, phones, gem tools, or SKU...',
    viewDetails: 'View Details',
    whatsappEnquire: 'WhatsApp',
    noResults: 'No matching products found in this filter.',
    resetFilters: 'Show All Products',
  },
  contact: {
    heading: 'Visit Our Badulla Showroom or Send an Enquiry',
    subheading:
      'Visit us at 30, Post Office Road, Badulla, Sri Lanka, call 076 125 4000 or 077 440 1795, or submit your enquiry below.',
    formTitle: 'Send a Direct Enquiry',
    nameLabel: 'Full Name',
    phoneLabel: 'Phone / WhatsApp Number',
    emailLabel: 'Email Address',
    subjectLabel: 'Product or Service Interest',
    messageLabel: 'Your Message',
    submitBtn: 'Submit Enquiry',
    successTitle: 'Enquiry Received',
    successBody:
      'Thank you. Our Badulla technical & sales team will reach out shortly via phone or email.',
  },
};
