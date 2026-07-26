export interface EnquiryFormData {
  productId?: string;
  productName?: string;
  category?: string;
  price?: number;
  fabric?: string;
  fullName: string;
  phone: string;
  notes: string;
  email?: string;
  preferredContact?: 'phone' | 'whatsapp' | 'email';
}

export type TailoringServiceOption =
  | 'Express Shirt'
  | 'Wedding Suit'
  | 'Traditional Silk Dhoti/Kurta'
  | 'Custom Blouse';

export type PreferredFitOption = 'Slim' | 'Regular' | 'Comfort';

export type FabricSourceOption = 'Store Fabric' | 'Own Fabric';

export interface TailoringFormData {
  fullName: string;
  phone: string;
  email: string;
  tailoringService: TailoringServiceOption;
  preferredFit: PreferredFitOption;
  fabricSource: FabricSourceOption;
  preferredDateTime: string;
  specialNotes?: string;
}

export type ContactCategoryOption =
  | 'General'
  | 'Tailoring'
  | 'Bulk Order'
  | 'Showroom Visit';

export interface ContactFormData {
  name: string;
  contactInfo: string; // Phone or Email
  category: ContactCategoryOption;
  message: string;
}
