import React from 'react';

const TermsAndConditionsPage: React.FC = () => {
  return (
    <div className="container mx-auto p-8 text-center">
      <h1 className="text-4xl font-bold mb-4">Terms & Conditions</h1>
      <p className="text-lg text-muted-foreground">
        Our legal agreements for using the Alien Freelance Marketplace.
      </p>
      {/* Legal text will go here */}
    </div>
  );
};

export default TermsAndConditionsPage;