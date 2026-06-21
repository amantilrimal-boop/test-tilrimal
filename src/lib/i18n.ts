export type Lang = "ar" | "en";

export const translations = {
  nav: {
    home: { ar: "الرئيسية", en: "Home" },
    destinations: { ar: "الوجهات السياحية", en: "Destinations" },
    offers: { ar: "العروض السياحية", en: "Tourism Offers" },
    about: { ar: "عنا", en: "About Us" },
    contact: { ar: "تواصل معنا", en: "Contact" },
    admin: { ar: "لوحة التحكم", en: "Dashboard" },
  },
  hero: {
    title: { ar: "اكتشف العالم معنا", en: "Discover the World With Us" },
    subtitle: { ar: "وجهات سياحية استثنائية وعروض لا تُضاهى", en: "Exceptional destinations and unbeatable offers" },
    cta: { ar: "استكشف الوجهات", en: "Explore Destinations" },
  },
  sections: {
    featuredDest: { ar: "الوجهات المميزة", en: "Featured Destinations" },
    featuredDestSub: { ar: "اختر وجهتك المثالية من بين أجمل الأماكن حول العالم", en: "Choose your perfect destination from the most beautiful places around the world" },
    tourismOffers: { ar: "العروض السياحية", en: "Tourism Offers" },
    tourismOffersSub: { ar: "أفضل العروض والباقات السياحية المصممة خصيصاً لك", en: "Best travel packages and offers designed especially for you" },
    allDest: { ar: "جميع الوجهات", en: "All Destinations" },
    allDestSub: { ar: "استكشف مجموعتنا الكاملة من الوجهات السياحية", en: "Explore our complete collection of tourist destinations" },
  },
  buttons: {
    viewDetails: { ar: "عرض التفاصيل", en: "View Details" },
    bookNow: { ar: "احجز الآن", en: "Book Now" },
    viewAll: { ar: "عرض الكل", en: "View All" },
    learnMore: { ar: "اعرف أكثر", en: "Learn More" },
    send: { ar: "إرسال", en: "Send" },
    backHome: { ar: "العودة للرئيسية", en: "Back to Home" },
  },
  contact: {
    title: { ar: "تواصل معنا", en: "Contact Us" },
    subtitle: { ar: "نحن هنا لمساعدتك في تخطيط رحلتك المثالية", en: "We're here to help you plan your perfect trip" },
    name: { ar: "الاسم", en: "Name" },
    email: { ar: "البريد الإلكتروني", en: "Email" },
    phone: { ar: "رقم الهاتف", en: "Phone" },
    subject: { ar: "الموضوع", en: "Subject" },
    message: { ar: "الرسالة", en: "Message" },
    success: { ar: "تم إرسال رسالتك بنجاح!", en: "Your message was sent successfully!" },
  },
  about: {
    title: { ar: "عن التلال والرمال", en: "About Tilal Rimal Tourism" },
    story: { ar: "قصتنا", en: "Our Story" },
    mission: { ar: "مهمتنا", en: "Our Mission" },
    vision: { ar: "رؤيتنا", en: "Our Vision" },
    whyUs: { ar: "لماذا تختارنا؟", en: "Why Choose Us?" },
  },
  footer: {
    rights: { ar: "جميع الحقوق محفوظة", en: "All rights reserved" },
    quickLinks: { ar: "روابط سريعة", en: "Quick Links" },
    followUs: { ar: "تابعنا", en: "Follow Us" },
    contactInfo: { ar: "معلومات التواصل", en: "Contact Information" },
  },
  admin: {
    dashboard: { ar: "لوحة التحكم", en: "Dashboard" },
    destinations: { ar: "الوجهات", en: "Destinations" },
    offers: { ar: "العروض", en: "Offers" },
    messages: { ar: "الرسائل", en: "Messages" },
    settings: { ar: "الإعدادات", en: "Settings" },
    add: { ar: "إضافة", en: "Add" },
    edit: { ar: "تعديل", en: "Edit" },
    delete: { ar: "حذف", en: "Delete" },
    save: { ar: "حفظ", en: "Save" },
    cancel: { ar: "إلغاء", en: "Cancel" },
    total: { ar: "المجموع", en: "Total" },
    unread: { ar: "غير مقروءة", en: "Unread" },
  },
};

export function t(path: string, lang: Lang): string {
  const keys = path.split(".");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let current: any = translations;
  for (const key of keys) {
    if (current?.[key] === undefined) return path;
    current = current[key];
  }
  if (typeof current === "object" && current !== null && (current.ar || current.en)) {
    return current[lang] ?? current.en ?? path;
  }
  return path;
}
