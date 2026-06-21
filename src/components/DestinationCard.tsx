import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { MapPin, ArrowRight } from "lucide-react";
import { useLang } from "@/lib/lang-context.tsx";
import { t } from "@/lib/i18n.ts";
import type { Destination } from "@/lib/types.ts";
import ImageWithFallback from "@/components/ImageWithFallback.tsx";
import { useEffect, useState } from "react";
import { fetchOffers } from "@/lib/api";

type DestinationCardProps = {
  destination: Destination;
  index?: number;
};

export default function DestinationCard({ destination, index = 0 }: DestinationCardProps) {
  const { lang, dir } = useLang();
  const [lowestPrice, setLowestPrice] = useState<number | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const offers = await fetchOffers();
        const related = offers.filter((o: any) => o.slug && destination.slug && o.slug.includes(destination.slug.split("-")[0]));
        if (!mounted) return;
        if (related.length === 0) {
          setLowestPrice(null);
        } else {
          const min = Math.min(...related.map((r: any) => Number(r.price || 0)));
          setLowestPrice(min);
        }
      } catch {
        if (mounted) setLowestPrice(null);
      }
    })();
    return () => { mounted = false; };
  }, [destination.slug]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
    >
      <Link to={`/destinations/${destination.slug}`}>
        {/* Image */}
        <div className="relative h-52 overflow-hidden bg-muted">
          <ImageWithFallback
            src={destination.image}
            alt={lang === "ar" ? destination.titleAr : destination.titleEn}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className={`absolute bottom-3 ${dir === "rtl" ? "right-3" : "left-3"} flex items-center gap-1.5`}>
            <MapPin className="w-3.5 h-3.5 text-gold" />
            <span className="text-white text-xs font-medium uppercase tracking-wide">
              {lang === "ar" ? destination.titleAr : destination.titleEn}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-4">
          <h3
            className="font-bold text-foreground text-lg mb-2 group-hover:text-gold transition-colors"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {lang === "ar" ? destination.titleAr : destination.titleEn}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 mb-4">
            {lang === "ar" ? destination.descriptionAr : destination.descriptionEn}
          </p>
          <div className="flex items-center justify-between">
            <div className={`flex items-center gap-1.5 text-gold text-sm font-medium ${dir === "rtl" ? "flex-row-reverse" : ""}`}>
              <span>{t("buttons.viewDetails", lang)}</span>
              <ArrowRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${dir === "rtl" ? "rotate-180 group-hover:-translate-x-1 group-hover:translate-x-0" : ""}`} />
            </div>
            <div className="text-sm text-muted-foreground">
              {lowestPrice ? `${new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(lowestPrice)} ${lang === 'ar' ? 'من' : 'From'}` : ''}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
