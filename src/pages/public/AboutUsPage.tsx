import React from 'react';

const AboutUsPage: React.FC = () => {
  return (
    <div className="container mx-auto p-8 text-center">
      <h1 className="text-4xl font-bold mb-4">About Us</h1>
      <p className="text-lg text-muted-foreground">
        Learn more about our mission, vision, and values at Alien Freelance Marketplace.
      </p>
      {/* Content will go here */}
    </div>
  );
};

export default AboutUsPage;