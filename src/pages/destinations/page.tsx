import { motion } from "motion/react";
import { useLang } from "@/lib/lang-context.tsx";
import { t } from "@/lib/i18n.ts";
import DestinationCard from "@/components/DestinationCard.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import useDestinationsFallback from "@/hooks/useDestinationsFallback.tsx";

export default function DestinationsPage() {
  const { lang } = useLang();
  const destinations = useDestinationsFallback();

  return (
    <div>
      {/* Page hero */}
      <div className="relative h-52 md:h-64 bg-navy flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200')" }}
        />
        <div className="relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-12 bg-gold" />
              <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                {lang === "ar" ? "استكشف العالم" : "Explore the World"}
              </span>
              <div className="h-px w-12 bg-gold" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: "var(--font-sans)" }}>
              {t("nav.destinations", lang)}
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        {destinations === undefined ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-72 rounded-xl" />
            ))}
          </div>
        ) : destinations.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            {lang === "ar" ? "لا توجد وجهات حتى الآن" : "No destinations yet"}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {destinations.map((dest, i) => (
              <DestinationCard key={dest._id} destination={dest} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
