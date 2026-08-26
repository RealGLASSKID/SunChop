import type {
  Category,
  CreateOrderPayload,
  Food,
  FoodQuery,
  Order,
  OrderStatus,
  User,
  Vendor,
  VendorApplication,
  VendorApplicationPayload,
} from "@/types";
import * as db from "@/data/mock";
import { mockResponse } from "./http";

/* ------------------------------------------------------------------ */
/* Catalogue                                                           */
/* ------------------------------------------------------------------ */

/** GET /categories */
export function fetchCategories(): Promise<Category[]> {
  return mockResponse(db.categories, 200);
}

/** GET /vendors */
export function fetchVendors(params?: { search?: string; categoryId?: string }): Promise<Vendor[]> {
  let list = db.vendors;
  if (params?.search) {
    const q = params.search.toLowerCase();
    list = list.filter(
      (v) =>
        v.name.toLowerCase().includes(q) ||
        v.categories.some((c) => c.toLowerCase().includes(q)) ||
        v.description.toLowerCase().includes(q),
    );
  }
  if (params?.categoryId) {
    const cat = db.categories.find((c) => c.id === params.categoryId);
    if (cat) list = list.filter((v) => v.categories.includes(cat.name));
  }
  return mockResponse(list);
}

/** GET /vendors/:slug */
export function fetchVendor(slug: string): Promise<Vendor | null> {
  return mockResponse(db.vendors.find((v) => v.slug === slug || v.id === slug) ?? null);
}

/** GET /foods */
export function fetchFoods(query: FoodQuery = {}): Promise<Food[]> {
  let list = [...db.foods];
  if (query.search) {
    const q = query.search.toLowerCase();
    list = list.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q) ||
        f.vendorName.toLowerCase().includes(q) ||
        f.categoryName.toLowerCase().includes(q),
    );
  }
  if (query.categoryId) list = list.filter((f) => f.categoryId === query.categoryId);
  if (query.vendorId) list = list.filter((f) => f.vendorId === query.vendorId);
  if (query.maxPrice) list = list.filter((f) => f.price <= query.maxPrice!);
  if (query.minRating) list = list.filter((f) => f.rating >= query.minRating!);
  switch (query.sort) {
    case "price_asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price_desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating);
      break;
    default:
      list.sort((a, b) => Number(b.popular ?? false) - Number(a.popular ?? false));
  }
  return mockResponse(list);
}

/** GET /foods/:id */
export function fetchFood(id: string): Promise<Food | null> {
  return mockResponse(db.foods.find((f) => f.id === id) ?? null, 200);
}

/** GET /vendors/:id/menu */
export function fetchVendorMenu(vendorId: string): Promise<Food[]> {
  return mockResponse(db.foods.filter((f) => f.vendorId === vendorId));
}

/* ------------------------------------------------------------------ */
/* Orders                                                              */
/* ------------------------------------------------------------------ */

/** GET /orders */
export function fetchOrders(): Promise<Order[]> {
  return mockResponse(db.orders);
}

/** GET /orders/:id */
export function fetchOrder(id: string): Promise<Order | null> {
  return mockResponse(db.orders.find((o) => o.id === id || o.reference === id) ?? null, 250);
}

/** GET /orders/:id/status — polled by the tracking screen. */
export function getOrderStatus(id: string): Promise<OrderStatus | null> {
  return mockResponse(db.orders.find((o) => o.id === id)?.status ?? null, 150);
}

/** POST /orders — backend will return the created order + payment reference. */
export function createOrder(payload: CreateOrderPayload): Promise<Order> {
  const reference = `UB-${Math.floor(10000 + Math.random() * 89999)}`;
  const createdAt = new Date().toISOString();
  const order: Order = {
    id: `o-${Date.now()}`,
    reference,
    vendorId: payload.items[0]?.vendorId ?? "v-1",
    vendorName: payload.items[0]?.vendorName ?? "Ziva Vendor",
    items: payload.items.map((i) => ({
      foodId: i.foodId,
      name: i.name,
      imageUrl: i.imageUrl,
      quantity: i.quantity,
      unitPrice: i.unitPrice,
      addons: i.addons,
      ...(i.specialInstructions ? { specialInstructions: i.specialInstructions } : {}),
    })),
    subtotal: payload.subtotal,
    deliveryFee: payload.deliveryFee,
    serviceFee: payload.serviceFee,
    total: payload.total,
    status: "placed",
    timeline: db.buildTimeline("placed", createdAt),
    createdAt,
    estimatedDeliveryAt: new Date(Date.now() + 35 * 60 * 1000).toISOString(),
    deliveryLocation: {
      id: "dl-new",
      label: payload.deliveryLocation,
      campus: payload.campus,
      addressLine: payload.deliveryLocation,
    },
    paymentMethod: payload.paymentMethod,
    paymentState: "successful",
    customerName: payload.customerName,
    customerPhone: payload.customerPhone,
    ...(payload.instructions ? { instructions: payload.instructions } : {}),
  };
  db.orders.unshift(order);
  return mockResponse(order, 900);
}

/* ------------------------------------------------------------------ */
/* Delivery + user                                                     */
/* ------------------------------------------------------------------ */

/** GET /delivery/campuses */
export function fetchCampuses(): Promise<string[]> {
  return mockResponse(db.CAMPUSES, 120);
}

/** GET /me */
export function fetchCurrentUser(): Promise<User> {
  return mockResponse(db.currentUser, 200);
}

/* ------------------------------------------------------------------ */
/* Vendor onboarding + dashboards                                      */
/* ------------------------------------------------------------------ */

/** POST /vendors/applications */
export function registerVendor(payload: VendorApplicationPayload): Promise<VendorApplication> {
  return mockResponse(
    {
      ...payload,
      id: `va-${Date.now()}`,
      submittedAt: new Date().toISOString(),
      status: "pending" as const,
    },
    900,
  );
}

/** GET /admin/vendor-applications */
export function fetchVendorApplications(): Promise<VendorApplication[]> {
  return mockResponse(db.vendorApplications);
}
