import { useMutation, useQuery } from "@tanstack/react-query";
import * as api from "@/services/api";
import type { CreateOrderPayload, FoodQuery, VendorApplicationPayload } from "@/types";

export const queryKeys = {
  categories: ["categories"] as const,
  vendors: (params?: object) => ["vendors", params ?? {}] as const,
  vendor: (slug: string) => ["vendor", slug] as const,
  foods: (query: FoodQuery) => ["foods", query] as const,
  food: (id: string) => ["food", id] as const,
  vendorMenu: (id: string) => ["vendor-menu", id] as const,
  orders: ["orders"] as const,
  order: (id: string) => ["order", id] as const,
  campuses: ["campuses"] as const,
  me: ["me"] as const,
  vendorApplications: ["vendor-applications"] as const,
};

export const useCategories = () =>
  useQuery({ queryKey: queryKeys.categories, queryFn: api.fetchCategories });

export const useVendors = (params?: { search?: string; categoryId?: string }) =>
  useQuery({ queryKey: queryKeys.vendors(params), queryFn: () => api.fetchVendors(params) });

export const useVendor = (slug: string) =>
  useQuery({ queryKey: queryKeys.vendor(slug), queryFn: () => api.fetchVendor(slug) });

export const useFoods = (query: FoodQuery = {}) =>
  useQuery({ queryKey: queryKeys.foods(query), queryFn: () => api.fetchFoods(query) });

export const useFood = (id: string) =>
  useQuery({ queryKey: queryKeys.food(id), queryFn: () => api.fetchFood(id), enabled: !!id });

export const useVendorMenu = (vendorId: string) =>
  useQuery({
    queryKey: queryKeys.vendorMenu(vendorId),
    queryFn: () => api.fetchVendorMenu(vendorId),
    enabled: !!vendorId,
  });

export const useOrders = () => useQuery({ queryKey: queryKeys.orders, queryFn: api.fetchOrders });

export const useOrder = (id: string) =>
  useQuery({ queryKey: queryKeys.order(id), queryFn: () => api.fetchOrder(id), enabled: !!id });

export const useCampuses = () =>
  useQuery({ queryKey: queryKeys.campuses, queryFn: api.fetchCampuses });

export const useCurrentUser = () =>
  useQuery({ queryKey: queryKeys.me, queryFn: api.fetchCurrentUser });

export const useVendorApplications = () =>
  useQuery({ queryKey: queryKeys.vendorApplications, queryFn: api.fetchVendorApplications });

export const useCreateOrder = () =>
  useMutation({ mutationFn: (payload: CreateOrderPayload) => api.createOrder(payload) });

export const useRegisterVendor = () =>
  useMutation({ mutationFn: (payload: VendorApplicationPayload) => api.registerVendor(payload) });
