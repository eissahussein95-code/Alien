import React from 'react';
import { Outlet } from 'react-router-dom';
import { Separator } from '@/components/ui/separator';
import SidebarNav from '@/components/SidebarNav';
import Header from '@/components/Header'; // Assuming Header is still needed for overall app navigation
import Footer from '@/components/Footer'; // Assuming Footer is still needed

interface DashboardLayoutProps {
  sidebarNavItems: {
    href: string;
    title: string;
    icon: React.ElementType;
  }[];
  title: string;
  description: string;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ sidebarNavItems, title, description }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header /> {/* Keep the main header for consistency */}
      <div className="flex-grow container mx-auto px-4 py-6 md:px-8 lg:py-10">
        <div className="space-y-0.5">
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
          <p className="text-muted-foreground">{description}</p>
        </div>
        <Separator className="my-6" />
        <div className="flex flex-col space-y-8 lg:flex-row lg:space-x-12 lg:space-y-0">
          <aside className="lg:w-1/5">
            <SidebarNav items={sidebarNavItems} />
          </aside>
          <div className="flex-1 lg:max-w-full">
            <Outlet />
          </div>
        </div>
      </div>
      <Footer /> {/* Keep the main footer for consistency */}
    </div>
  );
};

export default DashboardLayout;