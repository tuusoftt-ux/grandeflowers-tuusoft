export interface OpeningHour {
  day: string;
  hours: string;
}

export interface Business {
  name: string;
  legalName: string;
  category: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  whatsappMessage: string;
  email: string;
  address: string;
  district: string;
  mapEmbedUrl: string;
  mapUrl: string;
  lat: number;
  lng: number;
  instagram: string;
  rating: number;
  reviewCount: number;
  openingHours: OpeningHour[];
}

export interface Hero {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaPrimary: string;
  ctaPrimaryHref: string;
  ctaSecondary: string;
  ctaSecondaryHref: string;
  image: string;
}

export interface Usp {
  title: string;
  description: string;
}

export interface About {
  title: string;
  paragraphs: string[];
  image: string;
}

export interface DeliveryItem {
  title: string;
  description: string;
}

export interface Delivery {
  title: string;
  subtitle: string;
  intro: string;
  items: DeliveryItem[];
}

export interface Category {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice: number | null;
  shortDescription: string;
  description: string;
  images: string[];
  badge: string | null;
  inStock: boolean;
}

export interface Review {
  name: string;
  date: string;
  rating: number;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteContent {
  business: Business;
  hero: Hero;
  usps: Usp[];
  about: About;
  delivery: Delivery;
  categories: Category[];
  products: Product[];
  reviews: Review[];
  gallery: string[];
  faq: FaqItem[];
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  qty: number;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  addressLine: string;
  district: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  paymentMethod: "kapida" | "havale" | "kart";
  status: "Hazırlanıyor" | "Yolda" | "Teslim Edildi";
  address: string;
}
