import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/lang-context.tsx";
import { t } from "@/lib/i18n.ts";
import HeroSlider from "@/components/HeroSlider.tsx";
import DestinationCard from "@/components/DestinationCard.tsx";
import OfferCard from "@/components/OfferCard.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { Award, Globe, Users, Star } from "lucide-react";
import seedData from "@/data/seed-data.json";
import {
  fetchFeaturedDestinations,
  fetchFeaturedOffers,
  fetchDestinations,
  seedDatabase,
} from "@/lib/api.ts";
import type { Destination, Offer } from "@/lib/types.ts";

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-center mb-10"
    >
      <div className="flex items-center justify-center gap-3 mb-3">
        <div className="h-px w-12 bg-gold" />
        <span className="text-gold text-sm font-semibold uppercase tracking-widest">{subtitle}</span>
        <div className="h-px w-12 bg-gold" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-foreground" style={{ fontFamily: "var(--font-sans)" }}>
        {title}
      </h2>
    </motion.div>
  );
}

const stats = [
  { icon: Globe, valueAr: "+50", valueEn: "50+", labelAr: "وجهة سياحية", labelEn: "Destinations" },
  { icon: Users, valueAr: "+10K", valueEn: "10K+", labelAr: "عميل سعيد", labelEn: "Happy Clients" },
  { icon: Award, valueAr: "+15", valueEn: "15+", labelAr: "سنة خبرة", labelEn: "Years Experience" },
  { icon: Star, valueAr: "4.9", valueEn: "4.9", labelAr: "تقييم العملاء", labelEn: "Client Rating" },
];

