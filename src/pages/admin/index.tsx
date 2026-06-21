import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useLang } from "@/lib/lang-context.tsx";
import { MapPin, Tag, MessageSquare, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { fetchDestinations, fetchOffers, fetchMessages } from "@/lib/api.ts";
import type { ContactMessage, Destination, Offer } from "@/lib/types.ts";

export default function AdminDashboard() {
  const { lang } = useLang();
  const [destinations, setDestinations] = useState<Destination[] | undefined>(undefined);
  const [offers, setOffers] = useState<Offer[] | undefined>(undefined);
  const [messages, setMessages] = useState<ContactMessage[] | undefined>(undefined);

  useEffect(() => {
    fetchDestinations().then(setDestinations).catch(() => setDestinations([]));
    fetchOffers().then(setOffers).catch(() => setOffers([]));
    fetchMessages().then(setMessages).catch(() => setMessages([]));
  }, []);

  const unread = messages?.filter((m) => !m.read).length ?? 0;

  const stats = [
    {
      icon: MapPin,
      label: lang === "ar" ? "الوجهات" : "Destinations",
      value: destinations?.length ?? "...",
      href: "/admin/destinations",
      color: "text-blue-500",
      bg: "bg-blue-50",
    },
    {
      icon: Tag,
      label: lang === "ar" ? "العروض" : "Offers",
      value: offers?.length ?? "...",
      href: "/admin/offers",
      color: "text-amber-500",
      bg: "bg-amber-50",
    },
    {
      icon: MessageSquare,
      label: lang === "ar" ? "الرسائل" : "Messages",
      value: messages?.length ?? "...",
      href: "/admin/messages",
      color: "text-green-500",
      bg: "bg-green-50",
    },
    {
      icon: Mail,
      label: lang === "ar" ? "غير مقروءة" : "Unread",
      value: unread,
      href: "/admin/messages",
      color: "text-red-500",
      bg: "bg-red-50",
    },
    {
      icon: MapPin,
      label: lang === "ar" ? "الحجوزات" : "Bookings",
      value: "—",
      href: "/admin/bookings",
      color: "text-indigo-500",
      bg: "bg-indigo-50",
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">{lang === "ar" ? "لوحة التحكم" : "Dashboard"}</h1>
        <p className="text-muted-foreground text-sm mt-1">
          {lang === "ar" ? "مرحباً بك في لوحة تحكم التلال والرمال" : "Welcome to Tilal Rimal admin panel"}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.08 }}
          >
            <Link
              to={stat.href}
              className="block bg-card border border-border rounded-xl p-5 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center mb-3`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-muted-foreground text-sm mt-0.5">{stat.label}</div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Recent messages */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">{lang === "ar" ? "آخر الرسائل" : "Recent Messages"}</h2>
          <Link to="/admin/messages" className="text-gold text-sm hover:underline cursor-pointer">
            {lang === "ar" ? "عرض الكل" : "View All"}
          </Link>
        </div>
        {messages === undefined ? (
          <div className="text-muted-foreground text-sm">...</div>
        ) : messages.length === 0 ? (
          <div className="text-muted-foreground text-sm text-center py-6">
            {lang === "ar" ? "لا توجد رسائل بعد" : "No messages yet"}
          </div>
        ) : (
          <div className="space-y-3">
            {messages.slice(0, 5).map((msg) => (
              <div key={msg.id} className="flex items-start gap-3 py-2 border-b border-border last:border-0">
                <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${!msg.read ? "bg-red-400" : "bg-muted"}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{msg.name} — {msg.subject}</p>
                  <p className="text-xs text-muted-foreground truncate">{msg.email}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
