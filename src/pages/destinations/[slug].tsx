import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { useLang } from "@/lib/lang-context.tsx";
import { t } from "@/lib/i18n.ts";
import { MapPin, ArrowLeft, ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { fetchDestinationBySlug, fetchDestinations } from "@/lib/api.ts";
import type { Destination } from "@/lib/types.ts";

export default function DestinationDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, dir } = useLang();
  const [destination, setDestination] = useState<Destination | null | undefined>(undefined);
  const [allDestinations, setAllDestinations] = useState<Destination[] | undefined>(undefined);

  useEffect(() => {
    async function load() {
      if (!slug) {
        setDestination(null);
        return;
      }

      try {
        const dest = await fetchDestinationBySlug(slug);
        setDestination(dest);
      } catch {
        setDestination(null);
      }

      try {
        const all = await fetchDestinations();
        setAllDestinations(all);
      } catch {
        setAllDestinations([]);
      }
    }

    load();
  }, [slug]);

  if (destination === undefined) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16">
        <Skeleton className="h-96 rounded-xl mb-8" />
        <Skeleton className="h-8 w-64 mb-4" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (destination === null) {
    return (
      <div className="text-center py-32">
        <h2 className="text-2xl font-bold mb-4">{lang === "ar" ? "الوجهة غير موجودة" : "Destination not found"}</h2>
        <Link to="/destinations" className="text-gold hover:underline cursor-pointer">
          {lang === "ar" ? "العودة للوجهات" : "Back to Destinations"}
        </Link>
      </div>
    );
  }

  const related = allDestinations?.filter((d) => d.id !== destination.id).slice(0, 4) ?? [];
  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <div>
      {/* Hero image */}
      <div className="relative h-72 md:h-96 overflow-hidden bg-navy">
        <img
          src={destination.image}
          alt={lang === "ar" ? destination.titleAr : destination.titleEn}
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4 text-gold" />
              <span className="text-gold text-sm font-medium uppercase tracking-widest">
                {lang === "ar" ? destination.titleAr : destination.titleEn}
              </span>
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold text-white"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {lang === "ar" ? destination.titleAr : destination.titleEn}
            </motion.h1>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <Link
          to="/destinations"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold mb-8 cursor-pointer transition-colors"
        >
          <BackIcon className="w-4 h-4" />
          {lang === "ar" ? "العودة للوجهات" : "Back to Destinations"}
        </Link>

        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-foreground text-lg leading-relaxed">
            {lang === "ar" ? destination.descriptionAr : destination.descriptionEn}
          </p>
        </div>

        {/* Book CTA */}
        <div className="bg-navy rounded-2xl p-8 text-white text-center mb-16">
          <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: "var(--font-sans)" }}>
            {lang === "ar" ? `هل أنت مستعد للسفر إلى ${destination.titleAr}؟` : `Ready to travel to ${destination.titleEn}?`}
          </h3>
          <p className="text-white/60 mb-5">
            {lang === "ar" ? "تواصل معنا الآن للحصول على أفضل العروض" : "Contact us now for the best offers"}
          </p>
          <Link
            to={`/book/${destination.slug}`}
            className="inline-block bg-gold hover:bg-amber-500 text-navy font-bold px-8 py-3 rounded-md transition-all cursor-pointer"
          >
            {t("buttons.bookNow", lang)}
          </Link>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-sans)" }}>
              {lang === "ar" ? "وجهات أخرى" : "Other Destinations"}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((dest) => (
                <Link
                  key={dest.id}
                  to={`/destinations/${dest.slug}`}
                  className="group relative rounded-xl overflow-hidden aspect-square bg-muted cursor-pointer"
                >
                  <img
                    src={dest.image}
                    alt={lang === "ar" ? dest.titleAr : dest.titleEn}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <p className="absolute bottom-2 left-0 right-0 text-white text-xs font-semibold text-center px-2">
                    {lang === "ar" ? dest.titleAr : dest.titleEn}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
