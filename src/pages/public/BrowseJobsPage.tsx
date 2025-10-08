import React from 'react';

const BrowseJobsPage: React.FC = () => {
  return (
    <div className="container mx-auto p-8 text-center">
      <h1 className="text-4xl font-bold mb-4">Browse Jobs</h1>
      <p className="text-lg text-muted-foreground">
        Find your next intergalactic freelance opportunity here.
      </p>
      {/* Job listings and filters will go here */}
    </div>
  );
};

export default BrowseJobsPage;