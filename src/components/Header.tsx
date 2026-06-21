import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Globe, Phone } from "lucide-react";
import { useLang } from "@/lib/lang-context.tsx";
import { t } from "@/lib/i18n.ts";

const navLinks = [
  { key: "nav.home", href: "/" },
  { key: "nav.destinations", href: "/destinations" },
  { key: "nav.offers", href: "/offers" },
  { key: "nav.about", href: "/about" },
  { key: "nav.contact", href: "/contact" },
];

export default function Header() {
  const { lang, setLang, dir } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const isActive = (href: string) =>
    href === "/" ? location.pathname === "/" : location.pathname.startsWith(href);

  return (
    <>
      {/* Top bar */}
      <div className="bg-navy text-white text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Phone className="w-3 h-3 text-gold" />
            <span className="text-gold font-medium">+966 50 000 0000</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 shrink-0">
              <img src="/logo.svg" alt="Tilal Rimal" className="w-20 h-14tr rounded-full" />
              <div className={dir === "rtl" ? "text-right" : "text-left"}>
                <div className="font-bold text-navy text-lg leading-tight">
                  {lang === "ar" ? "التلال والرمال" : "Tilal Rimal"}
                </div>
                <div className="text-[10px] text-gold font-medium uppercase tracking-widest">
                  {lang === "ar" ? "للسياحة والسفر" : "Tourism"}
                </div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.key}
                  to={link.href}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive(link.href)
                      ? "text-gold border-b-2 border-gold bg-amber-50/50"
                      : "text-foreground hover:text-gold hover:bg-amber-50/30"
                  }`}
                >
                  {t(link.key, lang)}
                </Link>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* Language switcher */}
              <button
                onClick={() => setLang(lang === "ar" ? "en" : "ar")}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-sm font-medium hover:bg-amber-50 hover:border-gold transition-all cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-gold" />
                <span className="text-navy">{lang === "ar" ? "EN" : "عربي"}</span>
              </button>

              {/* Book now CTA - desktop */}
              <Link
                to="/contact"
                className="hidden sm:inline-flex items-center justify-center bg-gold hover:bg-amber-600 text-navy font-bold border-none shadow-md rounded-md px-4 py-2 text-sm"
              >
                {t("buttons.bookNow", lang)}
              </Link>

              {/* Mobile menu btn */}
              <button
                className="md:hidden p-2 rounded-md hover:bg-muted cursor-pointer"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-border bg-white overflow-hidden"
            >
              <nav className="px-4 py-3 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.key}
                    to={link.href}
                    className={`px-4 py-3 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                      isActive(link.href)  
                        ? "text-gold bg-amber-50"
                        : "text-foreground hover:text-gold hover:bg-amber-50"
                    }`}
                  >
                    {t(link.key, lang)}
                  </Link>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
