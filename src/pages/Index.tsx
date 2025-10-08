import { MadeWithDyad } from "@/components/made-with-dyad";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const Index = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
      {/* Hero Section */}
      <section className="w-full py-20 text-center bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <h1 className="text-5xl font-extrabold mb-4">Find Your Next Interstellar Gig</h1>
        <p className="text-xl mb-8">Connect with alien talent and employers across the galaxy.</p>
        <div className="flex w-full max-w-md mx-auto space-x-2">
          <Input type="text" placeholder="Search for jobs, freelancers, or services..." className="flex-grow" />
          <Button type="submit" className="bg-white text-indigo-600 hover:bg-gray-100">
            <Search className="mr-2 h-4 w-4" /> Search
          </Button>
        </div>
      </section>

      {/* Featured Carousels Section */}
      <section className="w-full py-16 bg-background">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10 text-foreground">Featured on Alien Marketplace</h2>
          
          {/* Featured Freelancers */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold mb-6 text-foreground">Top Freelancers</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {/* Placeholder for freelancer cards */}
              <div className="bg-card p-6 rounded-lg shadow-md text-center">
                <h4 className="font-bold text-lg text-foreground">Zorgon the Coder</h4>
                <p className="text-muted-foreground">Expert in Quantum Algorithms</p>
                <Button variant="link" className="mt-2">View Profile</Button>
              </div>
              <div className="bg-card p-6 rounded-lg shadow-md text-center">
                <h4 className="font-bold text-lg text-foreground">K'tharr the Designer</h4>
                <p className="text-muted-foreground">Galactic UI/UX Specialist</p>
                <Button variant="link" className="mt-2">View Profile</Button>
              </div>
              <div className="bg-card p-6 rounded-lg shadow-md text-center">
                <h4 className="font-bold text-lg text-foreground">Blorp the Writer</h4>
                <p className="text-muted-foreground">Interstellar Content Creator</p>
                <Button variant="link" className="mt-2">View Profile</Button>
              </div>
              <div className="bg-card p-6 rounded-lg shadow-md text-center">
                <h4 className="font-bold text-lg text-foreground">Xylar the Engineer</h4>
                <p className="text-muted-foreground">Starship Systems Architect</p>
                <Button variant="link" className="mt-2">View Profile</Button>
              </div>
            </div>
          </div>

          {/* Featured Jobs */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold mb-6 text-foreground">Hot Jobs</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Placeholder for job cards */}
              <div className="bg-card p-6 rounded-lg shadow-md">
                <h4 className="font-bold text-lg text-foreground">Seeking Warp Core Engineer</h4>
                <p className="text-muted-foreground">Acme Galactic Corp</p>
                <Button variant="link" className="mt-2">View Job</Button>
              </div>
              <div className="bg-card p-6 rounded-lg shadow-md">
                <h4 className="font-bold text-lg text-foreground">Nebula Data Analyst Needed</h4>
                <p className="text-muted-foreground">Cosmic Insights Ltd.</p>
                <Button variant="link" className="mt-2">View Job</Button>
              </div>
              <div className="bg-card p-6 rounded-lg shadow-md">
                <h4 className="font-bold text-lg text-foreground">Alien Language Translator</h4>
                <p className="text-muted-foreground">Universal Communications</p>
                <Button variant="link" className="mt-2">View Job</Button>
              </div>
            </div>
          </div>

          {/* Featured Services */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-foreground">Popular Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {/* Placeholder for service cards */}
              <div className="bg-card p-6 rounded-lg shadow-md text-center">
                <h4 className="font-bold text-lg text-foreground">Custom Starship Blueprints</h4>
                <p className="text-muted-foreground">Starting at 500 Credits</p>
                <Button variant="link" className="mt-2">View Service</Button>
              </div>
              <div className="bg-card p-6 rounded-lg shadow-md text-center">
                <h4 className="font-bold text-lg text-foreground">Exoplanet Marketing Strategy</h4>
                <p className="text-muted-foreground">Starting at 1000 Credits</p>
                <Button variant="link" className="mt-2">View Service</Button>
              </div>
              <div className="bg-card p-6 rounded-lg shadow-md text-center">
                <h4 className="font-bold text-lg text-foreground">Alien Species Database Entry</h4>
                <p className="text-muted-foreground">Starting at 200 Credits</p>
                <Button variant="link" className="mt-2">View Service</Button>
              </div>
              <div className="bg-card p-6 rounded-lg shadow-md text-center">
                <h4 className="font-bold text-lg text-foreground">Galactic Legal Consultation</h4>
                <p className="text-muted-foreground">Starting at 800 Credits</p>
                <Button variant="link" className="mt-2">View Service</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;