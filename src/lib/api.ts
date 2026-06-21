import type {
  AuthUser,
  CreateContactMessage,
  CreateDestination,
  CreateOffer,
  Destination,
  Offer,
  ContactMessage,
  Settings,
  UpdateDestination,
  UpdateOffer,
  UpdateSetting,
} from "./types";
import { getStoredToken } from "./auth.ts";

const API_BASE = import.meta.env.VITE_API_BASE || "";

async function request<T>(path: string, init: RequestInit = {}) {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(init.headers || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    headers,
    ...init,
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`${res.status} ${res.statusText} - ${body}`);
  }

  return (await res.json()) as T;
}

export async function fetchDestinations() {
  return request<Destination[]>("/api/destinations");
}

export async function fetchFeaturedDestinations() {
  return request<Destination[]>("/api/destinations/featured");
}

export async function fetchDestinationBySlug(slug: string) {
  return request<Destination>(`/api/destinations/slug/${encodeURIComponent(slug)}`);
}

export async function createDestination(data: CreateDestination) {
  return request<Destination>("/api/destinations", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateDestination(data: UpdateDestination) {
  return request<Destination>(`/api/destinations/${data.id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteDestination(id: number) {
  return request<void>(`/api/destinations/${id}`, {
    method: "DELETE",
  });
}

export async function fetchOffers() {
  return request<Offer[]>("/api/offers");
}

export async function fetchFeaturedOffers() {
  return request<Offer[]>("/api/offers/featured");
}

export async function createOffer(data: CreateOffer) {
  return request<Offer>("/api/offers", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateOffer(data: UpdateOffer) {
  return request<Offer>(`/api/offers/${data.id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteOffer(id: number) {
  return request<void>(`/api/offers/${id}`, {
    method: "DELETE",
  });
}

export async function sendContactMessage(data: CreateContactMessage) {
  return request<ContactMessage>("/api/contact", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function fetchMessages() {
  return request<ContactMessage[]>("/api/messages");
}

export async function markMessageRead(id: number) {
  return request<ContactMessage>(`/api/messages/${id}/read`, {
    method: "PUT",
  });
}

export async function deleteMessage(id: number) {
  return request<void>(`/api/messages/${id}`, {
    method: "DELETE",
  });
}

export async function fetchSettings() {
  return request<Settings>("/api/settings");
}

export async function setSetting(data: UpdateSetting) {
  return request<void>("/api/settings", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function login(email: string, password: string) {
  return request<{ token: string; user: AuthUser }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function fetchAuthMe() {
  return request<AuthUser>("/api/auth/me");
}

export async function registerUser(data: { name: string; email: string; password: string; role: string }) {
  return request<AuthUser>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function seedDatabase() {
  return request<void>("/api/seed");
}

export async function createBooking(data: {
  destinationId?: number;
  offerId?: number;
  startDate?: string | null;
  endDate?: string | null;
  guests?: number;
  totalAmount?: number;
  firstName?: string;
  lastName?: string;
  email?: string;
  mobile?: string;
  roomType?: string;
}) {
  return request<any>("/api/bookings", {
    method: "POST",
    body: JSON.stringify(data),
  });
}


export async function fetchBookings() {
  return request<any[]>("/api/bookings");
}

export async function createPayment(data: { bookingId?: number; provider: string; providerReference?: string; amount: number; metadata?: any }) {
  // support creating payment via gateway create endpoint
  return request<any>("/api/payments/create", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function fetchPayments() {
  return request<any[]>("/api/payments");
}

// Admin helpers
export async function getAdminBookings() {
  return request<any[]>("/api/admin/bookings");
}

export async function getAdminPayments() {
  return request<any[]>("/api/payments");
}
