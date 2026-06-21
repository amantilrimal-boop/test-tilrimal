import { Outlet, Link, useLocation, Navigate } from "react-router-dom";
import { LayoutDashboard, MapPin, Tag, MessageSquare, Settings, LogOut, Menu } from "lucide-react";
import { useState } from "react";
import { useLang } from "@/lib/lang-context.tsx";
import { t } from "@/lib/i18n.ts";
import { useAuth } from "@/hooks/use-auth.ts";
import { Skeleton } from "@/components/ui/skeleton.tsx";

const navItems = [
  { key: "admin.bookings", href: "/admin/bookings", icon: MapPin },
  { key: "admin.dashboard", href: "/admin", icon: LayoutDashboard },
  { key: "admin.destinations", href: "/admin/destinations", icon: MapPin },
  { key: "admin.offers", href: "/admin/offers", icon: Tag },
  { key: "admin.messages", href: "/admin/messages", icon: MessageSquare },
  { key: "admin.settings", href: "/admin/settings", icon: Settings },
  { key: "admin.content", href: "/admin/content-import", icon: MapPin },
];

function AdminNav({ onClose }: { onClose?: () => void }) {
  const { lang } = useLang();
  const { signout } = useAuth();
  const location = useLocation();

  const isActive = (href: string) =>
    href === "/admin" ? location.pathname === "/admin" : location.pathname.startsWith(href) && href !== "/admin";

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gold rounded-full flex items-center justify-center shrink-0">
            <span className="text-navy font-bold text-xs">TC</span>
          </div>
          <div>
            <div className="text-sidebar-foreground font-bold text-sm">{lang === "ar" ? "لوحة التحكم" : "Admin Panel"}</div>
            <div className="text-sidebar-foreground/40 text-xs">{lang === "ar" ? "التلال والرمال" : "Tilal Rimal"}</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.key}
            to={item.href}
            onClick={onClose}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              isActive(item.href)
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            }`}
          >
            <item.icon className="w-4 h-4 shrink-0" />
            {t(item.key, lang)}
          </Link>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-sidebar-border">
        <button
          onClick={() => signout()}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          {lang === "ar" ? "تسجيل الخروج" : "Sign Out"}
        </button>
      </div>
    </div>
  );
}

function AdminLayoutInner() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, loading, logout } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-sm text-muted-foreground">Loading…</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }

  if (user.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-6">
        <div className="max-w-md w-full bg-card border border-border rounded-3xl p-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p className="text-muted-foreground mb-6">You do not have permission to access the admin panel.</p>
          <button
            onClick={logout}
            className="inline-flex items-center justify-center rounded-full bg-gold px-5 py-2 text-sm font-semibold text-navy hover:bg-amber-500"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-56 bg-sidebar flex-col shrink-0 border-e border-sidebar-border">
        <AdminNav />
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute start-0 top-0 bottom-0 w-56 bg-sidebar flex flex-col">
            <AdminNav onClose={() => setSidebarOpen(false)} />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
        {/* Mobile topbar */}
        <div className="md:hidden flex items-center gap-3 px-4 py-3 border-b border-border bg-card">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-1.5 rounded-md hover:bg-muted cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
                <span className="font-bold text-sm">Tilal Rimal Admin</span>
        </div>

        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default function AdminLayout() {
  return <AdminLayoutInner />;
}
