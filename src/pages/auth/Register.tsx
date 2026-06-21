import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLang } from "@/lib/lang-context.tsx";
import { useAuth } from "@/hooks/use-auth.ts";
import { registerUser } from "@/lib/api.ts";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";
import { toast } from "sonner";

export default function RegisterPage() {
  const { lang } = useLang();
  const auth = useAuth();
  const navigate = useNavigate();
  const { loading } = auth;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [submitting, setSubmitting] = useState(false);

  const isAdmin = auth.user?.role === "admin";
  const allowRegister = !auth.user || isAdmin;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const result = await registerUser({ name, email, password, role });
      // if server returned token + user, store token and set user
      if ((result as any)?.token) {
        // login by setting token in localStorage and updating auth
        localStorage.setItem('traveler_auth_token', (result as any).token);
        // refresh auth context by reload
        location.href = '/';
        return;
      }
      toast.success(lang === "ar" ? "تم إنشاء الحساب" : "Account created successfully");
      if (!auth.user) {
        navigate("/auth/login", { replace: true });
      }
      setName("");
      setEmail("");
      setPassword("");
      setRole("user");
    } catch (error) {
      toast.error(lang === "ar" ? "حدث خطأ أثناء إنشاء الحساب" : "Unable to create account");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="p-6 text-center">...</div>;
  }

  if (!allowRegister) {
    return (
      <div className="max-w-md mx-auto mt-20 p-6 bg-card border border-border rounded-3xl shadow-sm text-center">
        <p>{lang === "ar" ? "غير مصرح بالوصول" : "You are not authorized to register users."}</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-card border border-border rounded-3xl shadow-sm">
      <h1 className="text-2xl font-bold mb-3">{lang === "ar" ? "إنشاء حساب" : "Register"}</h1>
      <p className="text-sm text-muted-foreground mb-6">
        {lang === "ar"
          ? "أنشئ حسابًا جديدًا لاستخدام لوحة الإدارة"
          : "Create a new account to manage the admin dashboard."}
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="name">{lang === "ar" ? "الاسم" : "Name"}</Label>
          <Input
            id="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            className="mt-1"
          />
        </div>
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
        <div>
          <Label htmlFor="role">{lang === "ar" ? "الدور" : "Role"}</Label>
          <select
            id="role"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
          >
            <option value="user">{lang === "ar" ? "مستخدم" : "User"}</option>
            <option value="admin">{lang === "ar" ? "مشرف" : "Admin"}</option>
            <option value="editor">{lang === "ar" ? "محرر" : "Editor"}</option>
          </select>
        </div>
        <Button type="submit" disabled={submitting} className="w-full bg-gold hover:bg-amber-500 text-navy font-bold border-none">
          {submitting ? "..." : lang === "ar" ? "إنشاء حساب" : "Register"}
        </Button>
      </form>
    </div>
  );
}
