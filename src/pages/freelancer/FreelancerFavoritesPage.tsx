import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Briefcase, User, FolderOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

const FreelancerFavoritesPage: React.FC = () => {
  // Placeholder for favorited items
  const favoriteJobs = [
    { id: 'fj1', title: 'Advanced AI Core Programmer', company: 'Galactic Innovations', type: 'Job', icon: Briefcase },
    { id: 'fj2', title: 'Exoplanet Geologist', company: 'Cosmic Exploration Co.', type: 'Job', icon: Briefcase },
  ];

  const favoriteFreelancers = [
    { id: 'ff1', name: 'Anya the Architect', skill: 'Space Station Design', type: 'Freelancer', icon: User },
    { id: 'ff2', name: 'Kaelen the Linguist', skill: 'Xenolingual Translation', type: 'Freelancer', icon: User },
  ];

  const favoriteProjects = [
    { id: 'fp1', title: 'Mars Colony Infrastructure', client: 'Terraforming Inc.', type: 'Project', icon: FolderOpen },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">My Favorites</h2>
      <p className="text-muted-foreground">Keep track of jobs, freelancers, and projects you're interested in.</p>

      {/* Favorite Jobs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5" /> Favorite Jobs
          </CardTitle>
          <CardDescription>Jobs you've saved for later.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          {favoriteJobs.length > 0 ? (
            favoriteJobs.map((item) => (
              <div key={item.id} className="flex items-center justify-between border-b pb-2 last:border-b-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <item.icon className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.company}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">View</Button>
              </div>
            ))
          ) : (
            <p className="text-muted-foreground">No favorite jobs yet.</p>
          )}
        </CardContent>
      </Card>

      {/* Favorite Freelancers */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" /> Favorite Freelancers
          </CardTitle>
          <CardDescription>Freelancers you might want to hire or collaborate with.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          {favoriteFreelancers.length > 0 ? (
            favoriteFreelancers.map((item) => (
              <div key={item.id} className="flex items-center justify-between border-b pb-2 last:border-b-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <item.icon className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.skill}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">View Profile</Button>
              </div>
            ))
          ) : (
            <p className="text-muted-foreground">No favorite freelancers yet.</p>
          )}
        </CardContent>
      </Card>

      {/* Favorite Projects */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderOpen className="h-5 w-5" /> Favorite Projects
          </CardTitle>
          <CardDescription>Projects you've saved for inspiration or future reference.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          {favoriteProjects.length > 0 ? (
            favoriteProjects.map((item) => (
              <div key={item.id} className="flex items-center justify-between border-b pb-2 last:border-b-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <item.icon className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.client}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">View Project</Button>
              </div>
            ))
          ) : (
            <p className="text-muted-foreground">No favorite projects yet.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default FreelancerFavoritesPage;