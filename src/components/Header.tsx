import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Rocket } from 'lucide-react';

const Header: React.FC = () => {
  // This is a temporary way to show the dashboard link.
  // In a real app, this would be based on user authentication status.
  const isAuthenticated = false; // Changed to false for guest mode

  return (
    <header className="bg-background border-b border-border px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center space-x-4">
        <Link to="/" className="flex items-center space-x-2 text-lg font-bold text-primary-foreground">
          <Rocket className="h-6 w-6 text-primary" />
          <span className="text-foreground">Alien Marketplace</span>
        </Link>
        <nav className="hidden md:flex space-x-4">
          <Link to="/jobs" className="text-muted-foreground hover:text-primary">Jobs</Link>
          <Link to="/freelancers" className="text-muted-foreground hover:text-primary">Freelancers</Link>
          <Link to="/services" className="text-muted-foreground hover:text-primary">Services</Link>
          <Link to="/projects" className="text-muted-foreground hover:text-primary">Projects</Link>
          <Link to="/pricing" className="text-muted-foreground hover:text-primary">Pricing</Link>
          <Link to="/about" className="text-muted-foreground hover:text-primary">About Us</Link>
        </nav>
      </div>
      <div className="flex items-center space-x-2">
        {isAuthenticated ? (
          <Link to="/freelancer/dashboard">
            <Button variant="ghost">Dashboard</Button>
          </Link>
        ) : (
          <>
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/register">
              <Button>Register</Button>
            </Link>
          </>
        )}
      </div>
      {/* TODO: Add mobile navigation (hamburger menu) */}
    </header>
  );
};

export default Header;