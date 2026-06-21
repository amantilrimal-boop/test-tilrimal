import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { getAdminBookings } from "@/lib/api";

export default function AdminBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await getAdminBookings();
        setBookings(data || []);
      } catch (err: any) {
        setError(err.message || "Failed to load bookings");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Bookings</h1>
      {loading && <div className="text-sm text-muted-foreground">Loading…</div>}
      {error && <div className="text-sm text-red-600">{error}</div>}
      <div className="mt-4 space-y-3">
        {bookings.map((b) => (
          <div key={b.id} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">{b.first_name} {b.last_name} {b.user_name ? ` — ${b.user_name}` : ''}</div>
                <div className="text-xs text-muted-foreground">{b.contact_email} • {b.contact_mobile}</div>
                <div className="text-xs text-muted-foreground">Destination ID: {b.destination_id} • Offer ID: {b.offer_id}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold">{b.total_amount ? b.total_amount + ' SAR' : (b.payment_amount ? b.payment_amount + ' SAR' : '—')}</div>
                <div className="text-xs text-muted-foreground">{new Date(b.createdAt).toLocaleString()}</div>
              </div>
            </div>
            <div className="mt-3 text-sm text-muted-foreground">Status: {b.status} • Payment: {b.payment_status || 'none'}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
