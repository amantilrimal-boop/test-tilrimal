import { useState } from "react";
import { motion } from "motion/react";
import { useLang } from "@/lib/lang-context.tsx";
import { t } from "@/lib/i18n.ts";
import { toast } from "sonner";
import { MapPin, Phone, Mail, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Textarea } from "@/components/ui/textarea.tsx";
import { Label } from "@/components/ui/label.tsx";
import { sendContactMessage } from "@/lib/api.ts";

export default function ContactPage() {
  const { lang } = useLang();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error(lang === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : "Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      await sendContactMessage({
        name: form.name,
        email: form.email,
        phone: form.phone || undefined,
        subject: form.subject,
        message: form.message,
      });
      toast.success(t("contact.success", lang));
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      toast.error(lang === "ar" ? "حدث خطأ، يرجى المحاولة مجدداً" : "An error occurred, please try again");
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    { icon: MapPin, labelAr: "العنوان", labelEn: "Address", valueAr: "المملكة العربية السعودية، الرياض", valueEn: "Saudi Arabia, Riyadh" },
    { icon: Phone, labelAr: "الهاتف", labelEn: "Phone", valueAr: "+966 50 000 0000", valueEn: "+966 50 000 0000" },
    { icon: Mail, labelAr: "البريد الإلكتروني", labelEn: "Email", valueAr: "info@travelerclub.sa", valueEn: "info@travelerclub.sa" },
    { icon: MessageCircle, labelAr: "واتساب", labelEn: "WhatsApp", valueAr: "+966500000000", valueEn: "+966500000000" },
  ];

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
                {lang === "ar" ? "تواصل معنا" : "Get in Touch"}
              </span>
              <div className="h-px w-12 bg-gold" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: "var(--font-sans)" }}>
              {t("nav.contact", lang)}
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid md:grid-cols-5 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2"
          >
            <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-sans)" }}>
              {lang === "ar" ? "معلومات التواصل" : "Contact Information"}
            </h2>
            <div className="space-y-5 mb-8">
              {contactInfo.map((info, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center shrink-0">
                    <info.icon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-0.5">
                      {lang === "ar" ? info.labelAr : info.labelEn}
                    </p>
                    <p className="font-medium text-foreground">
                      {lang === "ar" ? info.valueAr : info.valueEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/966500000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold px-5 py-3 rounded-xl transition-all cursor-pointer w-full justify-center"
            >
              <MessageCircle className="w-5 h-5" />
              {lang === "ar" ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
            </a>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-3"
          >
            <div className="bg-card rounded-2xl shadow-lg p-6 md:p-8 border border-border">
              <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-sans)" }}>
                {lang === "ar" ? "أرسل لنا رسالة" : "Send Us a Message"}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">{t("contact.name", lang)} *</Label>
                    <Input
                      id="name"
                      placeholder={lang === "ar" ? "محمد أحمد" : "John Smith"}
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="mt-1"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">{t("contact.email", lang)} *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="example@gmail.com"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      className="mt-1"
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="phone">{t("contact.phone", lang)}</Label>
                  <Input
                    id="phone"
                    placeholder="+966 50 000 0000"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    className="mt-1"
                    dir="ltr"
                  />
                </div>
                <div>
                  <Label htmlFor="subject">{t("contact.subject", lang)} *</Label>
                  <Input
                    id="subject"
                    placeholder={lang === "ar" ? "الاستفسار عن رحلة إلى إيطاليا" : "Inquiry about a trip to Italy"}
                    value={form.subject}
                    onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    className="mt-1"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="message">{t("contact.message", lang)} *</Label>
                  <Textarea
                    id="message"
                    placeholder={lang === "ar" ? "اكتب رسالتك هنا..." : "Write your message here..."}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className="mt-1 min-h-28"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gold hover:bg-amber-500 text-navy font-bold border-none gap-2"
                >
                  <Send className="w-4 h-4" />
                  {loading ? (lang === "ar" ? "جاري الإرسال..." : "Sending...") : t("contact.send", lang)}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
