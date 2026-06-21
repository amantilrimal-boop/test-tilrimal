import { Link } from "react-router-dom";
import { useLang } from "@/lib/lang-context.tsx";

export default function NotFound() {
  const { lang } = useLang();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-navy mb-2">404</h1>
        <p className="text-xl text-foreground mb-6">
          {lang === "ar" ? "الصفحة غير موجودة" : "Page Not Found"}
        </p>
        <Link
          to="/"
          className="inline-block bg-gold hover:bg-amber-600 text-navy font-bold px-6 py-3 rounded-md transition-colors"
        >
          {lang === "ar" ? "العودة للرئيسية" : "Back to Home"}
        </Link>
      </div>
    </div>
  );
}
