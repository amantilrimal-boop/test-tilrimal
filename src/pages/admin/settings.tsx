import { useState, useEffect } from "react";
import { useLang } from "@/lib/lang-context.tsx";
import { toast } from "sonner";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";
import { Save } from "lucide-react";
import { fetchSettings, setSetting } from "@/lib/api.ts";

const SETTING_KEYS = [
  { key: "company_name", labelAr: "اسم الشركة (إنجليزي)", labelEn: "Company Name (English)" },
  { key: "company_name_ar", labelAr: "اسم الشركة (عربي)", labelEn: "Company Name (Arabic)" },
  { key: "phone", labelAr: "رقم الهاتف", labelEn: "Phone Number" },
  { key: "email", labelAr: "البريد الإلكتروني", labelEn: "Email" },
  { key: "address_ar", labelAr: "العنوان (عربي)", labelEn: "Address (Arabic)" },
  { key: "address_en", labelAr: "العنوان (إنجليزي)", labelEn: "Address (English)" },
  { key: "facebook", labelAr: "فيسبوك", labelEn: "Facebook URL" },
  { key: "instagram", labelAr: "إنستغرام", labelEn: "Instagram URL" },
  { key: "twitter", labelAr: "تويتر", labelEn: "Twitter URL" },
  { key: "whatsapp", labelAr: "واتساب", labelEn: "WhatsApp Number" },
];

export default function AdminSettings() {
  const { lang } = useLang();
  const [form, setForm] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSettings().then(setForm).catch(() => setForm({}));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      for (const { key } of SETTING_KEYS) {
        if (form[key] !== undefined) {
          await setSetting({ key, value: form[key] });
        }
      }
      toast.success(lang === "ar" ? "تم حفظ الإعدادات" : "Settings saved");
    } catch {
      toast.error(lang === "ar" ? "حدث خطأ" : "Error saving");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">{lang === "ar" ? "الإعدادات" : "Settings"}</h1>
        <p className="text-muted-foreground text-sm mt-1">
          {lang === "ar" ? "إدارة معلومات الشركة والتواصل الاجتماعي" : "Manage company info and social links"}
        </p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SETTING_KEYS.map(({ key, labelAr, labelEn }) => (
            <div key={key}>
              <Label htmlFor={key}>{lang === "ar" ? labelAr : labelEn}</Label>
              <Input
                id={key}
                value={form[key] ?? ""}
                onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                className="mt-1"
                placeholder={key.includes("url") || key.includes("facebook") || key.includes("instagram") || key.includes("twitter") ? "https://..." : ""}
              />
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <Button
            onClick={handleSave}
            disabled={saving}
            className="bg-gold hover:bg-amber-500 text-navy font-bold border-none gap-2"
          >
            <Save className="w-4 h-4" />
            {saving ? "..." : (lang === "ar" ? "حفظ الإعدادات" : "Save Settings")}
          </Button>
        </div>
      </div>
    </div>
  );
}
