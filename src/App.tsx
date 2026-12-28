import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { MotionConfig } from "framer-motion";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import About from "./pages/About.tsx";
import Services from "./pages/Services.tsx";
import Solutions from "./pages/Solutions.tsx";
import EngagementModels from "./pages/EngagementModels.tsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.tsx";
import TermsAndConditions from "./pages/TermsAndConditions.tsx";
import Industries from "./pages/Industries.tsx";
import Portfolio from "./pages/Portfolio.tsx";
import CaseStudyDetails from "./pages/CaseStudyDetails.tsx";
import HireDevelopers from "./pages/HireDevelopers.tsx";
import MVPDevelopment from "./pages/MVPDevelopment.tsx";
import Products from "./pages/Products.tsx";
import ProductDetails from "./pages/ProductDetails.tsx";
import Careers from "./pages/Careers.tsx";
import Contact from "./pages/Contact.tsx";
import NotFound from "./pages/NotFound.tsx";
import ServiceDetails from "./pages/ServiceDetails.tsx";
import DedicatedServicePage from "./pages/DedicatedServicePage.tsx";
import Blog from "./pages/Blog.tsx";
import BlogPost from "./pages/BlogPost.tsx";
import LocationLanding from "./pages/LocationLanding.tsx";
import { locations } from "./data/locations";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <MotionConfig reducedMotion="user">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:serviceId" element={<ServiceDetails />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route path="/engagement-models" element={<EngagementModels />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditions />} />

              {/* All 14+ Dedicated SEO Service Landing Pages */}
              <Route path="/custom-software-development" element={<DedicatedServicePage serviceKey="custom-software-development" />} />
              <Route path="/website-development" element={<DedicatedServicePage serviceKey="website-development" />} />
              <Route path="/web-application-development" element={<DedicatedServicePage serviceKey="web-application-development" />} />
              <Route path="/android-application-development" element={<DedicatedServicePage serviceKey="android-application-development" />} />
              <Route path="/ios-application-development" element={<DedicatedServicePage serviceKey="ios-application-development" />} />
              <Route path="/mobile-app-development" element={<DedicatedServicePage serviceKey="mobile-app-development" />} />
              <Route path="/flutter-app-development" element={<DedicatedServicePage serviceKey="flutter-app-development" />} />
              <Route path="/react-and-backend-development" element={<DedicatedServicePage serviceKey="react-and-backend-development" />} />
              <Route path="/erp-development" element={<DedicatedServicePage serviceKey="erp-development" />} />
              <Route path="/school-management-software" element={<DedicatedServicePage serviceKey="school-management-software" />} />
              <Route path="/school-erp-software" element={<DedicatedServicePage serviceKey="school-erp-software" />} />
              <Route path="/hospital-management-software" element={<DedicatedServicePage serviceKey="hospital-management-software" />} />
              <Route path="/hrms-software" element={<DedicatedServicePage serviceKey="hrms-software" />} />
              <Route path="/hrms-software-development" element={<Navigate to="/hrms-software" replace />} />
              <Route path="/api-development" element={<DedicatedServicePage serviceKey="api-development" />} />
              <Route path="/saas-development" element={<DedicatedServicePage serviceKey="saas-development" />} />
              <Route path="/maintenance-and-support" element={<DedicatedServicePage serviceKey="maintenance-and-support" />} />
              <Route path="/staff-augmentation" element={<DedicatedServicePage serviceKey="staff-augmentation" />} />

              <Route path="/industries" element={<Industries />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/portfolio/:caseStudyId" element={<CaseStudyDetails />} />
              <Route path="/hire-developers" element={<HireDevelopers />} />
              <Route path="/mvp-development" element={<MVPDevelopment />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:productId" element={<ProductDetails />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/contact" element={<Contact />} />

              {/* Dynamic Location SEO Landing Pages */}
              {locations.map((loc) => (
                <Route
                  key={loc.slug}
                  path={`/${loc.slug}`}
                  element={<LocationLanding location={loc} />}
                />
              ))}
              <Route path="/software-company-in-bihar" element={<Navigate to="/software-development-company-in-bihar" replace />} />
              <Route path="/software-company-in-patna" element={<Navigate to="/software-development-company-in-bihar" replace />} />

              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </MotionConfig>
  </HelmetProvider>
);

export default App;
