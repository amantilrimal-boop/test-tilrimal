import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useLang } from "@/lib/lang-context.tsx";
import { fetchDestinationBySlug, createBooking, createPayment, fetchOffers } from "@/lib/api.ts";
import { useAuth } from "@/hooks/use-auth.ts";
import { Label } from "@/components/ui/label.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Button } from "@/components/ui/button.tsx";

export default function BookPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLang();
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const [destination, setDestination] = useState<any | null | undefined>(undefined);
  const [offers, setOffers] = useState<any[] | null>(null);
  const [selectedOfferId, setSelectedOfferId] = useState<number | null>(null);
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);
  const [guests, setGuests] = useState<number>(1);
  const [firstName, setFirstName] = useState<string>(user?.name || "");
  const [lastName, setLastName] = useState<string>("");
  const [email, setEmail] = useState<string>(user?.email || "");
  const [mobile, setMobile] = useState<string>("");
  const [roomType, setRoomType] = useState<string>("double");
  const [submitting, setSubmitting] = useState(false);
  const [booking, setBooking] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      if (!slug) return setDestination(null);
      // first try to fetch destination by slug
      try {
        const d = await fetchDestinationBySlug(slug);
        setDestination(d);
      } catch (err) {
        // couldn't find destination by slug — maybe slug is an offer slug
        // try to resolve offer and infer destination
        try {
          const allOffers = await fetchOffers();
          const offerMatch = allOffers.find((o: any) => o.slug === slug);
          if (offerMatch) {
            // try to find a destination whose slug appears in the offer slug
            const dests = await (await fetch('/api/destinations')).json();
            let found = dests.find((ds: any) => offerMatch.slug.includes(ds.slug));
            if (!found) {
              // fallback: match by country or title tokens
              const lower = offerMatch.country?.toLowerCase() || '';
              found = dests.find((ds: any) => ds.slug.includes(lower) || ds.titleEn.toLowerCase().includes(lower));
            }
            if (found) setDestination(found);
            else {
              // as last resort, set a minimal destination object derived from the offer
              setDestination({ id: null, titleEn: offerMatch.titleEn, titleAr: offerMatch.titleAr, descriptionEn: offerMatch.descriptionEn, descriptionAr: offerMatch.descriptionAr, image: offerMatch.image, slug: offerMatch.slug });
            }

            // set related offers for selection (offers with same prefix)
            const related = allOffers.filter((o: any) => o.slug && offerMatch.slug && o.slug.split('-')[0] === offerMatch.slug.split('-')[0]);
            setOffers(related);
            // Respect ?offerId= in URL
            const params = new URLSearchParams(location.search);
            const q = params.get('offerId');
            const qId = q ? Number(q) : null;
            if (qId && related.find((r: any) => r.id === qId)) {
              setSelectedOfferId(qId);
            } else {
              setSelectedOfferId(offerMatch.id);
            }
          } else {
            setDestination(null);
          }
        } catch (e) {
          console.error('resolve offer error', e);
          setDestination(null);
        }
      }

      // if destination fetched above, still load offers related to it
      try {
        const allOffers = await fetchOffers();
        if (!offers) {
          const related = allOffers.filter((o: any) => o.slug && slug && o.slug.includes(slug.split('-')[0]));
          setOffers(related);
          const params = new URLSearchParams(location.search);
          const q = params.get('offerId');
          const qId = q ? Number(q) : null;
          if (qId && related.find((r: any) => r.id === qId)) setSelectedOfferId(qId);
        }
      } catch {}
    }
    load();
  }, [slug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!user && !loading) {
      navigate('/auth/login');
      return;
    }

    setSubmitting(true);
    try {
      // compute total using selected offer if available
      let computedTotal = 0;
      const sel = offers?.find((o) => o.id === selectedOfferId) || null;
      if (sel) computedTotal = Number(sel.price || 0) * (guests || 1);
      else computedTotal = Number(destination?.price || 0) * (guests || 1);

      const result = await createBooking({
        destinationId: destination?.id,
        offerId: selectedOfferId || null,
        startDate,
        endDate,
        guests,
        totalAmount: computedTotal,
        firstName,
        lastName,
        email,
        mobile,
        roomType,
      });
      setBooking(result);
    } catch (err: any) {
      setError(err?.message || 'Failed to create booking');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSimulatePayment = async () => {
    if (!booking) return;
    try {
      setSubmitting(true);
      const resp = await createPayment({ bookingId: booking.id, amount: booking.total_amount || destination?.price || 0 });
      const payment = resp?.payment || resp;
      if (payment?.source?.url) {
        window.location.href = payment.source.url;
        return;
      }
      setBooking({ ...booking, paid: true });
    } catch (err: any) {
      setError(err?.message || 'Payment failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (destination === undefined) return <div className="max-w-4xl mx-auto p-8">Loading…</div>;
  if (destination === null) return <div className="text-center p-12">{lang === 'ar' ? 'الوجهة غير موجودة' : 'Destination not found'}</div>;

  const selectedOffer = offers?.find((o) => o.id === selectedOfferId) || null;
  const pricePerPerson = Number(selectedOffer?.price ?? destination?.price ?? 0);
  const totalAmount = (pricePerPerson * guests) || 0;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="flex items-start gap-6">
            <img src={destination.image} alt={lang === 'ar' ? destination.titleAr : destination.titleEn} className="w-36 h-24 object-cover rounded-md shadow-sm" />
            <div>
              <h1 className="text-2xl font-semibold">{lang === 'ar' ? destination.titleAr : destination.titleEn}</h1>
              <p className="text-gray-600 mt-1">{lang === 'ar' ? destination.descriptionAr : destination.descriptionEn}</p>
            </div>
          </div>

          {!booking ? (
            <form onSubmit={handleSubmit} className="mt-6 bg-white p-6 rounded-lg shadow-sm">
              {offers && offers.length > 0 && (
                <div className="mb-4">
                  <Label>{lang === 'ar' ? 'العرض' : 'Offer'}</Label>
                  <select value={selectedOfferId ?? ''} onChange={(e) => setSelectedOfferId(Number(e.target.value) || null)} className="mt-1 block w-full rounded border p-2">
                    {offers.map((o) => (
                      <option key={o.id} value={o.id}>{lang === 'ar' ? o.titleAr : o.titleEn} — {new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(o.price)}</option>
                    ))}
                  </select>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">{lang === 'ar' ? 'الاسم الأول' : 'First Name'}</Label>
                  <Input id="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="mt-1" required />
                </div>
                <div>
                  <Label htmlFor="lastName">{lang === 'ar' ? 'اسم العائلة' : 'Last Name'}</Label>
                  <Input id="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} className="mt-1" required />
                </div>
                <div>
                  <Label htmlFor="email">{lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}</Label>
                  <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1" required />
                </div>
                <div>
                  <Label htmlFor="mobile">{lang === 'ar' ? 'رقم الجوال' : 'Mobile'}</Label>
                  <Input id="mobile" value={mobile} onChange={(e) => setMobile(e.target.value)} className="mt-1" required />
                </div>
                <div>
                  <Label htmlFor="roomType">{lang === 'ar' ? 'نوع الغرفة' : 'Room Type'}</Label>
                  <select id="roomType" value={roomType} onChange={(e) => setRoomType(e.target.value)} className="mt-1 block w-full rounded border p-2">
                    <option value="single">{lang === 'ar' ? 'فردي' : 'Single'}</option>
                    <option value="double">{lang === 'ar' ? 'مزدوج' : 'Double'}</option>
                    <option value="suite">{lang === 'ar' ? 'جناح' : 'Suite'}</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="start">{lang === 'ar' ? 'تاريخ البداية' : 'Start Date'}</Label>
                  <Input id="start" type="date" value={startDate ?? ''} onChange={(e) => setStartDate(e.target.value || null)} className="mt-1" required />
                </div>
                <div>
                  <Label htmlFor="end">{lang === 'ar' ? 'تاريخ النهاية' : 'End Date'}</Label>
                  <Input id="end" type="date" value={endDate ?? ''} onChange={(e) => setEndDate(e.target.value || null)} className="mt-1" required />
                </div>
                <div>
                  <Label htmlFor="guests">{lang === 'ar' ? 'عدد الضيوف' : 'Guests'}</Label>
                  <Input id="guests" type="number" min={1} value={guests} onChange={(e) => setGuests(Number(e.target.value || 1))} className="mt-1" />
                </div>
              </div>

              {error && <div className="text-red-600 mt-4">{error}</div>}

              <div className="mt-6 flex gap-3">
                <Button type="submit" disabled={submitting} className="flex-1">
                  {submitting ? '...' : lang === 'ar' ? 'احجز الآن' : 'Book Now'}
                </Button>
                <Button type="button" variant="ghost" onClick={() => { setStartDate(null); setEndDate(null); setGuests(1); }}>
                  {lang === 'ar' ? 'مسح' : 'Reset'}
                </Button>
              </div>
            </form>
          ) : (
            <div className="mt-6 bg-white p-6 rounded-lg shadow-sm">
              <div className="p-4 bg-green-50 border border-green-200 rounded mb-4">{lang === 'ar' ? 'تم إنشاء الحجز بنجاح' : 'Booking created successfully'}</div>
              <p className="mb-3 font-medium">{lang === 'ar' ? 'اختر طريقة الدفع' : 'Choose a payment method'}</p>
              <div className="flex gap-3">
                <Button onClick={() => handleSimulatePayment()} disabled={submitting || booking.paid}>{lang === 'ar' ? 'الدفع عبر البوابة' : 'Pay with Card'}</Button>
                <Button onClick={() => handleSimulatePayment()} disabled={submitting || booking.paid}>{lang === 'ar' ? 'تحويل بنكي' : 'Bank Transfer'}</Button>
              </div>
              {booking.paid && <div className="text-green-700 mt-3">{lang === 'ar' ? 'تم الدفع' : 'Payment completed'}</div>}
            </div>
          )}
        </div>

        <aside className="lg:col-span-1">
          <div className="sticky top-6 bg-white p-5 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-2">{lang === 'ar' ? 'ملخص الحجز' : 'Booking Summary'}</h3>
            <div className="flex items-center gap-3 mb-4">
              <img src={destination.image} alt="thumb" className="w-20 h-14 object-cover rounded" />
              <div>
                <div className="font-medium">{lang === 'ar' ? destination.titleAr : destination.titleEn}</div>
                <div className="text-sm text-gray-500">{pricePerPerson.toLocaleString(undefined, { style: 'currency', currency: 'USD' })} {lang === 'ar' ? 'لشخص' : 'per person'}</div>
              </div>
            </div>
            <div className="space-y-2 text-sm text-gray-700">
              <div className="flex justify-between"><span>{lang === 'ar' ? 'تاريخ' : 'Dates'}</span><span>{startDate || '-'} → {endDate || '-'}</span></div>
              <div className="flex justify-between"><span>{lang === 'ar' ? 'الغرف' : 'Room Type'}</span><span className="capitalize">{roomType}</span></div>
              <div className="flex justify-between"><span>{lang === 'ar' ? 'الضيوف' : 'Guests'}</span><span>{guests}</span></div>
              <div className="flex justify-between font-semibold pt-2 border-t pt-3"><span>{lang === 'ar' ? 'المجموع' : 'Total'}</span><span>{totalAmount.toLocaleString(undefined, { style: 'currency', currency: 'USD' })}</span></div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
