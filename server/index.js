import express from "express";
import cors from "cors";
import fs from "fs/promises";
import path from "path";
import { query, ensureSchema, initDb } from "./db.js";
import {
  comparePassword,
  createUser,
  getAuthUserFromRequest,
  getUserByEmail,
  requireRole,
  requireAuth,
  signToken,
} from "./auth.js";

const app = express();
const port = Number(process.env.API_PORT || 4000);
const ALLOW_PUBLIC_REGISTRATION = process.env.ALLOW_PUBLIC_REGISTRATION === 'true';

app.use(cors());
app.use(express.json());

function normalizeDestination(row) {
  return {
    ...row,
    featured: row.featured === 1,
    order: row.order === null ? null : Number(row.order),
  };
}

function normalizeOffer(row) {
  return {
    ...row,
    featured: row.featured === 1,
    price: Number(row.price),
  };
}

function normalizeMessage(row) {
  return {
    ...row,
    read: row.read === 1,
  };
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const user = await getUserByEmail(email);
  if (!user || !(await comparePassword(password, user.password))) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  const token = signToken(user);
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

app.get("/api/auth/me", requireAuth, (req, res) => {
  res.json({ id: req.user.id, name: req.user.name, email: req.user.email, role: req.user.role });
});

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required." });
  }

  const [countRow] = await query("SELECT COUNT(*) AS count FROM users");
  const isInitialSignup = Number(countRow.count) === 0;

  if (!isInitialSignup && !ALLOW_PUBLIC_REGISTRATION) {
    const currentUser = await getAuthUserFromRequest(req);
    if (!currentUser || currentUser.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }
  }

  const existing = await getUserByEmail(email);
  if (existing) {
    return res.status(409).json({ message: "Email already exists." });
  }

  const newUser = await createUser({
    name,
    email,
    password,
    role: role || (isInitialSignup ? "admin" : "user"),
  });

  // Sign token and return same shape as login so frontend can auto-login
  const token = signToken(newUser);
  res.status(201).json({ token, user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role } });
});

app.get("/api/destinations", async (_req, res) => {
  const rows = await query("SELECT * FROM destinations ORDER BY featured DESC, `order` ASC, id ASC");
  res.json(rows.map(normalizeDestination));
});

app.get("/api/destinations/featured", async (_req, res) => {
  const rows = await query("SELECT * FROM destinations WHERE featured = 1 ORDER BY id ASC");
  res.json(rows.map(normalizeDestination));
});

app.get("/api/destinations/slug/:slug", async (req, res) => {
  const rows = await query("SELECT * FROM destinations WHERE slug = ? LIMIT 1", [req.params.slug]);
  if (!rows || rows.length === 0) {
    return res.status(404).json({ message: "Destination not found" });
  }
  res.json(normalizeDestination(rows[0]));
});

app.post("/api/destinations", requireRole("admin"), async (req, res) => {
  const { titleAr, titleEn, descriptionAr, descriptionEn, image, featured, slug, order } = req.body;
  const result = await query(
    "INSERT INTO destinations (titleAr, titleEn, descriptionAr, descriptionEn, image, featured, slug, `order`) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    [titleAr, titleEn, descriptionAr, descriptionEn, image, featured ? 1 : 0, slug, order ?? null]
  );
  const inserted = result.insertId;
  const rows = await query("SELECT * FROM destinations WHERE id = ?", [inserted]);
  res.json(normalizeDestination(rows[0]));
});

app.put("/api/destinations/:id", requireRole("admin"), async (req, res) => {
  const id = Number(req.params.id);
  const { titleAr, titleEn, descriptionAr, descriptionEn, image, featured, slug, order } = req.body;
  await query(
    "UPDATE destinations SET titleAr = ?, titleEn = ?, descriptionAr = ?, descriptionEn = ?, image = ?, featured = ?, slug = ?, `order` = ? WHERE id = ?",
    [titleAr, titleEn, descriptionAr, descriptionEn, image, featured ? 1 : 0, slug, order ?? null, id]
  );
  const rows = await query("SELECT * FROM destinations WHERE id = ?", [id]);
  res.json(normalizeDestination(rows[0]));
});

