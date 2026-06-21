import { mutation } from "./_generated/server";

export const seedData = mutation({
  args: {},
  handler: async (ctx) => {
    // Check if already seeded
    const existing = await ctx.db.query("destinations").take(1);
    if (existing.length > 0) return "already seeded";

    // Destinations
    const destinations = [
      {
        titleAr: "إيطاليا واليونان",
        titleEn: "Italy & Greece",
        descriptionAr: "السياحة في إيطاليا واليونان بلد الجمال وسياحة المناظر الطبيعية الفريدة.",
        descriptionEn: "Tourism in Italy and Greece, the land of beauty and unique natural scenery tourism.",
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
        featured: true,
        slug: "italy-greece",
        order: 1,
      },
      {
        titleAr: "اليونان",
        titleEn: "Greece",
        descriptionAr: "تحتل اليونان موقعاً استراتيجياً على مفترق الطرق بين أوروبا وآسيا وأفريقيا.",
        descriptionEn: "Greece occupies a strategic location at the crossroads between Europe, Asia and Africa.",
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
        featured: true,
        slug: "greece",
        order: 2,
      },
      {
        titleAr: "فيتنام",
        titleEn: "Vietnam",
        descriptionAr: "هي جمهورية اشتراكية في جنوب شرقي آسيا على خليج تونكين وبحر الصين.",
        descriptionEn: "A socialist republic in Southeast Asia on the Gulf of Tonkin and the South China Sea.",
        image: "https://images.unsplash.com/photo-1528127269322-539801943592?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
        featured: true,
        slug: "vietnam",
        order: 3,
      },
      {
        titleAr: "لندن",
        titleEn: "London",
        descriptionAr: "اكتشف جمال لندن التاريخية من برج بيغ بن إلى جسر لندن.",
        descriptionEn: "Discover historic London from Big Ben to Tower Bridge.",
        image: "https://images.unsplash.com/photo-1473181488821-2d23949a045a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
        featured: false,
        slug: "london",
        order: 4,
      },
      {
        titleAr: "باريس",
        titleEn: "Paris",
        descriptionAr: "استمتع بالرومانسية والأناقة في مدينة النور وأبراج إيفل الساحرة.",
        descriptionEn: "Enjoy romance and elegance in the City of Light with the Eiffel Tower.",
        image: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
        featured: false,
        slug: "paris",
        order: 5,
      },
      {
        titleAr: "سانتوريني",
        titleEn: "Santorini",
        descriptionAr: "الجزيرة اليونانية البيضاء الزرقاء مع غروب الشمس الخلاب والمناظر الساحرة.",
        descriptionEn: "The Greek island of white and blue with breathtaking sunsets and charming views.",
        image: "https://images.unsplash.com/photo-1520697222867-41a682f3ffc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
        featured: false,
        slug: "santorini",
        order: 6,
      },
    ];

    for (const dest of destinations) {
      await ctx.db.insert("destinations", dest);
    }

    // Offers
    const offers = [
      {
        titleAr: "عطلات بانورامية أوروبية خيالية",
        titleEn: "Panoramic European Dream Holidays",
        descriptionAr: "مع أي من العطلات الأوروبية المصحوبة بمرشدين، يمكنك الاستمتاع بأفضل الثقافات واللغات والمعالم السياحية.",
        descriptionEn: "With any of our guided European holidays, you can enjoy the best cultures, languages and tourist attractions.",
        price: 1299,
        duration: "10 أيام / 10 Days",
        country: "Europe",
        image: "https://images.unsplash.com/photo-1573299867162-6e895f64bf23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
        featured: true,
        slug: "panoramic-europe",
      },
      {
        titleAr: "جولة إيطاليا واليونان الكلاسيكية",
        titleEn: "Classic Italy & Greece Tour",
        descriptionAr: "استكشف روما الخالدة، فلورنسا الجميلة، وجزيرة سانتوريني الساحرة.",
        descriptionEn: "Explore eternal Rome, beautiful Florence and the enchanting island of Santorini.",
        price: 1599,
        duration: "14 يوم / 14 Days",
        country: "Italy & Greece",
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
        featured: true,
        slug: "italy-greece-classic",
      },
      {
        titleAr: "عشاء فاخر في باريس",
        titleEn: "Paris Luxury Dinner",
        descriptionAr: "استمتع بعشاء رومانسي في قلب باريس مع إطلالة على برج إيفل.",
        descriptionEn: "Enjoy a romantic dinner in the heart of Paris with an Eiffel Tower view.",
        price: 999,
        duration: "5 أيام / 5 Days",
        country: "Paris",
        image: "https://images.unsplash.com/photo-1498598456699-106a1bcbdd93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
        featured: true,
        slug: "paris-luxury-dinner",
      },
      {
        titleAr: "عطلة رومانسية في لندن",
        titleEn: "Romantic London Escape",
        descriptionAr: "رحلة فاخرة عبر لندن تبدأ بجولة في المعالم وانتهاءً بعشاء خاص.",
        descriptionEn: "A luxury London trip with landmark tours and a private dinner.",
        price: 1099,
        duration: "7 أيام / 7 Days",
        country: "London",
        image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
        featured: false,
        slug: "london-romantic-escape",
      },
      {
        titleAr: "منتجع جزر المالديف الفاخر",
        titleEn: "Maldives Luxury Resort",
        descriptionAr: "استرخِ في فيلا على الماء وتمتع بخدمات النخبة في جزر المالديف.",
        descriptionEn: "Relax in an overwater villa and enjoy elite services in the Maldives.",
        price: 2199,
        duration: "8 أيام / 8 Days",
        country: "Maldives",
        image: "https://images.unsplash.com/photo-1586500036706-41963de24d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
        featured: true,
        slug: "maldives-luxury-resort",
      },
    ];

    for (const offer of offers) {
      await ctx.db.insert("offers", offer);
    }

    // Settings
    const settingsData = [
      { key: "company_name", value: "Tilal Rimal Tourism" },
      { key: "company_name_ar", value: "التلال والرمال للسياحة" },
      { key: "phone", value: "+966547305060" },
      { key: "email", value: "Info@tilalr.com" },
      { key: "address_ar", value: "جدة، المملكة العربية السعودية" },
      { key: "address_en", value: "Jeddah, Saudi Arabia" },
      { key: "whatsapp", value: "https://wa.me/966547305060" },
      { key: "license_number", value: "73106935" },
    ];

    for (const s of settingsData) {
      await ctx.db.insert("settings", s);
    }

    return "seeded successfully";
  },
});
