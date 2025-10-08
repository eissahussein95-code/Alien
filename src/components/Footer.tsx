import React from 'react';
import { Link } from 'react-router-dom';
import { MadeWithDyad } from '@/components/made-with-dyad';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-card border-t border-border p-6 text-muted-foreground text-sm">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-semibold text-foreground mb-3">Alien Marketplace</h3>
          <p>Your cosmic hub for freelance talent across the galaxy.</p>
        </div>
        <div>
          <h3 className="font-semibold text-foreground mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/jobs" className="hover:text-primary">Browse Jobs</Link></li>
            <li><Link to="/freelancers" className="hover:text-primary">Find Freelancers</Link></li>
            <li><Link to="/services" className="hover:text-primary">Explore Services</Link></li>
            <li><Link to="/pricing" className="hover:text-primary">Pricing Plans</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-foreground mb-3">Support</h3>
          <ul className="space-y-2">
            <li><Link to="/contact" className="hover:text-primary">Contact Us</Link></li>
            <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link to="/terms" className="hover:text-primary">Terms & Conditions</Link></li>
            <li><Link to="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-foreground mb-3">Connect With Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-primary"><Facebook size={20} /></a>
            <a href="#" className="hover:text-primary"><Twitter size={20} /></a>
            <a href="#" className="hover:text-primary"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-primary"><Instagram size={20} /></a>
          </div>
        </div>
      </div>
      <div className="mt-8 text-center">
        <p>&copy; {new Date().getFullYear()} Alien Marketplace. All rights reserved.</p>
        <MadeWithDyad />
      </div>
    </footer>
  );
};

export default Footer;