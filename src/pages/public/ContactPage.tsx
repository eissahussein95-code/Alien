import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <div className="container mx-auto p-8 text-center">
      <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
      <p className="text-lg text-muted-foreground">
        Have questions? Reach out to our support team.
      </p>
      {/* Contact form will go here */}
    </div>
  );
};

export default ContactPage;