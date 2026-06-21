import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useLang } from "@/lib/lang-context.tsx";
import { t } from "@/lib/i18n.ts";
import OfferCard from "@/components/OfferCard.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { fetchOffers, createBooking } from "@/lib/api.ts";
import type { Offer } from "@/lib/types.ts";

export default function OffersPage() {
  const { lang } = useLang();
  const [offers, setOffers] = useState<Offer[] | undefined>(undefined);
  const [selectedOfferId, setSelectedOfferId] = useState<number | null>(null);
  const [filterCountry, setFilterCountry] = useState<string | null>(null);
  const offersListRef = useRef<HTMLDivElement | null>(null);
  const [bookingMode, setBookingMode] = useState<'offer' | 'destination'>('offer');
  const [selectedCountryForBooking, setSelectedCountryForBooking] = useState<string | null>(null);

  const [form, setForm] = useState({
    offerId: null as number | null,
    destinationCountry: null as string | null,
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    roomType: 'Single',
    startDate: '',
    endDate: '',
    guests: 1,
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchOffers()
      .then(setOffers)
      .catch(() => setOffers([]));
  }, []);

  // Apply country filter when user clicks a destination tag (exposed later)
  const filteredOffers = filterCountry ? offers?.filter(o => o.country === filterCountry) : offers;

  // scroll to offers list whenever selection or filter changes
  useEffect(() => {
    if ((selectedOfferId || filterCountry) && offersListRef.current) {
      offersListRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [selectedOfferId, filterCountry]);

  // prefill form when an offer is selected from cards or list
  useEffect(() => {
    if (selectedOfferId) {
      setForm(f => ({ ...f, offerId: selectedOfferId }));
    }
  }, [selectedOfferId]);

  const handleFormChange = (patch: Partial<typeof form>) => setForm(f => ({ ...f, ...patch }));

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // compute totalAmount using selected offer price if available
      const offer = offers?.find(o => o.id === form.offerId);
      const totalAmount = offer ? offer.price * (form.guests || 1) : 0;

      await createBooking({
        offerId: form.offerId || undefined,
        startDate: form.startDate || undefined,
        endDate: form.endDate || undefined,
        guests: form.guests,
        totalAmount,
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        mobile: form.mobile,
        roomType: form.roomType,
      });

      alert(lang === 'ar' ? 'تم الحجز بنجاح' : 'Booking successful');
      setForm({ offerId: null, destinationCountry: null, firstName: '', lastName: '', email: '', mobile: '', roomType: 'Single', startDate: '', endDate: '', guests: 1 });
      setSelectedOfferId(null);
      setSelectedCountryForBooking(null);
      setFilterCountry(null);
    } catch (err: any) {
      console.error(err);
      alert(err?.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Page hero */}
      <div className="relative h-52 md:h-64 bg-navy flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1573299867162-6e895f64bf23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200')" }}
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
                {lang === "ar" ? "عروض حصرية" : "Exclusive Deals"}
              </span>
              <div className="h-px w-12 bg-gold" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: "var(--font-sans)" }}>
              {t("nav.offers", lang)}
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        {offers === undefined ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-96 rounded-xl" />
            ))}
          </div>
        ) : offers.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            {lang === "ar" ? "لا توجد عروض حتى الآن" : "No offers yet"}
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {offers.map((offer, i) => (
                  <OfferCard
                    key={offer.id}
                    offer={offer}
                    index={i}
                    onSelect={(id) => setSelectedOfferId(id)}
                    selected={selectedOfferId === offer.id}
                    onFilterDestination={(country) => setFilterCountry(country)}
                  />
                ))}
            </div>

            <div className="mt-8" ref={offersListRef}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xl font-semibold">{lang === 'ar' ? 'العروض المتاحة' : 'Available Offers'}</h2>
                <div className="flex items-center gap-2">
                  {(filterCountry || selectedOfferId) && (
                    <button
                      onClick={() => {
                        setFilterCountry(null);
                        setSelectedOfferId(null);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="px-3 py-1 bg-muted text-sm rounded border"
                    >
                      {lang === 'ar' ? 'إعادة' : 'Reset'}
                    </button>
                  )}
                </div>
              </div>
              {/* Inline booking panel */}
              <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <div className="p-4 bg-card rounded">
                    <div className="flex gap-3 mb-4">
                      <label className={`px-3 py-1 rounded cursor-pointer ${bookingMode === 'offer' ? 'bg-gold text-navy' : 'bg-muted'}`}>
                        <input type="radio" checked={bookingMode === 'offer'} onChange={() => setBookingMode('offer')} className="hidden" />
                        {lang === 'ar' ? 'اختر عرض' : 'Select Offer'}
                      </label>
                      <label className={`px-3 py-1 rounded cursor-pointer ${bookingMode === 'destination' ? 'bg-gold text-navy' : 'bg-muted'}`}>
                        <input type="radio" checked={bookingMode === 'destination'} onChange={() => setBookingMode('destination')} className="hidden" />
                        {lang === 'ar' ? 'اختر وجهة' : 'Select Destination'}
                      </label>
                    </div>

                    {bookingMode === 'offer' ? (
                      <div className="space-y-2">
                        <div className="text-sm text-muted-foreground">{lang === 'ar' ? 'اختر عرضًا للعرض المسبق' : 'Choose an offer to prefill the form'}</div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                          {(filteredOffers || []).map(o => (
                            <button key={o.id} onClick={() => { setSelectedOfferId(o.id); handleFormChange({ offerId: o.id }); }} className={`text-left p-3 rounded border ${form.offerId === o.id ? 'border-gold bg-gold/10' : 'bg-card'}`}>
                              <div className="font-medium">{lang === 'ar' ? o.titleAr : o.titleEn}</div>
                              <div className="text-xs text-muted-foreground">{o.duration} • ${o.price}</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="text-sm text-muted-foreground">{lang === 'ar' ? 'اختر وجهة لعرض العروض' : 'Choose a destination to show its offers'}</div>
                        <div className="flex gap-2 mt-3 flex-wrap">
                          {Array.from(new Set((offers || []).map(o => o.country))).map(country => (
                            <button key={country} onClick={() => { setFilterCountry(country); setSelectedCountryForBooking(country); }} className={`px-3 py-1 rounded ${filterCountry === country ? 'bg-gold text-navy' : 'bg-card'}`}>{country}</button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="md:col-span-1">
                  <form onSubmit={handleSubmit} className="p-4 bg-card rounded space-y-3">
                    <h3 className="font-semibold">{lang === 'ar' ? 'نموذج الحجز' : 'Booking Form'}</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <input value={form.firstName} onChange={(e) => handleFormChange({ firstName: e.target.value })} placeholder={lang === 'ar' ? 'الاسم الأول' : 'First Name'} className="p-2 border rounded w-full" />
                      <input value={form.lastName} onChange={(e) => handleFormChange({ lastName: e.target.value })} placeholder={lang === 'ar' ? 'اسم العائلة' : 'Last Name'} className="p-2 border rounded w-full" />
                    </div>
                    <input value={form.email} onChange={(e) => handleFormChange({ email: e.target.value })} placeholder="Email" className="p-2 border rounded w-full" />
                    <input value={form.mobile} onChange={(e) => handleFormChange({ mobile: e.target.value })} placeholder={lang === 'ar' ? 'الهاتف' : 'Mobile'} className="p-2 border rounded w-full" />
                    <div className="flex gap-2">
                      <select value={form.roomType} onChange={(e) => handleFormChange({ roomType: e.target.value })} className="p-2 border rounded w-1/2">
                        <option>Single</option>
                        <option>Double</option>
                        <option>Suite</option>
                      </select>
                      <input type="number" value={form.guests} min={1} onChange={(e) => handleFormChange({ guests: Number(e.target.value) })} className="p-2 border rounded w-1/2" />
                    </div>
                    <div className="flex gap-2">
                      <input type="date" value={form.startDate} onChange={(e) => handleFormChange({ startDate: e.target.value })} className="p-2 border rounded w-1/2" />
                      <input type="date" value={form.endDate} onChange={(e) => handleFormChange({ endDate: e.target.value })} className="p-2 border rounded w-1/2" />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-muted-foreground">{lang === 'ar' ? 'ملخص' : 'Booking Summary'}</div>
                        <div className="font-medium">{selectedCountryForBooking || (offers?.find(o => o.id === form.offerId)?.country) || '—'}</div>
                        <div className="text-sm">{offers?.find(o => o.id === form.offerId) ? `$${offers!.find(o => o.id === form.offerId)!.price} per person` : '$0.00 per person'}</div>
                      </div>
                      <div>
                        <button type="submit" disabled={submitting} className="px-4 py-2 bg-navy text-white rounded">{lang === 'ar' ? 'حجز الآن' : 'Book Now'}</button>
                      </div>
                    </div>
                    <div>
                      <button type="button" onClick={() => { setForm({ offerId: null, destinationCountry: null, firstName: '', lastName: '', email: '', mobile: '', roomType: 'Single', startDate: '', endDate: '', guests: 1 }); setSelectedOfferId(null); setFilterCountry(null); }} className="text-sm text-muted-foreground underline">{lang === 'ar' ? 'إعادة' : 'Reset'}</button>
                    </div>
                  </form>
                </div>
              </div>
              <div className="space-y-3">
                  {(filteredOffers || []).map(o => (
                  <div key={o.id} className={`p-3 border rounded ${selectedOfferId === o.id ? 'border-gold bg-gold/10' : 'bg-card'}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{lang === 'ar' ? o.titleAr : o.titleEn}</div>
                        <div className="text-sm text-muted-foreground">{o.duration} • ${o.price}</div>
                      </div>
                      <div>
                        <button onClick={() => setSelectedOfferId(o.id)} className="px-3 py-1 bg-navy text-white rounded">{lang === 'ar' ? 'اختر' : 'Select'}</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
