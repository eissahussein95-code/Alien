import React from 'react';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="container mx-auto p-8 text-center">
      <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
      <p className="text-lg text-muted-foreground">
        How we collect, use, and protect your data.
      </p>
      {/* Legal text will go here */}
    </div>
  );
};

export default PrivacyPolicyPage;