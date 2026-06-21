export const api = {
  destinations: {
    list: "destinations:list",
    listFeatured: "destinations:listFeatured",
    getBySlug: "destinations:getBySlug",
    getById: "destinations:getById",
    create: "destinations:create",
    update: "destinations:update",
    remove: "destinations:remove",
  },
  offers: {
    list: "offers:list",
    listFeatured: "offers:listFeatured",
    getBySlug: "offers:getBySlug",
    create: "offers:create",
    update: "offers:update",
    remove: "offers:remove",
  },
  contact: {
    send: "contact:sendMessage",
    list: "contact:listMessages",
    markRead: "contact:markRead",
    remove: "contact:removeMessage",
  },
  settings: {
    getAll: "settings:getAll",
    set: "settings:setSettings",
  },
  seed: {
    seedData: "seed:seedData",
  },
};
