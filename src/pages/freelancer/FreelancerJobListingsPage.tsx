import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const FreelancerJobListingsPage: React.FC = () => {
  // Placeholder for job listings data
  const jobListings = [
    {
      id: 'job1',
      title: 'Warp Core Engineer Needed',
      company: 'Acme Galactic Corp',
      description: 'Seeking a highly skilled engineer to maintain and optimize our fleet\'s warp cores. Experience with quantum entanglement drives is a plus.',
      budget: '1500 Credits',
      posted: '2 days ago',
      skills: ['Quantum Physics', 'Engineering', 'Warp Drive Maintenance'],
    },
    {
      id: 'job2',
      title: 'Interstellar Data Analyst',
      company: 'Cosmic Insights Ltd.',
      description: 'Analyze vast datasets from exoplanetary probes to uncover new celestial phenomena. Proficiency in advanced statistical models required.',
      budget: '1200 Credits',
      posted: '1 week ago',
      skills: ['Data Analysis', 'Statistics', 'Python', 'Big Data'],
    },
    {
      id: 'job3',
      title: 'Alien Language Translator (Klingon/English)',
      company: 'Universal Communications',
      description: 'Translate diplomatic communications between Federation and Klingon empires. Must be fluent in both languages and cultural nuances.',
      budget: '1000 Credits',
      posted: '3 days ago',
      skills: ['Translation', 'Linguistics', 'Klingon', 'Diplomacy'],
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Job Listings</h2>
      <p className="text-muted-foreground">Browse available jobs and submit your proposals.</p>

      <div className="flex space-x-2 mb-6">
        <Input placeholder="Search jobs by title, company, or skill..." className="flex-grow" />
        <Button><Search className="mr-2 h-4 w-4" /> Search</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
        {jobListings.map((job) => (
          <Card key={job.id}>
            <CardHeader>
              <CardTitle>{job.title}</CardTitle>
              <CardDescription className="flex justify-between items-center">
                <span>{job.company}</span>
                <span className="text-sm text-primary font-semibold">{job.budget}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-muted-foreground text-sm line-clamp-2">{job.description}</p>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill, index) => (
                  <span key={index} className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                    {skill}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center mt-4">
                <span className="text-xs text-muted-foreground">Posted {job.posted}</span>
                <Button size="sm">View & Apply</Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {jobListings.length === 0 && (
          <p className="text-muted-foreground">No job listings found.</p>
        )}
      </div>
    </div>
  );
};

export default FreelancerJobListingsPage;