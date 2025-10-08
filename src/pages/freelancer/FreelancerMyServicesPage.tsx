import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const FreelancerMyServicesPage: React.FC = () => {
  // Placeholder for services data
  const services = [
    {
      id: '1',
      title: 'Custom Starship Blueprints',
      description: 'I will design bespoke starship blueprints tailored to your galactic needs.',
      price: '500 Credits',
      category: 'Engineering',
    },
    {
      id: '2',
      title: 'Exoplanet Marketing Strategy',
      description: 'Develop a comprehensive marketing strategy to launch your product on new exoplanets.',
      price: '1000 Credits',
      category: 'Marketing',
    },
    {
      id: '3',
      title: 'Alien Species Database Entry',
      description: 'Create detailed and accurate entries for the Universal Alien Species Database.',
      price: '200 Credits',
      category: 'Data Entry',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">My Services</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button><PlusCircle className="mr-2 h-4 w-4" /> Add New Service</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Service</DialogTitle>
              <DialogDescription>
                Describe the service you offer to potential employers.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="serviceTitle" className="text-right">
                  Title
                </Label>
                <Input id="serviceTitle" defaultValue="New Service Title" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="serviceDescription" className="text-right">
                  Description
                </Label>
                <Textarea id="serviceDescription" defaultValue="A brief description of your service." className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="servicePrice" className="text-right">
                  Price
                </Label>
                <Input id="servicePrice" defaultValue="500 Credits" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="serviceCategory" className="text-right">
                  Category
                </Label>
                <Input id="serviceCategory" defaultValue="General" className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Save Service</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Card key={service.id}>
            <CardHeader>
              <CardTitle>{service.title}</CardTitle>
              <CardDescription>{service.category}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-muted-foreground text-sm">{service.description}</p>
              <p className="text-lg font-semibold">{service.price}</p>
              <div className="flex space-x-2 mt-4">
                <Button variant="outline" size="sm"><Edit className="mr-2 h-4 w-4" /> Edit</Button>
                <Button variant="destructive" size="sm"><Trash2 className="mr-2 h-4 w-4" /> Delete</Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {services.length === 0 && (
          <p className="text-muted-foreground">You haven't added any services yet.</p>
        )}
      </div>
    </div>
  );
};

export default FreelancerMyServicesPage;