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
import DashboardLayout from "@/components/DashboardLayout";
import FreelancerDashboardPage from "@/pages/freelancer/FreelancerDashboardPage";
import FreelancerProfilePage from "@/pages/freelancer/FreelancerProfilePage";
import FreelancerMyServicesPage from "@/pages/freelancer/FreelancerMyServicesPage";
import FreelancerJobListingsPage from "@/pages/freelancer/FreelancerJobListingsPage";
import FreelancerWalletPage from "@/pages/freelancer/FreelancerWalletPage";
import FreelancerFavoritesPage from "@/pages/freelancer/FreelancerFavoritesPage";
import FreelancerDisputesPage from "@/pages/freelancer/FreelancerDisputesPage";
import FreelancerNotificationsPage from "@/pages/freelancer/FreelancerNotificationsPage";
import FreelancerSettingsPage from "@/pages/freelancer/FreelancerSettingsPage";
import EmployerDashboardPage from "@/pages/employer/EmployerDashboardPage"; // New import
import { LayoutDashboard, Briefcase, Settings, Wallet, MessageSquare, Star, FileText, Gavel, Bell, Heart, Users, FolderOpen } from 'lucide-react';


const queryClient = new QueryClient();

const freelancerSidebarNavItems = [
  {
    title: "Dashboard",
    href: "/freelancer/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "My Services",
    href: "/freelancer/services",
    icon: Briefcase,
  },
  {
    title: "Profile & Portfolio",
    href: "/freelancer/profile",
    icon: Star,
  },
  {
    title: "Wallet",
    href: "/freelancer/wallet",
    icon: Wallet,
  },
  {
    title: "Job Listings",
    href: "/freelancer/jobs",
    icon: FileText,
  },
  {
    title: "Favorites",
    href: "/freelancer/favorites",
    icon: Heart,
  },
  {
    title: "Disputes",
    href: "/freelancer/disputes",
    icon: Gavel,
  },
  {
    title: "Notifications",
    href: "/freelancer/notifications",
    icon: Bell,
  },
  {
    title: "Settings",
    href: "/freelancer/settings",
    icon: Settings,
  },
];

const employerSidebarNavItems = [
  {
    title: "Dashboard",
    href: "/employer/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "My Job Posts",
    href: "/employer/jobs",
    icon: Briefcase,
  },
  {
    title: "My Projects",
    href: "/employer/projects",
    icon: FolderOpen,
  },
  {
    title: "Find Freelancers",
    href: "/employer/freelancers",
    icon: Users,
  },
  {
    title: "Messages",
    href: "/employer/messages",
    icon: MessageSquare,
  },
  {
    title: "Wallet",
    href: "/employer/wallet",
    icon: Wallet,
  },
  {
    title: "Disputes",
    href: "/employer/disputes",
    icon: Gavel,
  },
  {
    title: "Notifications",
    href: "/employer/notifications",
    icon: Bell,
  },
  {
    title: "Settings",
    href: "/employer/settings",
    icon: Settings,
  },
];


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
          
          {/* Freelancer Dashboard routes */}
          <Route 
            element={
              <DashboardLayout 
                sidebarNavItems={freelancerSidebarNavItems} 
                title="Freelancer Dashboard" 
                description="Manage your profile, services, and jobs." 
              />
            }
          >
            <Route path="/freelancer/dashboard" element={<FreelancerDashboardPage />} />
            <Route path="/freelancer/profile" element={<FreelancerProfilePage />} />
            <Route path="/freelancer/services" element={<FreelancerMyServicesPage />} />
            <Route path="/freelancer/jobs" element={<FreelancerJobListingsPage />} />
            <Route path="/freelancer/wallet" element={<FreelancerWalletPage />} />
            <Route path="/freelancer/favorites" element={<FreelancerFavoritesPage />} />
            <Route path="/freelancer/disputes" element={<FreelancerDisputesPage />} />
            <Route path="/freelancer/notifications" element={<FreelancerNotificationsPage />} />
            <Route path="/freelancer/settings" element={<FreelancerSettingsPage />} />
          </Route>

          {/* Employer Dashboard routes */}
          <Route 
            element={
              <DashboardLayout 
                sidebarNavItems={employerSidebarNavItems} 
                title="Employer Dashboard" 
                description="Manage your job posts, projects, and hires." 
              />
            }
          >
            <Route path="/employer/dashboard" element={<EmployerDashboardPage />} />
            {/* TODO: Add other employer pages here */}
          </Route>

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;