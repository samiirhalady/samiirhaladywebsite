import { useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { Toaster } from "sonner";
import { captureUtmParams, initAnalytics, trackPageView } from "@/lib/analytics";
import { applyRouteSeo } from "@/lib/seo";
import { ConversationProvider } from "@/components/conversion/ConversationContext";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { HomePage } from "@/pages/HomePage";
import { ServiceLandingPage } from "@/pages/ServiceLandingPage";
import { SolopreneurOfferPage } from "@/pages/SolopreneurOfferPage";
import { ProductsHubPage } from "@/pages/ProductsHubPage";
import { ProductDetailPage } from "@/pages/ProductDetailPage";
import { FreeToolsHubPage } from "@/pages/FreeToolsHubPage";
import { ToolWrapperPage } from "@/pages/ToolWrapperPage";
import { NetworkingOneToOnePage } from "@/pages/NetworkingOneToOnePage";
import { AboutPage } from "@/pages/AboutPage";
import { ContactPage } from "@/pages/ContactPage";
import { PaymentsPage } from "@/pages/PaymentsPage";
import { MasterclassesHubPage } from "@/pages/MasterclassesHubPage";
import { MasterclassDetailPage } from "@/pages/MasterclassDetailPage";
import { MasterclassPromptPage } from "@/pages/MasterclassPromptPage";
import { BookingConfirmedPage } from "@/pages/BookingConfirmedPage";

function RouteEffects() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const pageTitle = applyRouteSeo(pathname);
    captureUtmParams(search);
    trackPageView(pathname, search, pageTitle);
  }, [pathname, search]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ConversationProvider>
        <RouteEffects />
        <Toaster richColors position="top-right" />
        <SiteLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/home" element={<Navigate to="/" replace />} />

            {/* Dedicated Google Ads ready service landing pages */}
            <Route
              path="/gps-for-growth"
              element={<ServiceLandingPage forcedSlug="gps-for-growth" />}
            />
            <Route
              path="/websites"
              element={<ServiceLandingPage forcedSlug="websites" />}
            />
            <Route
              path="/ai-agents-automations"
              element={<ServiceLandingPage forcedSlug="ai-agents-automations" />}
            />
            <Route
              path="/custom-ai-builds"
              element={<ServiceLandingPage forcedSlug="custom-ai-builds" />}
            />
            <Route
              path="/ai-training"
              element={<ServiceLandingPage forcedSlug="ai-training" />}
            />
            <Route
              path="/consulting"
              element={<ServiceLandingPage forcedSlug="consulting" />}
            />
            <Route path="/services/:slug" element={<ServiceLandingPage />} />

            {/* Solopreneur 24x7 Digital Salesman Offer (max 12% off) */}
            <Route
              path="/solopreneur-website-offer"
              element={<SolopreneurOfferPage />}
            />

            {/* Products & AI Labs */}
            <Route path="/products" element={<ProductsHubPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />

            {/* Free Diagnostic Tools */}
            <Route path="/free-tools" element={<FreeToolsHubPage />} />
            <Route
              path="/tools/media-balance"
              element={<ToolWrapperPage tool="media-balance" />}
            />
            <Route
              path="/tools/automation-audit"
              element={<ToolWrapperPage tool="automation-audit" />}
            />

            {/* Masterclasses & Co-Branded Partner Workshops */}
            <Route path="/masterclasses" element={<MasterclassesHubPage />} />
            <Route
              path="/masterclasses/:slug"
              element={<MasterclassDetailPage />}
            />
            <Route
              path="/masterclasses/:slug/invite"
              element={<MasterclassDetailPage standalone />}
            />
            <Route
              path="/masterclasses/:slug/prompt-builder"
              element={<MasterclassPromptPage />}
            />

            {/* Networking 1-to-1, Payments, About, Contact */}
            <Route path="/networking-1-to-1" element={<NetworkingOneToOnePage />} />
            <Route path="/pay" element={<PaymentsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/booking-confirmed" element={<BookingConfirmedPage />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </SiteLayout>
      </ConversationProvider>
    </BrowserRouter>
  );
}

export default App;