export default function Index() {
  const { lang } = useLang();
  const [featuredDest, setFeaturedDest] = useState<Destination[] | undefined>(undefined);
  const [featuredOffers, setFeaturedOffers] = useState<Offer[] | undefined>(undefined);
  const [allDestinations, setAllDestinations] = useState<Destination[] | undefined>(undefined);

  useEffect(() => {
    async function load() {
      try {
        await seedDatabase();
      } catch {
        // ignore seed failures
      }

      const fallbackDest = seedData.destinations || [];
      const fallbackOffers = seedData.offers || [];

      try {
        const [featuredDestRes, featuredOffersRes, allDestRes] = await Promise.all([
          fetchFeaturedDestinations(),
          fetchFeaturedOffers(),
          fetchDestinations(),
        ]);

        setFeaturedDest(featuredDestRes.length ? featuredDestRes : fallbackDest);
        setFeaturedOffers(featuredOffersRes.length ? featuredOffersRes : fallbackOffers);
        setAllDestinations(allDestRes.length ? allDestRes : fallbackDest);
      } catch {
        setFeaturedDest(fallbackDest);
        setFeaturedOffers(fallbackOffers);
        setAllDestinations(fallbackDest);
      }
    }

    load();
  }, []);

  const featuredDestData = featuredDest ?? seedData.destinations ?? [];
  const featuredOffersData = featuredOffers ?? seedData.offers ?? [];
  const allDestinationsData = allDestinations ?? seedData.destinations ?? [];

  return (
    <div>
      <HeroSlider />

      {/* Welcome / Hero intro */}
      <section className="bg-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Tilal Rimal</h1>
            <p className="text-lg text-muted mb-6">We provide high-quality, competitively priced tourism experiences that combine enjoyment with local expertise to create unforgettable memories.</p>
            <div className="flex gap-3">
              <Link to="/destinations" className="bg-gold text-navy font-bold px-5 py-3 rounded">Explore Destinations</Link>
              <Link to="/offers" className="border border-navy px-5 py-3 rounded">View Offers</Link>
            </div>
          </div>

          <div className="w-full md:w-80 grid gap-3">
            <img src="/cities/alula.jpg" alt="AlUla" className="w-full h-40 object-cover rounded" />
            <img src="/cities/jeddah.png" alt="Jeddah" className="w-full h-40 object-cover rounded" />
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div className="bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-navy text-center py-6 px-4"
              >
                <stat.icon className="w-6 h-6 text-gold mx-auto mb-2" />
                <div className="text-2xl font-bold text-white mb-1">
                  {lang === "ar" ? stat.valueAr : stat.valueEn}
                </div>
                <div className="text-white/50 text-xs">
                  {lang === "ar" ? stat.labelAr : stat.labelEn}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Destinations */}
      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader
            title={t("sections.featuredDest", lang)}
            subtitle={lang === "ar" ? "وجهاتنا المميزة" : "Our Featured Destinations"}
          />
          {featuredDestData.length === 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-72 rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredDestData.map((dest, i) => (
                <DestinationCard key={dest.id} destination={dest} index={i} />
              ))}
            </div>
          )}
          <div className="text-center mt-10">
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 border-2 border-navy hover:bg-navy text-navy hover:text-white font-bold px-6 py-3 rounded-md transition-all cursor-pointer"
            >
              {t("sections.allDest", lang)}
            </Link>
          </div>
        </div>
      </section>

      {/* Tourism Offers */}
      <section className="py-16 md:py-20 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader
            title={t("sections.tourismOffers", lang)}
            subtitle={lang === "ar" ? "عروض حصرية" : "Exclusive Offers"}
          />
          {featuredOffersData.length === 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-80 rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredOffersData.map((offer, i) => (
                <OfferCard key={offer.id} offer={offer} index={i} />
              ))}
            </div>
          )}
          <div className="text-center mt-10">
            <Link
              to="/offers"
              className="inline-flex items-center gap-2 bg-gold hover:bg-amber-500 text-navy font-bold px-6 py-3 rounded-md transition-all shadow-md cursor-pointer"
            >
              {t("buttons.viewAll", lang)}
            </Link>
          </div>
        </div>
      </section>

      {/* All Destinations Grid */}
      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader
            title={t("sections.allDest", lang)}
            subtitle={lang === "ar" ? "استكشف العالم" : "Explore The World"}
          />
          {allDestinationsData.length === 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {Array.from({ length: 10 }).map((_, i) => (
                <Skeleton key={i} className="h-36 rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {allDestinationsData.map((dest, i) => (
                <motion.div
                  key={dest.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <Link
                    to={`/destinations/${dest.slug}`}
                    className="group block relative rounded-xl overflow-hidden aspect-square bg-muted cursor-pointer"
                  >
                    <img
                      src={dest.image}
                      alt={lang === "ar" ? dest.titleAr : dest.titleEn}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <p className="text-white text-xs md:text-sm font-semibold text-center leading-tight">
                        {lang === "ar" ? dest.titleAr : dest.titleEn}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-20 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-12 bg-gold" />
              <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                {lang === "ar" ? "لماذا نحن" : "Why Us"}
              </span>
              <div className="h-px w-12 bg-gold" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "var(--font-sans)" }}>
              {t("about.whyUs", lang)}
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                titleAr: "خبرة واسعة",
                titleEn: "Wide Experience",
                descAr: "أكثر من 15 سنة في تنظيم الرحلات السياحية.",
                descEn: "More than 15 years organizing tourism trips.",
              },
              {
                icon: Users,
                titleAr: "فريق متخصص",
                titleEn: "Specialized Team",
                descAr: "مرشدون سياحيون محترفون يتحدثون العربية والإنجليزية.",
                descEn: "Professional tourist guides who speak Arabic and English.",
              },
              {
                icon: Star,
                titleAr: "جودة مضمونة",
                titleEn: "Guaranteed Quality",
                descAr: "أفضل الفنادق والخدمات المميزة بأسعار تنافسية.",
                descEn: "Best hotels and premium services at competitive prices.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-14 h-14 bg-gold/10 border border-gold/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "var(--font-sans)" }}>
                  {lang === "ar" ? item.titleAr : item.titleEn}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {lang === "ar" ? item.descAr : item.descEn}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
