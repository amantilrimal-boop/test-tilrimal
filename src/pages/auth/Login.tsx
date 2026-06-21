import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLang } from "@/lib/lang-context.tsx";
import { useAuth } from "@/hooks/use-auth.ts";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";
import { toast } from "sonner";

export default function LoginPage() {
  const { lang } = useLang();
  const { user, loading, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      navigate("/admin", { replace: true });
    }
  }, [loading, user, navigate]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await login(email, password);
      navigate("/admin", { replace: true });
    } catch (error) {
      toast.error(lang === "ar" ? "البريد الإلكتروني أو كلمة المرور غير صحيحة" : "Invalid email or password");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-card border border-border rounded-3xl shadow-sm">
      <h1 className="text-2xl font-bold mb-3">{lang === "ar" ? "تسجيل الدخول" : "Sign In"}</h1>
      <p className="text-sm text-muted-foreground mb-6">
        {lang === "ar"
          ? "سجِّل دخولك للوصول إلى لوحة الإدارة"
          : "Sign in to access the admin dashboard."}
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="email">{lang === "ar" ? "البريد الإلكتروني" : "Email"}</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            className="mt-1"
          />
        </div>
        <div>
          <Label htmlFor="password">{lang === "ar" ? "كلمة المرور" : "Password"}</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            className="mt-1"
          />
        </div>
        <Button type="submit" disabled={submitting} className="w-full bg-gold hover:bg-amber-500 text-navy font-bold border-none">
          {submitting ? "..." : lang === "ar" ? "تسجيل الدخول" : "Sign In"}
        </Button>
      </form>
      <p className="text-sm text-muted-foreground mt-4">
        {lang === "ar" ? "ليس لديك حساب؟" : "Don’t have an account?"}{" "}
        <Link to="/auth/register" className="text-gold hover:underline">
          {lang === "ar" ? "إنشاء حساب" : "Register"}
        </Link>
      </p>
    </div>
  );
}
