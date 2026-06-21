import { useEffect, useState } from "react";
import { useLang } from "@/lib/lang-context.tsx";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, X, Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Textarea } from "@/components/ui/textarea.tsx";
import { Label } from "@/components/ui/label.tsx";
import {
  createDestination,
  deleteDestination,
  fetchDestinations,
  updateDestination,
} from "@/lib/api.ts";
import type { Destination } from "@/lib/types.ts";

type FormData = {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  image: string;
  featured: boolean;
  slug: string;
};

const empty: FormData = {
  titleAr: "",
  titleEn: "",
  descriptionAr: "",
  descriptionEn: "",
  image: "",
  featured: false,
  slug: "",
};

function toSlug(str: string) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function AdminDestinations() {
  const { lang } = useLang();
  const [destinations, setDestinations] = useState<Destination[] | undefined>(undefined);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState<FormData>(empty);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadDestinations();
  }, []);

  const loadDestinations = async () => {
    try {
      const data = await fetchDestinations();
      setDestinations(data);
    } catch {
      setDestinations([]);
    }
  };

  const openCreate = () => {
    setForm(empty);
    setEditId(null);
    setShowForm(true);
  };

  const openEdit = (d: Destination) => {
    setForm({
      titleAr: d.titleAr,
      titleEn: d.titleEn,
      descriptionAr: d.descriptionAr,
      descriptionEn: d.descriptionEn,
      image: d.image,
      featured: d.featured,
      slug: d.slug,
    });
    setEditId(d.id);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditId(null);
    setForm(empty);
  };

  const handleSave = async () => {
    if (!form.titleAr || !form.titleEn || !form.image) {
      toast.error(lang === "ar" ? "يرجى ملء الحقول المطلوبة" : "Please fill required fields");
      return;
    }
    const slug = form.slug || toSlug(form.titleEn);
    setSaving(true);

    try {
      if (editId !== null) {
        await updateDestination({ id: editId, ...form, slug });
        toast.success(lang === "ar" ? "تم التحديث" : "Updated successfully");
      } else {
        await createDestination({ ...form, slug });
        toast.success(lang === "ar" ? "تمت الإضافة" : "Added successfully");
      }
      closeForm();
      loadDestinations();
    } catch {
      toast.error(lang === "ar" ? "حدث خطأ" : "An error occurred");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm(lang === "ar" ? "هل أنت متأكد من الحذف؟" : "Are you sure you want to delete?")) return;
    try {
      await deleteDestination(id);
      toast.success(lang === "ar" ? "تم الحذف" : "Deleted");
      loadDestinations();
    } catch {
      toast.error(lang === "ar" ? "حدث خطأ" : "Error");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">{lang === "ar" ? "الوجهات السياحية" : "Destinations"}</h1>
        <Button onClick={openCreate} className="bg-gold hover:bg-amber-500 text-navy font-bold border-none gap-2">
          <Plus className="w-4 h-4" />
          {lang === "ar" ? "إضافة وجهة" : "Add Destination"}
        </Button>
      </div>

      {showForm && (
        <div className="bg-card border border-border rounded-xl p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">
              {editId !== null ? (lang === "ar" ? "تعديل الوجهة" : "Edit Destination") : (lang === "ar" ? "إضافة وجهة جديدة" : "Add New Destination")}
            </h2>
            <button onClick={closeForm} className="p-1 rounded hover:bg-muted cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>العنوان بالعربي *</Label>
              <Input value={form.titleAr} onChange={(e) => setForm((f) => ({ ...f, titleAr: e.target.value }))} className="mt-1" placeholder="إيطاليا واليونان" />
            </div>
            <div>
              <Label>Title in English *</Label>
              <Input
                value={form.titleEn}
                onChange={(e) => setForm((f) => ({ ...f, titleEn: e.target.value, slug: toSlug(e.target.value) }))}
                className="mt-1"
                placeholder="Italy & Greece"
              />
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
              <Label>Image URL *</Label>
              <Input value={form.image} onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))} className="mt-1" placeholder="https://..." />
            </div>
            <div>
              <Label>Slug</Label>
              <Input value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} className="mt-1" placeholder="italy-greece" />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="featured"
                checked={form.featured}
                onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
                className="cursor-pointer"
              />
              <Label htmlFor="featured" className="cursor-pointer">{lang === "ar" ? "وجهة مميزة" : "Featured Destination"}</Label>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <Button onClick={handleSave} disabled={saving} className="bg-gold hover:bg-amber-500 text-navy font-bold border-none gap-2">
              <Check className="w-4 h-4" />
              {saving ? "..." : lang === "ar" ? "حفظ" : "Save"}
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
                <th className="text-start px-4 py-3 font-medium text-muted-foreground hidden md:table-cell">Slug</th>
                <th className="text-start px-4 py-3 font-medium text-muted-foreground hidden sm:table-cell">{lang === "ar" ? "مميز" : "Featured"}</th>
                <th className="text-end px-4 py-3 font-medium text-muted-foreground">{lang === "ar" ? "إجراءات" : "Actions"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {destinations === undefined ? (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">...</td></tr>
              ) : destinations.length === 0 ? (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">{lang === "ar" ? "لا توجد وجهات" : "No destinations"}</td></tr>
              ) : destinations.map((dest) => (
                <tr key={dest.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <img src={dest.image} alt="" className="w-12 h-9 object-cover rounded" onError={(e)=>{(e.currentTarget as HTMLImageElement).src = '/src/assets/placeholder.svg'}} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium">{lang === "ar" ? dest.titleAr : dest.titleEn}</div>
                    <div className="text-muted-foreground text-xs">{lang === "ar" ? dest.titleEn : dest.titleAr}</div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell text-muted-foreground text-xs">{dest.slug}</td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    {dest.featured && <Star className="w-4 h-4 text-gold fill-gold" />}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEdit(dest)} className="p-1.5 hover:bg-muted rounded cursor-pointer text-muted-foreground hover:text-foreground">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(dest.id)} className="p-1.5 hover:bg-red-50 rounded cursor-pointer text-muted-foreground hover:text-destructive">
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
