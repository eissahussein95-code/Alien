import React from 'react';
import { Outlet } from 'react-router-dom'; // Import Outlet
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const PublicLayout: React.FC = () => { // Removed children prop
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Outlet /> {/* Render Outlet for nested routes */}
      </main>
      <Footer />
    </div>
  );
};

export default PublicLayout;