app.delete("/api/destinations/:id", requireRole("admin"), async (req, res) => {
  const id = Number(req.params.id);
  await query("DELETE FROM destinations WHERE id = ?", [id]);
  res.status(204).send();
});

app.get("/api/offers", async (_req, res) => {
  const rows = await query("SELECT * FROM offers ORDER BY featured DESC, id ASC");
  res.json(rows.map(normalizeOffer));
});

app.get("/api/offers/featured", async (_req, res) => {
  const rows = await query("SELECT * FROM offers WHERE featured = 1 ORDER BY id ASC");
  res.json(rows.map(normalizeOffer));
});

app.post("/api/offers", requireRole("admin"), async (req, res) => {
  const { titleAr, titleEn, descriptionAr, descriptionEn, price, duration, country, image, featured, slug } = req.body;
  const result = await query(
    "INSERT INTO offers (titleAr, titleEn, descriptionAr, descriptionEn, price, duration, country, image, featured, slug) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    [titleAr, titleEn, descriptionAr, descriptionEn, price, duration, country, image, featured ? 1 : 0, slug]
  );
  const inserted = result.insertId;
  const rows = await query("SELECT * FROM offers WHERE id = ?", [inserted]);
  res.json(normalizeOffer(rows[0]));
});

app.put("/api/offers/:id", requireRole("admin"), async (req, res) => {
  const id = Number(req.params.id);
  const { titleAr, titleEn, descriptionAr, descriptionEn, price, duration, country, image, featured, slug } = req.body;
  await query(
    "UPDATE offers SET titleAr = ?, titleEn = ?, descriptionAr = ?, descriptionEn = ?, price = ?, duration = ?, country = ?, image = ?, featured = ?, slug = ? WHERE id = ?",
    [titleAr, titleEn, descriptionAr, descriptionEn, price, duration, country, image, featured ? 1 : 0, slug, id]
  );
  const rows = await query("SELECT * FROM offers WHERE id = ?", [id]);
  res.json(normalizeOffer(rows[0]));
});

app.delete("/api/offers/:id", requireRole("admin"), async (req, res) => {
  const id = Number(req.params.id);
  await query("DELETE FROM offers WHERE id = ?", [id]);
  res.status(204).send();
});

app.post("/api/contact", async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  await query(
    "INSERT INTO contactMessages (name, email, phone, subject, message, `read`) VALUES (?, ?, ?, ?, ?, 0)",
    [name, email, phone || null, subject, message]
  );
  res.status(201).json({ success: true });
});

// Create a booking (user must be authenticated)
app.post('/api/bookings', requireAuth, async (req, res) => {
  const { destinationId, offerId, startDate, endDate, guests, totalAmount, firstName, lastName, email, mobile, roomType } = req.body;
  // If an offerId is provided, try to fetch its price to ensure total_amount correctness
  let finalAmount = totalAmount || 0;
  if (offerId) {
    try {
      const offerRows = await query('SELECT price FROM offers WHERE id = ? LIMIT 1', [offerId]);
      if (offerRows && offerRows.length) {
        finalAmount = Number(offerRows[0].price || finalAmount) * (guests || 1);
      }
    } catch (e) {
      console.warn('Failed to lookup offer price', e);
    }
  }

  const result = await query(
    'INSERT INTO bookings (user_id, destination_id, offer_id, startDate, endDate, guests, total_amount, first_name, last_name, contact_email, contact_mobile, room_type, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [req.user.id, destinationId || null, offerId || null, startDate || null, endDate || null, guests || 1, finalAmount || 0, firstName || null, lastName || null, email || null, mobile || null, roomType || null, 'pending']
  );
  const rows = await query('SELECT * FROM bookings WHERE id = ?', [result.insertId]);
  res.status(201).json(rows[0]);
});

