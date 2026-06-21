import { BrowserRouter, Route, Routes } from "react-router-dom";
import { DefaultProviders } from "./components/providers/default.tsx";
import NotFound from "./pages/NotFound.tsx";
import { LangProvider } from "./lib/lang-context.tsx";
import { AuthProvider } from "./context/AuthContext.tsx";

// Layout
import MainLayout from "./components/MainLayout.tsx";
import AdminLayout from "./pages/admin/layout.tsx";

// Public pages
import Index from "./pages/Index.tsx";
import DestinationsPage from "./pages/destinations/page.tsx";
import DestinationDetailPage from "./pages/destinations/[slug].tsx";
import BookPage from "./pages/book/[slug].tsx";
import OffersPage from "./pages/offers/page.tsx";
import AboutPage from "./pages/about/page.tsx";
import ContactPage from "./pages/contact/page.tsx";
import LoginPage from "./pages/auth/Login.tsx";
import RegisterPage from "./pages/auth/Register.tsx";

// Admin pages
import AdminDashboard from "./pages/admin/index.tsx";
import AdminDestinations from "./pages/admin/destinations.tsx";
import AdminOffers from "./pages/admin/offers.tsx";
import AdminBookings from "./pages/admin/bookings.tsx";
import AdminMessages from "./pages/admin/messages.tsx";
import AdminSettings from "./pages/admin/settings.tsx";
import AdminContentImport from "./pages/admin/content-import.tsx";

export default function App() {
  return (
    <DefaultProviders>
      <LangProvider>
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path="/auth/login" element={<LoginPage />} />
              <Route path="/auth/register" element={<RegisterPage />} />

              {/* Public routes with main layout */}
              <Route element={<MainLayout />}>
              <Route path="/" element={<Index />} />
              <Route path="/destinations" element={<DestinationsPage />} />
              <Route path="/destinations/:slug" element={<DestinationDetailPage />} />
              <Route path="/book/:slug" element={<BookPage />} />
              <Route path="/offers" element={<OffersPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Route>

            {/* Admin routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="destinations" element={<AdminDestinations />} />
              <Route path="offers" element={<AdminOffers />} />
              <Route path="bookings" element={<AdminBookings />} />
              <Route path="messages" element={<AdminMessages />} />
              <Route path="settings" element={<AdminSettings />} />
              <Route path="content-import" element={<AdminContentImport />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </LangProvider>
    </DefaultProviders>
  );
}
