import { useState, useEffect } from "react";
import { useLang } from "@/lib/lang-context.tsx";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Textarea } from "@/components/ui/textarea.tsx";
import { Label } from "@/components/ui/label.tsx";
import {
  createOffer,
  deleteOffer,
  fetchOffers,
  updateOffer,
} from "@/lib/api.ts";
import type { Offer } from "@/lib/types.ts";

type FormData = {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  price: string;
  duration: string;
  country: string;
  image: string;
  featured: boolean;
  slug: string;
};

const empty: FormData = {
  titleAr: "", titleEn: "", descriptionAr: "", descriptionEn: "",
  price: "", duration: "", country: "", image: "", featured: false, slug: "",
};

function toSlug(str: string) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function AdminOffers() {
  const { lang } = useLang();
  const [offers, setOffers] = useState<Offer[] | undefined>(undefined);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState<FormData>(empty);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchOffers().then(setOffers).catch(() => setOffers([]));
  }, []);

  const openCreate = () => { setForm(empty); setEditId(null); setShowForm(true); };
  const openEdit = (o: Offer) => {
    setForm({
      titleAr: o.titleAr,
      titleEn: o.titleEn,
      descriptionAr: o.descriptionAr,
      descriptionEn: o.descriptionEn,
      price: String(o.price),
      duration: o.duration,
      country: o.country,
      image: o.image,
      featured: o.featured,
      slug: o.slug,
    });
    setEditId(o.id);
    setShowForm(true);
  };
  const closeForm = () => { setShowForm(false); setEditId(null); setForm(empty); };

  const handleSave = async () => {
    if (!form.titleAr || !form.titleEn || !form.image || !form.price) {
      toast.error(lang === "ar" ? "يرجى ملء الحقول المطلوبة" : "Please fill required fields");
      return;
    }
    const slug = form.slug || toSlug(form.titleEn);
    const price = Number(form.price);
    if (isNaN(price)) {
      toast.error(lang === "ar" ? "السعر غير صحيح" : "Invalid price");
      return;
    }
    setSaving(true);
    try {
      if (editId !== null) {
        await updateOffer({ id: editId, ...form, price, slug });
        toast.success(lang === "ar" ? "تم التحديث" : "Updated");
      } else {
        await createOffer({ ...form, price, slug });
        toast.success(lang === "ar" ? "تمت الإضافة" : "Added");
      }
      closeForm();
      fetchOffers().then(setOffers).catch(() => setOffers([]));
    } catch {
      toast.error(lang === "ar" ? "حدث خطأ" : "Error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm(lang === "ar" ? "هل أنت متأكد من الحذف؟" : "Are you sure?")) return;
    try {
      await deleteOffer(id);
      toast.success(lang === "ar" ? "تم الحذف" : "Deleted");
      setOffers((current) => current?.filter((offer) => offer.id !== id));
    } catch {
      toast.error("Error");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">{lang === "ar" ? "العروض السياحية" : "Tourism Offers"}</h1>
        <Button onClick={openCreate} className="bg-gold hover:bg-amber-500 text-navy font-bold border-none gap-2">
          <Plus className="w-4 h-4" />
          {lang === "ar" ? "إضافة عرض" : "Add Offer"}
        </Button>
      </div>

      {showForm && (
        <div className="bg-card border border-border rounded-xl p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">{editId ? (lang === "ar" ? "تعديل العرض" : "Edit Offer") : (lang === "ar" ? "إضافة عرض جديد" : "Add New Offer")}</h2>
            <button onClick={closeForm} className="p-1 rounded hover:bg-muted cursor-pointer"><X className="w-4 h-4" /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>العنوان بالعربي *</Label>
              <Input value={form.titleAr} onChange={(e) => setForm((f) => ({ ...f, titleAr: e.target.value }))} className="mt-1" />
            </div>
            <div>
              <Label>Title in English *</Label>
              <Input value={form.titleEn} onChange={(e) => setForm((f) => ({ ...f, titleEn: e.target.value, slug: toSlug(e.target.value) }))} className="mt-1" />
            </div>
            <div className="md:col-span-2">
              <Label>الوصف بالعربي</Label>
              <Textarea value={form.descriptionAr} onChange={(e) => setForm((f) => ({ ...f, descriptionAr: e.target.value }))} className="mt-1" rows={3} />
            </div>
            <div className="md:col-span-2">
              <Label>Description in English</Label>
              <Textarea value={form.descriptionEn} onChange={(e) => setForm((f) => ({ ...f, descriptionEn: e.target.value }))} className="mt-1" rows={3} />
            </div>
            <div>
              <Label>Price (USD) *</Label>
              <Input type="number" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} className="mt-1" placeholder="1299" />
            </div>
            <div>
              <Label>Duration</Label>
              <Input value={form.duration} onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))} className="mt-1" placeholder="10 Days / 10 أيام" />
            </div>
            <div>
              <Label>Country</Label>
              <Input value={form.country} onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))} className="mt-1" placeholder="Europe" />
            </div>
            <div>
              <Label>Image URL *</Label>
              <Input value={form.image} onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))} className="mt-1" placeholder="https://..." />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="featured-offer" checked={form.featured} onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))} className="cursor-pointer" />
              <Label htmlFor="featured-offer" className="cursor-pointer">{lang === "ar" ? "عرض مميز" : "Featured Offer"}</Label>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <Button onClick={handleSave} disabled={saving} className="bg-gold hover:bg-amber-500 text-navy font-bold border-none gap-2">
              <Check className="w-4 h-4" />
              {saving ? "..." : (lang === "ar" ? "حفظ" : "Save")}
            </Button>
            <Button variant="secondary" onClick={closeForm}>{lang === "ar" ? "إلغاء" : "Cancel"}</Button>
          </div>
        </div>
      )}

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="text-start px-4 py-3 font-medium text-muted-foreground">{lang === "ar" ? "الصورة" : "Image"}</th>
                <th className="text-start px-4 py-3 font-medium text-muted-foreground">{lang === "ar" ? "العنوان" : "Title"}</th>
                <th className="text-start px-4 py-3 font-medium text-muted-foreground hidden sm:table-cell">{lang === "ar" ? "السعر" : "Price"}</th>
                <th className="text-start px-4 py-3 font-medium text-muted-foreground hidden md:table-cell">{lang === "ar" ? "المدة" : "Duration"}</th>
                <th className="text-end px-4 py-3 font-medium text-muted-foreground">{lang === "ar" ? "إجراءات" : "Actions"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {offers === undefined ? (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">...</td></tr>
              ) : offers.length === 0 ? (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">{lang === "ar" ? "لا توجد عروض" : "No offers"}</td></tr>
              ) : offers.map((offer) => (
                <tr key={offer.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <img src={offer.image} alt="" className="w-12 h-9 object-cover rounded" onError={(e)=>{(e.currentTarget as HTMLImageElement).src = '/src/assets/placeholder.svg'}} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium">{lang === "ar" ? offer.titleAr : offer.titleEn}</div>
                    <div className="text-muted-foreground text-xs">{offer.country}</div>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell font-medium text-gold">${offer.price}</td>
                  <td className="px-4 py-3 hidden md:table-cell text-muted-foreground">{offer.duration}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEdit(offer)} className="p-1.5 hover:bg-muted rounded cursor-pointer text-muted-foreground hover:text-foreground">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(offer.id)} className="p-1.5 hover:bg-red-50 rounded cursor-pointer text-muted-foreground hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
