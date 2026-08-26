/**
 * Domain types shared across the app.
 * These mirror the shapes the backend API is expected to return.
 */

export interface Category {
  id: string;
  name: string;
  slug: string;
  emoji: string;
  itemCount?: number;
}

export type VendorStatus = "open" | "closed";

export interface OpeningHours {
  day: string;
  opens: string;
  closes: string;
}

export interface Vendor {
  id: string;
  slug: string;
  name: string;
  description: string;
  logoUrl: string;
  coverUrl: string;
  rating: number;
  reviewCount: number;
  categories: string[];
  deliveryTimeMinutes: [number, number];
  deliveryFee: number;
  minimumOrder: number;
  status: VendorStatus;
  campus: string;
  address: string;
  openingHours: OpeningHours[];
}

export interface FoodAddon {
  id: string;
  name: string;
  price: number;
}

export interface Food {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  price: number;
  vendorId: string;
  vendorName: string;
  categoryId: string;
  categoryName: string;
  rating: number;
  reviewCount: number;
  available: boolean;
  popular?: boolean;
  addons?: FoodAddon[];
}

export interface CartItem {
  id: string;
  foodId: string;
  name: string;
  imageUrl: string;
  unitPrice: number;
  quantity: number;
  vendorId: string;
  vendorName: string;
  addons: FoodAddon[];
  specialInstructions?: string;
}

export interface DeliveryLocation {
  id: string;
  label: string;
  campus: string;
  addressLine: string;
  isDefault?: boolean;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  matricNumber?: string;
  role: "student" | "staff" | "vendor" | "admin";
  campus: string;
  deliveryLocations: DeliveryLocation[];
  favoriteVendorIds: string[];
  favoriteFoodIds: string[];
  notifications: {
    orderUpdates: boolean;
    promotions: boolean;
    newVendors: boolean;
  };
}

export type OrderStatus =
  | "placed"
  | "accepted"
  | "preparing"
  | "picked_up"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export interface OrderItem {
  foodId: string;
  name: string;
  imageUrl: string;
  quantity: number;
  unitPrice: number;
  addons: FoodAddon[];
  specialInstructions?: string;
}

export interface OrderStatusEvent {
  status: OrderStatus;
  label: string;
  timestamp: string | null;
}

export type PaymentMethod = "paystack" | "remita" | "cash";
export type PaymentState = "idle" | "processing" | "successful" | "failed";

export interface Order {
  id: string;
  reference: string;
  vendorId: string;
  vendorName: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  serviceFee: number;
  total: number;
  status: OrderStatus;
  timeline: OrderStatusEvent[];
  createdAt: string;
  estimatedDeliveryAt: string;
  deliveryLocation: DeliveryLocation;
  paymentMethod: PaymentMethod;
  paymentState: PaymentState;
  customerName: string;
  customerPhone: string;
  instructions?: string;
}

export interface CreateOrderPayload {
  customerName: string;
  customerPhone: string;
  campus: string;
  deliveryLocation: string;
  instructions?: string;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  serviceFee: number;
  total: number;
}

export interface VendorApplicationPayload {
  businessName: string;
  ownerName: string;
  phone: string;
  email: string;
  description: string;
  categories: string[];
  campus: string;
  address: string;
  opensAt: string;
  closesAt: string;
  logoFileName?: string;
  coverFileName?: string;
  menuSummary?: string;
}

export interface VendorApplication extends VendorApplicationPayload {
  id: string;
  submittedAt: string;
  status: "pending" | "approved" | "rejected";
}

export interface FoodQuery {
  search?: string;
  categoryId?: string;
  vendorId?: string;
  maxPrice?: number;
  minRating?: number;
  sort?: "popular" | "price_asc" | "price_desc" | "rating";
}
