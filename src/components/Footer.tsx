import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import { useLang } from "@/lib/lang-context.tsx";
import { t } from "@/lib/i18n.ts";

const quickLinks = [
  { key: "nav.destinations", href: "/destinations" },
  { key: "nav.offers", href: "/offers" },
  { key: "nav.visa", href: "/visa" },
  { key: "nav.travelRequirements", href: "/travel-requirements" },
];

export default function Footer() {
  const { lang } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                <span className="text-navy font-bold text-sm">TR</span>
              </div>
              <div>
                <div className="font-bold text-white text-lg leading-tight">
                  {lang === "ar" ? "التلال والرمال للسياحة" : "Tilal Rimal Tourism"}
                </div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              {lang === "ar"
                ? "نقدم لكم أفضل التجارب السياحية حول العالم."
                : "We offer you the best tourism experiences around the world."}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-gold font-semibold mb-4 text-sm uppercase tracking-wider">
              {t("footer.quickLinks", lang)}
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    to={link.href}
                    className="text-white/60 hover:text-gold text-sm transition-colors cursor-pointer"
                  >
                    {t(link.key, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-gold font-semibold mb-4 text-sm uppercase tracking-wider">
              {t("footer.contactInfo", lang)}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-white/60 text-sm">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>{lang === "ar" ? "جدة، المملكة العربية السعودية" : "Jeddah, Saudi Arabia"}</span>
              </li>
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>+966547305060</span>
              </li>
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>Info@tilalr.com</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h3 className="text-gold font-semibold mb-4 text-sm uppercase tracking-wider">
              {lang === "ar" ? "ابدأ رحلتك" : "Start Your Journey"}
            </h3>
            <p className="text-white/60 text-sm mb-4">
              {lang === "ar"
                ? "تواصل معنا اليوم."
                : "Contact us today."}
            </p>
            <Link
              to="/contact"
              className="inline-block bg-gold hover:bg-amber-500 text-navy font-bold px-5 py-2.5 rounded-md text-sm transition-colors cursor-pointer"
            >
              {t("buttons.bookNow", lang)}
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-center">
          <p className="text-white/40 text-sm">
            © {year} {lang === "ar" ? "التلال والرمال" : "Tilal Rimal"}. {t("footer.rights", lang)}.
          </p>
        </div>
      </div>
    </footer>
  );
}