// Create a Moyasar payment (test or real)
app.post('/api/payments/create', requireAuth, async (req, res) => {
  try {
    const { bookingId, amount, currency = 'SAR', description } = req.body;
    if (!bookingId || !amount) return res.status(400).json({ error: 'bookingId and amount required' });

    const secret = process.env.MOYASAR_SECRET_KEY;
    const testMode = process.env.MOYASAR_TEST_MODE === 'true';
    if (!secret && !testMode) return res.status(500).json({ error: 'Moyasar secret not configured' });

    if (testMode) {
      const fakeId = `test_${Date.now()}`;
      const fake = {
        id: fakeId,
        amount,
        currency,
        status: 'initiated',
        source: { url: `${req.protocol}://${req.get('host')}/api/payments/mock-checkout?paymentId=${fakeId}&bookingId=${bookingId}` },
      };
      const conn = await initDb();
      await conn.query('INSERT INTO payments (id, booking_id, user_id, provider, amount, currency, status, provider_payload) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [fake.id, bookingId, req.user.id, 'moyasar_test', amount, currency, fake.status, JSON.stringify(fake)]);
      return res.json({ payment: fake });
    }

    // real Moyasar request
    const params = new URLSearchParams();
    params.append('amount', String(amount));
    params.append('currency', currency);
    params.append('description', description || `Booking ${bookingId}`);
    params.append('callback_url', `${req.protocol}://${req.get('host')}/api/payments/webhook?bookingId=${bookingId}`);

    const resp = await fetch('https://api.moyasar.com/v1/payments', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${Buffer.from(secret + ':').toString('base64')}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });
    const data = await resp.json();
    const conn2 = await initDb();
    await conn2.query('INSERT INTO payments (id, booking_id, user_id, provider, amount, currency, status, provider_payload) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [data.id, bookingId, req.user.id, 'moyasar', amount, currency, data.status || 'initiated', JSON.stringify(data)]);
    res.json({ payment: data });
  } catch (err) {
    console.error('payments/create error', err);
    res.status(500).json({ error: err.message });
  }
});

// Mock checkout UI for testing
app.get('/api/payments/mock-checkout', (req, res) => {
  const { paymentId, bookingId } = req.query;
  (async () => {
    try {
      let booking = null;
      if (bookingId) {
        const rows = await query('SELECT * FROM bookings WHERE id = ?', [bookingId]);
        booking = rows && rows.length ? rows[0] : null;
      }

      const bookingHtml = booking
        ? `<div style="margin-top:12px;padding:12px;border-radius:8px;background:#f9fafb;border:1px solid #e6eef6">
            <div style="font-weight:600">Booking Summary</div>
            <div style="font-size:13px;color:#374151;margin-top:6px">Name: ${booking.first_name || ''} ${booking.last_name || ''}</div>
            <div style="font-size:13px;color:#374151">Email: ${booking.contact_email || ''}</div>
            <div style="font-size:13px;color:#374151">Mobile: ${booking.contact_mobile || ''}</div>
            <div style="font-size:13px;color:#374151">Dates: ${booking.startDate ? new Date(booking.startDate).toLocaleDateString() : '-'} → ${booking.endDate ? new Date(booking.endDate).toLocaleDateString() : '-'}</div>
            <div style="font-size:13px;color:#111827;margin-top:6px;font-weight:700">Amount: ${booking.total_amount || '0.00'}</div>
          </div>`
        : '';

      res.send(`
        <html>
          <head>
            <meta name="viewport" content="width=device-width,initial-scale=1" />
            <style>
              body { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; background:#f3f4f6; margin:0; padding:24px; }
              .card { max-width:640px; margin:32px auto; background:#fff; border-radius:12px; box-shadow:0 6px 30px rgba(2,6,23,0.08); padding:24px; }
              .header { display:flex; align-items:center; gap:12px; }
              .logo { width:56px; height:56px; border-radius:8px; background:linear-gradient(135deg,#06b6d4,#7c3aed); display:flex; align-items:center; justify-content:center; color:white; font-weight:700; }
              .title { font-size:18px; font-weight:600; }
              .meta { color:#6b7280; font-size:13px; }
              .btn { display:inline-block; padding:12px 18px; background:#0f172a; color:#fff; border-radius:10px; text-decoration:none; border:none; cursor:pointer; font-weight:600; }
              .muted { color:#6b7280; font-size:13px; }
              .spaced { margin-top:16px; }
            </style>
          </head>
          <body>
            <div class="card">
              <div class="header">
                <div class="logo">TP</div>
                <div>
                  <div class="title">Mock Payment Checkout</div>
                  <div class="meta">Payment ID: ${paymentId} • Booking: ${bookingId}</div>
                </div>
              </div>
              <div class="spaced">
                <p class="muted">This is a simulated checkout used for local development and testing. Click the button below to simulate a successful payment and return to the site.</p>
              </div>
              ${bookingHtml}
              <form method="POST" action="/api/payments/mock-confirm" style="margin-top:18px;">
                <input type="hidden" name="paymentId" value="${paymentId}" />
                <input type="hidden" name="bookingId" value="${bookingId}" />
                <button class="btn" type="submit">Simulate Payment Success</button>
              </form>
              <div class="spaced muted">If you want to test real gateway integration, provide Moyasar test keys in your .env.local.</div>
            </div>
          </body>
        </html>
      `);
    } catch (err) {
      console.error('mock-checkout render error', err);
      res.status(500).send('Error rendering checkout');
    }
  })();
});

app.post('/api/payments/mock-confirm', express.urlencoded({ extended: true }), async (req, res) => {
  const { paymentId, bookingId } = req.body;
  try {
    const conn = await initDb();
    const now = new Date();
    await conn.query('UPDATE payments SET status=?, provider_payload=? WHERE id=?', ['paid', JSON.stringify({ paid_at: now.toISOString(), paymentId }), paymentId]);
    await conn.query('UPDATE bookings SET status=? WHERE id=?', ['paid', bookingId]);
    res.send(`<html><body><h3>Payment successful for booking ${bookingId}</h3><a href="/">Return</a></body></html>`);
  } catch (err) {
    console.error(err);
    res.status(500).send('error');
  }
});

// Webhook/callback endpoint with optional HMAC verification
app.post('/api/payments/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  try {
    const raw = req.body; // Buffer
    let payload;

    // Optional verification using MOYASAR_WEBHOOK_SECRET
    const hookSecret = process.env.MOYASAR_WEBHOOK_SECRET;
    if (hookSecret) {
      const signatureHeader = (req.get('x-moyasar-signature') || req.get('x-signature') || req.get('x-hook-signature') || '').toString();
      const crypto = await import('crypto');
      const expected = crypto.createHmac('sha256', hookSecret).update(raw).digest('hex');
      if (!signatureHeader || signatureHeader !== expected) {
        console.warn('Webhook signature mismatch');
        return res.status(403).json({ ok: false, error: 'Invalid signature' });
      }
    }

    try {
      payload = JSON.parse(raw.toString('utf8'));
    } catch (e) {
      console.warn('Failed to parse webhook JSON', e);
      return res.status(400).end();
    }

    const bookingId = req.query.bookingId || payload.bookingId || null;
    const id = payload.id || payload.payment_id;
    if (!id) return res.status(400).end();
    const conn = await initDb();
    await conn.query('UPDATE payments SET status=?, provider_payload=? WHERE id=?', [payload.status || 'unknown', JSON.stringify(payload), id]);
    if (payload.status === 'paid' && bookingId) {
      await conn.query('UPDATE bookings SET status=? WHERE id=?', ['paid', bookingId]);
    }
    res.json({ ok: true });
  } catch (err) {
    console.error('webhook error', err);
    res.status(500).end();
  }
});

