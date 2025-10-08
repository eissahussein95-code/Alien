import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { MessageSquare, Gavel } from 'lucide-react';

const disputes = [
  {
    id: 'd1',
    subject: 'Payment discrepancy for Project Alpha',
    status: 'Pending Review',
    lastUpdate: '2024-07-25',
    involved: 'Employer X',
  },
  {
    id: 'd2',
    subject: 'Scope creep on Galactic Marketing Project',
    status: 'Resolved',
    lastUpdate: '2024-07-10',
    involved: 'Employer Y',
  },
];

const FreelancerDisputesPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Disputes</h2>
      <p className="text-muted-foreground">Manage and track your ongoing and resolved disputes.</p>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>My Disputes</CardTitle>
          <Button><Gavel className="mr-2 h-4 w-4" /> Open New Dispute</Button>
        </CardHeader>
        <CardContent>
          {disputes.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Involved Party</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Update</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {disputes.map((dispute) => (
                  <TableRow key={dispute.id}>
                    <TableCell className="font-medium">{dispute.subject}</TableCell>
                    <TableCell>{dispute.involved}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        dispute.status === 'Pending Review' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                        dispute.status === 'Resolved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                        'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                      }`}>
                        {dispute.status}
                      </span>
                    </TableCell>
                    <TableCell>{dispute.lastUpdate}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm"><MessageSquare className="mr-2 h-4 w-4" /> View Details</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-muted-foreground">No disputes found.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default FreelancerDisputesPage;