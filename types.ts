
export enum UserRole {
  ADMIN = 'ADMIN',
  VENDOR = 'VENDOR',
  CUSTOMER = 'CUSTOMER'
}

export enum OrderStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED'
}

export enum PaymentMethodType {
  MANUAL = 'MANUAL',
  GATEWAY = 'GATEWAY',
  BANK = 'BANK'
}

export interface PaymentGateway {
  id: string;
  name: string;
  type: PaymentMethodType;
  logo: string;
  accountNumber?: string;
  instructions?: string;
  sslStoreId?: string;
  sslStorePassword?: string;
  isActive: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  role: UserRole;
  avatar?: string;
  password?: string;
  createdAt?: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  gallery?: string[];
  vendorId: string;
  type: 'DIGITAL_PRODUCT' | 'PHYSICAL_PRODUCT';
  downloadUrl?: string;
  rating?: number;
  reviewCount?: number;
  latestReview?: string;
  reviewerImage?: string;
  isTrending?: boolean;
  isFeatured?: boolean;
}

export interface Order {
  id: string;
  customerId: string;
  productId: string;
  amount: number;
  status: OrderStatus;
  paymentMethodId: string;
  paymentMethodName: string;
  transactionId: string;
  createdAt: string;
  productName: string;
  customerName?: string;
  customerPhone?: string;
  customerAddress?: string;
  courierName?: string;
  courierTrackingId?: string;
  ipAddress?: string;
  shippingCost?: number;
}

export interface SectionBlock {
  id: string;
  type: 'title' | 'text' | 'image' | 'button';
  content: string;
  link?: string;
  style?: {
    opacity?: number;
    fontSize?: string;
    textAlign?: 'left' | 'center' | 'right';
    marginTop?: string;
  };
}

export interface ReviewItem {
  id: string;
  name: string;
  comment: string;
  rating: number;
  avatar: string;
}

export interface HomeSection {
  id: string;
  type: 'hero' | 'categories' | 'trending' | 'offer' | 'all' | 'custom_blocks' | 'reviews';
  title?: string;
  subtitle?: string;
  image?: string;
  imageOpacity?: number;
  blocks?: SectionBlock[];
  reviews?: ReviewItem[];
  buttonText?: string;
  buttonLink?: string;
}

export interface Courier {
  id: string;
  name: string;
  apiKey?: string;
  apiSecret?: string;
  isActive: boolean;
}

export interface ShippingArea {
  id: string;
  name: string;
  cost: number;
}

export interface SEOData {
  title: string;
  description: string;
  keywords: string;
  faviconUrl: string;
}

export interface SiteSettings {
  siteName: string;
  logoUrl?: string;
  primaryColorFrom: string;
  primaryColorTo: string;
  productsSectionTitle: string;
  footerIntro: string;
  whatsappNumber: string;
  location: string;
  email: string;
  facebookUrl: string;
  socialMedia: { platform: string; url: string; icon: string }[];
  
  seo: SEOData;
  couriers: Courier[];
  shippingAreas: ShippingArea[];
  paymentGateways: PaymentGateway[];
  
  aboutTitle: string;
  aboutImage?: string;
  aboutContent: string;
  homeSections: HomeSection[];
  showNewsletter: boolean;
  copyrightText: string;
}