// List current user's bookings
app.get('/api/bookings', requireAuth, async (req, res) => {
  const rows = await query('SELECT * FROM bookings WHERE user_id = ? ORDER BY createdAt DESC', [req.user.id]);
  res.json(rows);
});

// Create a payment record (simulate provider step)
app.post('/api/payments', requireAuth, async (req, res) => {
  const { bookingId, provider, providerReference, amount, metadata } = req.body;
  const result = await query(
    'INSERT INTO payments (booking_id, user_id, provider, provider_reference, amount, status, metadata) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [bookingId || null, req.user.id, provider, providerReference || null, amount || 0, 'completed', metadata ? JSON.stringify(metadata) : null]
  );
  const rows = await query('SELECT * FROM payments WHERE id = ?', [result.insertId]);
  res.status(201).json(rows[0]);
});

// Admin: list all payments
app.get('/api/payments', requireRole('admin'), async (_req, res) => {
  const rows = await query('SELECT * FROM payments ORDER BY createdAt DESC');
  res.json(rows);
});

// Admin: list all bookings with user and payment summary
app.get('/api/admin/bookings', requireRole('admin'), async (_req, res) => {
  const rows = await query(`
    SELECT b.*, u.email AS user_email, u.name AS user_name, p.status AS payment_status, p.amount AS payment_amount
    FROM bookings b
    LEFT JOIN users u ON u.id = b.user_id
    LEFT JOIN (
      SELECT booking_id, MAX(createdAt) as maxCreated, status, amount
      FROM payments
      GROUP BY booking_id
    ) p ON p.booking_id = b.id
    ORDER BY b.createdAt DESC
  `);
  res.json(rows);
});

