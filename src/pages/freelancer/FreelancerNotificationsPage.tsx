import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bell, CheckCircle, Info, XCircle } from 'lucide-react';

const notifications = [
  {
    id: 'n1',
    type: 'info',
    message: 'Your proposal for "Warp Core Engineer" has been viewed by Acme Galactic Corp.',
    timestamp: '2 hours ago',
    read: false,
  },
  {
    id: 'n2',
    type: 'success',
    message: 'Payment of 1500 Credits for Project Alpha has been successfully processed.',
    timestamp: '1 day ago',
    read: false,
  },
  {
    id: 'n3',
    type: 'error',
    message: 'Failed to upload your resume. Please check the file format and try again.',
    timestamp: '3 days ago',
    read: true,
  },
  {
    id: 'n4',
    type: 'info',
    message: 'New job listing: "Interstellar Data Analyst" posted by Cosmic Insights Ltd.',
    timestamp: '1 week ago',
    read: true,
  },
];

const FreelancerNotificationsPage: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'error': return <XCircle className="h-5 w-5 text-red-500" />;
      case 'info':
      default: return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Notifications</h2>
      <p className="text-muted-foreground">Stay updated with the latest activities and alerts.</p>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Notifications</CardTitle>
          <Button variant="outline" size="sm">Mark All as Read</Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {notifications.length > 0 ? (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`flex items-start space-x-3 p-3 rounded-md ${
                  !notification.read ? 'bg-accent/20 border border-accent' : 'bg-card border border-border'
                }`}
              >
                <div className="flex-shrink-0 mt-1">
                  {getIcon(notification.type)}
                </div>
                <div className="flex-grow">
                  <p className={`text-sm ${!notification.read ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>
                    {notification.message}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{notification.timestamp}</p>
                </div>
                {!notification.read && (
                  <Button variant="ghost" size="sm" className="flex-shrink-0">Mark as Read</Button>
                )}
              </div>
            ))
          ) : (
            <p className="text-muted-foreground">No new notifications.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default FreelancerNotificationsPage;