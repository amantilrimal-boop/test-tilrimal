import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { useLang } from "@/lib/lang-context.tsx";
import { t } from "@/lib/i18n.ts";
import ImageWithFallback from "@/components/ImageWithFallback.tsx";

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920",
    titleAr: "اكتشف العالم معنا",
    titleEn: "Discover the World With Us",
    subtitleAr: "وجهات سياحية استثنائية وعروض لا تُضاهى",
    subtitleEn: "Exceptional destinations and unbeatable travel offers",
    dest: "Italy",
  },
  {
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920",
    titleAr: "اليونان الساحرة",
    titleEn: "Enchanting Greece",
    subtitleAr: "سانتوريني وما أدراك ما سانتوريني",
    subtitleEn: "Santorini, the crown jewel of the Mediterranean",
    dest: "Greece",
  },
  {
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920",
    titleAr: "فيتنام الخضراء",
    titleEn: "Green Vietnam",
    subtitleAr: "خليج هالونغ وسحر جنوب شرق آسيا",
    subtitleEn: "Ha Long Bay and the magic of Southeast Asia",
    dest: "Vietnam",
  },
  {
    image: "https://images.unsplash.com/photo-1586500036706-41963de24d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920",
    titleAr: "جنة المالديف",
    titleEn: "Maldives Paradise",
    subtitleAr: "المياه الفيروزية والشعاب المرجانية الخلابة",
    subtitleEn: "Turquoise waters and stunning coral reefs",
    dest: "Maldives",
  },
];

export default function HeroSlider() {
  const { lang, dir } = useLang();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + heroSlides.length) % heroSlides.length);
  const next = () => setCurrent((c) => (c + 1) % heroSlides.length);

  return (
    <div className="relative h-[75vh] min-h-[500px] overflow-hidden bg-navy">
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <ImageWithFallback
            src={heroSlides[current].image}
            alt={heroSlides[current].dest}
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/50 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <motion.div
            key={`content-${current}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className={`max-w-2xl ${dir === "rtl" ? "text-right" : "text-left"}`}
          >
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-4 h-4 text-gold" />
              <span className="text-gold text-sm font-medium uppercase tracking-widest">
                {heroSlides[current].dest}
              </span>
            </div>
            <h1
              className="text-4xl md:text-6xl font-bold text-white text-balance leading-tight mb-4"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {lang === "ar" ? heroSlides[current].titleAr : heroSlides[current].titleEn}
            </h1>
            <p className="text-white/80 text-lg md:text-xl mb-8 text-balance">
              {lang === "ar" ? heroSlides[current].subtitleAr : heroSlides[current].subtitleEn}
            </p>
            <div className="flex gap-3 flex-wrap">
              <Link
                to="/destinations"
                className="bg-gold hover:bg-amber-500 text-navy font-bold px-6 py-3 rounded-md transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer text-sm md:text-base"
              >
                {t("hero.cta", lang)}
              </Link>
              <Link
                to="/offers"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-medium px-6 py-3 rounded-md border border-white/30 transition-all cursor-pointer text-sm md:text-base"
              >
                {t("sections.tourismOffers", lang)}
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={dir === "rtl" ? next : prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-gold/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={dir === "rtl" ? prev : next}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-gold/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all cursor-pointer ${
              i === current ? "w-6 h-2 bg-gold" : "w-2 h-2 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