app.get("/api/messages", requireRole("admin"), async (_req, res) => {
  const rows = await query("SELECT * FROM contactMessages ORDER BY createdAt DESC");
  res.json(rows.map(normalizeMessage));
});

app.put("/api/messages/:id/read", requireRole("admin"), async (req, res) => {
  const id = Number(req.params.id);
  await query("UPDATE contactMessages SET `read` = 1 WHERE id = ?", [id]);
  const rows = await query("SELECT * FROM contactMessages WHERE id = ?", [id]);
  res.json(normalizeMessage(rows[0]));
});

app.delete("/api/messages/:id", requireRole("admin"), async (req, res) => {
  const id = Number(req.params.id);
  await query("DELETE FROM contactMessages WHERE id = ?", [id]);
  res.status(204).send();
});

app.get("/api/settings", requireRole("admin"), async (_req, res) => {
  const rows = await query("SELECT `key`, value FROM settings");
  const settings = {};
  for (const row of rows) {
    settings[row.key] = row.value;
  }
  res.json(settings);
});

app.post("/api/settings", requireRole("admin"), async (req, res) => {
  const { key, value } = req.body;
  await query(
    "INSERT INTO settings (`key`, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = VALUES(value)",
    [key, value]
  );
  res.status(200).json({ success: true });
});

app.get("/api/seed", async (_req, res) => {
  const seedPath = path.resolve(process.cwd(), "src", "data", "seed-data.json");
  const seedRaw = await fs.readFile(seedPath, "utf8");
  const seedData = JSON.parse(seedRaw);

  const [destinationCountResult] = await query("SELECT COUNT(*) AS count FROM destinations");
  const destinationCount = destinationCountResult.count || 0;

  const [offerCountResult] = await query("SELECT COUNT(*) AS count FROM offers");
  const offerCount = offerCountResult.count || 0;

  if (destinationCount === 0 && Array.isArray(seedData.destinations)) {
    for (const dest of seedData.destinations) {
      await query(
        "INSERT INTO destinations (titleAr, titleEn, descriptionAr, descriptionEn, image, featured, slug, `order`) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [dest.titleAr, dest.titleEn, dest.descriptionAr, dest.descriptionEn, dest.image, dest.featured ? 1 : 0, dest.slug, dest.order ?? null]
      );
    }
  }

  if (offerCount === 0 && Array.isArray(seedData.offers)) {
    for (const offer of seedData.offers) {
      await query(
        "INSERT INTO offers (titleAr, titleEn, descriptionAr, descriptionEn, price, duration, country, image, featured, slug) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [offer.titleAr, offer.titleEn, offer.descriptionAr, offer.descriptionEn, offer.price, offer.duration, offer.country, offer.image, offer.featured ? 1 : 0, offer.slug]
      );
    }
  }

  res.json({ seeded: true });
});

async function createInitialAdminUser() {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminName = process.env.ADMIN_NAME || "Admin";
  const adminRole = process.env.ADMIN_ROLE || "admin";

  if (!adminEmail || !adminPassword) {
    return;
  }

  const [row] = await query("SELECT COUNT(*) AS count FROM users");
  if (Number(row.count) > 0) {
    return;
  }

  await createUser({
    name: adminName,
    email: adminEmail,
    password: adminPassword,
    role: adminRole,
  });
  console.log(`Created initial admin user: ${adminEmail}`);
}

async function start() {
  try {
    await ensureSchema();
    await createInitialAdminUser();
    app.listen(port, () => {
      console.log(`Backend server listening on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

start();
