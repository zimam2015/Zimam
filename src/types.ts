export type CategorySlug =
  | 'cctv-camera-models'
  | '4g-camera-models'
  | 'wifi-camera-models'
  | 'dvr-nvr-systems'
  | 'cctv-installation-services'
  | 'cctv-accessories'
  | 'phone-accessories'
  | 'mobile-phones'
  | 'gem-tools';

export type AvailabilityStatus =
  | 'In Stock'
  | 'Low Stock'
  | 'Pre-Order'
  | 'Out of Stock'
  | 'Available for Booking';

export interface CategoryMeta {
  slug: CategorySlug;
  title: string;
  shortTitle: string;
  subtitle: string;
  coverImage: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategorySlug;
  sku: string;
  priceLkr: number;
  availability: AvailabilityStatus;
  shortDescription: string;
  fullDescription: string;
  specs: string[];
  imageUrl: string;
  warranty: string;
  featured: boolean;
  isPublished: boolean;
  isCloudSynced?: boolean;
}

export interface EnquiryRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'contacted' | 'resolved';
  createdAtLabel: string;
}
