import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Clock, MapPin, DollarSign } from "lucide-react";
import { useLang } from "@/lib/lang-context.tsx";
import { t } from "@/lib/i18n.ts";
import type { Offer } from "@/lib/types.ts";
import ImageWithFallback from "@/components/ImageWithFallback.tsx";

type OfferCardProps = {
  offer: Offer;
  index?: number;
  onSelect?: (id: number) => void;
  selected?: boolean;
  onFilterDestination?: (country: string) => void;
};

export default function OfferCard({ offer, index = 0 }: OfferCardProps) {
  const { lang } = useLang();

  // accept optional props via rest (TypeScript loosened by any)
  const anyProps = (arguments[0] as any) || {};
  const onSelect = anyProps.onSelect as ((id: number) => void) | undefined;
  const selected = anyProps.selected as boolean | undefined;
  const onFilterDestination = anyProps.onFilterDestination as ((country: string) => void) | undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image */}
        <div className="relative h-56 overflow-hidden bg-muted">
        <ImageWithFallback
          src={offer.image}
          alt={lang === "ar" ? offer.titleAr : offer.titleEn}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        {/* Price badge */}
        <div className="absolute top-3 end-3 bg-gold text-navy font-bold px-3 py-1.5 rounded-full text-sm shadow-lg">
          ${offer.price}
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <h3
          className="font-bold text-foreground text-lg mb-2 group-hover:text-gold transition-colors"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {lang === "ar" ? offer.titleAr : offer.titleEn}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 mb-4">
          {lang === "ar" ? offer.descriptionAr : offer.descriptionEn}
        </p>

        {/* Meta */}
        <div className="flex flex-wrap gap-3 mb-5">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="w-3.5 h-3.5 text-gold" />
            <span>{offer.duration}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="w-3.5 h-3.5 text-gold" />
            <button onClick={() => onFilterDestination && onFilterDestination(offer.country)} className="text-xs text-muted-foreground hover:underline">{offer.country}</button>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <DollarSign className="w-3.5 h-3.5 text-gold" />
            <span>{lang === "ar" ? "للفرد" : "per person"}</span>
          </div>
        </div>

        {onSelect ? (
          <button
            onClick={() => onSelect(offer.id)}
            aria-pressed={selected}
            className={`block w-full text-center ${selected ? 'bg-gold text-navy ring-2 ring-gold' : 'bg-navy text-white hover:bg-gold hover:text-navy'} font-bold py-2.5 rounded-md transition-all cursor-pointer text-sm`}
          >
            {selected ? (lang === 'ar' ? 'محدد' : 'Selected') : t("buttons.bookNow", lang)}
          </button>
        ) : (
          <Link
            to={`/book/${offer.slug}?offerId=${offer.id}`}
            className="block w-full text-center bg-navy hover:bg-gold hover:text-navy text-white font-bold py-2.5 rounded-md transition-all cursor-pointer text-sm"
          >
            {t("buttons.bookNow", lang)}
          </Link>
        )}
      </div>
    </motion.div>
  );
}
