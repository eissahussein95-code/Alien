import React from 'react';

const BrowseProjectsPage: React.FC = () => {
  return (
    <div className="container mx-auto p-8 text-center">
      <h1 className="text-4xl font-bold mb-4">Browse Projects</h1>
      <p className="text-lg text-muted-foreground">
        View public project listings and find opportunities to collaborate.
      </p>
      {/* Project listings will go here */}
    </div>
  );
};

export default BrowseProjectsPage;