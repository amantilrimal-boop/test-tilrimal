export type Destination = {
  id: number;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  image: string;
  featured: boolean;
  slug: string;
  order?: number | null;
};

export type Offer = {
  id: number;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  price: number;
  duration: string;
  country: string;
  image: string;
  featured: boolean;
  slug: string;
  startDate?: string | null;
  endDate?: string | null;
};

export type ContactMessage = {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  subject: string;
  message: string;
  read: boolean;
  createdAt?: string;
};

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  role: string;
};

export type Settings = Record<string, string>;

export type CreateDestination = Omit<Destination, "id">;
export type UpdateDestination = Partial<CreateDestination> & { id: number };

export type CreateOffer = Omit<Offer, "id">;
export type UpdateOffer = Partial<CreateOffer> & { id: number };

export type CreateContactMessage = Omit<ContactMessage, "id" | "read" | "createdAt">;
export type UpdateSetting = { key: string; value: string };
