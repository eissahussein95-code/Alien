import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";
import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";
import ForgotPasswordPage from "@/pages/auth/ForgotPasswordPage";
import PublicLayout from "@/components/PublicLayout";
import AboutUsPage from "@/pages/public/AboutUsPage";
import BrowseJobsPage from "@/pages/public/BrowseJobsPage";
import BrowseFreelancersPage from "@/pages/public/BrowseFreelancersPage";
import BrowseServicesPage from "@/pages/public/BrowseServicesPage";
import BrowseProjectsPage from "@/pages/public/BrowseProjectsPage";
import PricingPage from "@/pages/public/PricingPage";
import ContactPage from "@/pages/public/ContactPage";
import TermsAndConditionsPage from "@/pages/public/TermsAndConditionsPage";
import PrivacyPolicyPage from "@/pages/public/PrivacyPolicyPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public routes wrapped in PublicLayout */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/jobs" element={<BrowseJobsPage />} />
            <Route path="/freelancers" element={<BrowseFreelancersPage />} />
            <Route path="/services" element={<BrowseServicesPage />} />
            <Route path="/projects" element={<BrowseProjectsPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/terms" element={<TermsAndConditionsPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
          </Route>

          {/* Auth routes (not wrapped in PublicLayout as they have their own AuthLayout) */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;