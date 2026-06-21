import type { FunctionReference } from "convex/server";
import type { Doc, Setting } from "./dataModel.d.ts";

export declare const api: {
  destinations: {
    list: FunctionReference<"query", "public", any, Doc<"destinations">[]>;
    listFeatured: FunctionReference<"query", "public", any, Doc<"destinations">[]>;
    getBySlug: FunctionReference<"query", "public", { slug: string }, Doc<"destinations"> | null>;
    getById: FunctionReference<"query", "public", { id: string }, Doc<"destinations"> | null>;
    create: FunctionReference<"mutation", "public", any, unknown>;
    update: FunctionReference<"mutation", "public", any, unknown>;
    remove: FunctionReference<"mutation", "public", any, unknown>;
  };
  offers: {
    list: FunctionReference<"query", "public", any, Doc<"offers">[]>;
    listFeatured: FunctionReference<"query", "public", any, Doc<"offers">[]>;
    getBySlug: FunctionReference<"query", "public", { slug: string }, Doc<"offers"> | null>;
    create: FunctionReference<"mutation", "public", any, unknown>;
    update: FunctionReference<"mutation", "public", any, unknown>;
    remove: FunctionReference<"mutation", "public", any, unknown>;
  };
  contact: {
    send: FunctionReference<"mutation", "public", any, unknown>;
    list: FunctionReference<"query", "public", any, Doc<"contactMessages">[]>;
    markRead: FunctionReference<"mutation", "public", any, unknown>;
    remove: FunctionReference<"mutation", "public", any, unknown>;
  };
  settings: {
    getAll: FunctionReference<"query", "public", any, Record<string, string>>;
    set: FunctionReference<"mutation", "public", any, unknown>;
  };
  seed: {
    seedData: FunctionReference<"mutation", "public", any, unknown>;
  };
};
