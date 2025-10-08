import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { PlusCircle, Upload } from 'lucide-react';

const FreelancerProfilePage: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <div className="flex items-center space-x-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src="/placeholder.svg" alt="Profile Picture" />
              <AvatarFallback>FL</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-2xl">Zorgon the Coder</CardTitle>
              <CardDescription>Expert in Quantum Algorithms</CardDescription>
            </div>
          </div>
          <Button>Edit Profile</Button>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            A highly skilled quantum algorithm specialist from the Andromeda galaxy,
            with 10 cycles of experience in interdimensional data processing and
            sub-atomic code optimization.
          </p>
        </CardContent>
      </Card>

      {/* Personal Information */}
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Manage your basic profile details.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" defaultValue="Zorgon" />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" defaultValue="The Coder" />
            </div>
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="zorgon@andromeda.com" disabled />
          </div>
          <div>
            <Label htmlFor="headline">Headline</Label>
            <Input id="headline" defaultValue="Expert in Quantum Algorithms" />
          </div>
          <div>
            <Label htmlFor="bio">Biography</Label>
            <Textarea
              id="bio"
              defaultValue="A highly skilled quantum algorithm specialist from the Andromeda galaxy, with 10 cycles of experience in interdimensional data processing and sub-atomic code optimization."
              rows={5}
            />
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      {/* Skills */}
      <Card>
        <CardHeader>
          <CardTitle>Skills</CardTitle>
          <CardDescription>Add or remove skills to showcase your expertise.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Quantum Algorithms
            </span>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Interdimensional Data Processing
            </span>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Sub-atomic Code Optimization
            </span>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              React
            </span>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Node.js
            </span>
          </div>
          <div className="flex space-x-2">
            <Input placeholder="Add new skill" className="flex-grow" />
            <Button variant="outline"><PlusCircle className="mr-2 h-4 w-4" /> Add Skill</Button>
          </div>
        </CardContent>
      </Card>

      {/* Portfolio */}
      <Card>
        <CardHeader>
          <CardTitle>Portfolio</CardTitle>
          <CardDescription>Showcase your best work to potential employers.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Placeholder Portfolio Item 1 */}
          <div className="border rounded-lg p-4 space-y-2">
            <h4 className="font-semibold">Galactic Navigation System</h4>
            <p className="text-muted-foreground text-sm">Developed a real-time navigation system for interstellar travel.</p>
            <Button variant="outline" size="sm">View Project</Button>
          </div>
          {/* Placeholder Portfolio Item 2 */}
          <div className="border rounded-lg p-4 space-y-2">
            <h4 className="font-semibold">Exoplanet Climate Modeler</h4>
            <p className="text-muted-foreground text-sm">Created a predictive model for exoplanet atmospheric conditions.</p>
            <Button variant="outline" size="sm">View Project</Button>
          </div>
          <Button variant="outline" className="h-auto min-h-[120px] flex flex-col items-center justify-center border-dashed">
            <PlusCircle className="h-6 w-6 mb-2" />
            Add New Project
          </Button>
        </CardContent>
      </Card>

      {/* Resume Upload */}
      <Card>
        <CardHeader>
          <CardTitle>Resume</CardTitle>
          <CardDescription>Upload your resume for employers to review.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-4">
            <Input id="resume" type="file" className="hidden" />
            <Label htmlFor="resume" className="flex items-center space-x-2 cursor-pointer text-primary hover:underline">
              <Upload className="h-5 w-5" />
              <span>Upload New Resume (PDF)</span>
            </Label>
            <span className="text-muted-foreground text-sm">Current: zorgon_resume_2024.pdf</span>
          </div>
          <Button variant="outline">Download Current Resume</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default FreelancerProfilePage;