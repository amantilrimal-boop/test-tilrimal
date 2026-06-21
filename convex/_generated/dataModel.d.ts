export type Id<T = any> = string;

export type Destination = {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  image: string;
  featured: boolean;
  slug: string;
};

export type Offer = {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  price: string;
  duration: string;
  country: string;
  image: string;
  featured: boolean;
  slug: string;
};

export type ContactMessage = {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
};

export type Setting = {
  key: string;
  value: string;
};

export type Doc<T> = T extends "destinations"
  ? Destination & { _id: string }
  : T extends "offers"
  ? Offer & { _id: string }
  : T extends "contactMessages"
  ? ContactMessage & { _id: string }
  : T extends "settings"
  ? Setting & { _id: string }
  : T extends "seeds"
  ? { _id: string }
  : T & { _id: string };
