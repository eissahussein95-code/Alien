import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'; // Added CardDescription
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { MessageSquare, Send } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const FreelancerMessagesPage: React.FC = () => {
  // Placeholder for conversations and messages
  const conversations = [
    { id: '1', name: 'Acme Galactic Corp', lastMessage: 'Regarding the warp core project...', avatar: '/placeholder.svg' },
    { id: '2', name: 'Cosmic Insights Ltd.', lastMessage: 'Your data analysis proposal...', avatar: '/placeholder.svg' },
    { id: '3', name: 'Universal Communications', lastMessage: 'Klingon translation update.', avatar: '/placeholder.svg' },
  ];

  const currentMessages = [
    { id: 'm1', sender: 'Acme Galactic Corp', text: 'Hi Zorgon, we loved your proposal for the warp core engineering role!', time: '10:00 AM' },
    { id: 'm2', sender: 'You', text: 'Thank you! I\'m excited about the opportunity.', time: '10:05 AM' },
    { id: 'm3', sender: 'Acme Galactic Corp', text: 'Great! Can you provide your availability for a quick video call next week?', time: '10:10 AM' },
  ];

  return (
    <div className="flex h-[calc(100vh-200px)] space-x-4"> {/* Adjust height as needed */}
      {/* Conversations List */}
      <Card className="w-1/3 flex flex-col">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" /> Messages
          </CardTitle>
        </CardHeader>
        <ScrollArea className="flex-grow">
          <CardContent className="p-0">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                className="flex items-center gap-3 p-4 border-b hover:bg-muted cursor-pointer"
              >
                <Avatar>
                  <AvatarImage src={conv.avatar} alt={conv.name} />
                  <AvatarFallback>{conv.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-semibold">{conv.name}</p>
                  <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </ScrollArea>
      </Card>

      {/* Chat Window */}
      <Card className="flex-1 flex flex-col">
        <CardHeader className="border-b">
          <CardTitle>Acme Galactic Corp</CardTitle>
          <CardDescription>Active 5 minutes ago</CardDescription>
        </CardHeader>
        <ScrollArea className="flex-grow p-4">
          <div className="space-y-4">
            {currentMessages.map((msg) => (
              <div
                key={msg.id}
                className={msg.sender === 'You' ? 'flex justify-end' : 'flex justify-start'}
              >
                <div
                  className={
                    msg.sender === 'You'
                      ? 'bg-primary text-primary-foreground rounded-lg p-3 max-w-[70%]'
                      : 'bg-muted rounded-lg p-3 max-w-[70%]'
                  }
                >
                  <p className="text-sm">{msg.text}</p>
                  <p className="text-xs text-muted-foreground text-right mt-1}>{msg.time}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
        <CardContent className="border-t p-4 flex items-center gap-2">
          <Input placeholder="Type your message..." className="flex-grow" />
          <Button><Send className="h-4 w-4" /></Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default FreelancerMessagesPage;