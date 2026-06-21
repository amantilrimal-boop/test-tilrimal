import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    tokenIdentifier: v.string(),
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    role: v.optional(v.string()), // "admin" | "user"
  }).index("by_token", ["tokenIdentifier"]),

  destinations: defineTable({
    titleAr: v.string(),
    titleEn: v.string(),
    descriptionAr: v.string(),
    descriptionEn: v.string(),
    image: v.string(),
    featured: v.boolean(),
    slug: v.string(),
    order: v.optional(v.number()),
  })
    .index("by_slug", ["slug"])
    .index("by_featured", ["featured"]),

  offers: defineTable({
    titleAr: v.string(),
    titleEn: v.string(),
    descriptionAr: v.string(),
    descriptionEn: v.string(),
    price: v.number(),
    duration: v.string(),
    country: v.string(),
    image: v.string(),
    featured: v.boolean(),
    slug: v.string(),
  }).index("by_slug", ["slug"]).index("by_featured", ["featured"]),

  contactMessages: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    subject: v.string(),
    message: v.string(),
    read: v.boolean(),
  }).index("by_read", ["read"]),

  settings: defineTable({
    key: v.string(),
    value: v.string(),
  }).index("by_key", ["key"]),
});
