import { useState } from 'react';
import { Send, Search, Plus, Phone, Video, MoreHorizontal, Hash, Users, Smile, Paperclip } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';

interface Contact {
  id: number;
  name: string;
  image: string;
  status: 'online' | 'offline' | 'away';
  lastSeen?: string;
  role?: string;
}

interface Message {
  id: number;
  sender: string;
  senderImage: string;
  content: string;
  timestamp: string;
  type: 'text' | 'file' | 'image';
}

interface ChatChannel {
  id: number;
  name: string;
  type: 'channel' | 'dm';
  members: number;
  unreadCount?: number;
  lastMessage?: string;
  lastMessageTime?: string;
}

export function Chat() {
  const [selectedChat, setSelectedChat] = useState<number>(1);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const contacts: Contact[] = [
    { id: 1, name: 'Sarah Johnson', image: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150', status: 'online', role: 'UI/UX Designer' },
    { id: 2, name: 'Mike Chen', image: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150', status: 'online', role: 'Backend Developer' },
    { id: 3, name: 'Emily Davis', image: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150', status: 'away', role: 'Product Manager' },
    { id: 4, name: 'Lisa Wang', image: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150', status: 'offline', lastSeen: '2 hours ago', role: 'Mobile Developer' },
    { id: 5, name: 'David Brown', image: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150', status: 'online', role: 'DevOps Engineer' }
  ];

  const channels: ChatChannel[] = [
    { id: 1, name: 'general', type: 'channel', members: 47, unreadCount: 3, lastMessage: 'Great job everyone!', lastMessageTime: '2 min ago' },
    { id: 2, name: 'development', type: 'channel', members: 12, unreadCount: 1, lastMessage: 'PR is ready for review', lastMessageTime: '15 min ago' },
    { id: 3, name: 'design', type: 'channel', members: 8, lastMessage: 'New mockups uploaded', lastMessageTime: '1 hour ago' },
    { id: 4, name: 'Sarah Johnson', type: 'dm', members: 2, unreadCount: 2, lastMessage: 'Can we discuss the project timeline?', lastMessageTime: '5 min ago' },
    { id: 5, name: 'Mike Chen', type: 'dm', members: 2, lastMessage: 'Thanks for the help!', lastMessageTime: '30 min ago' }
  ];

  const messages: Message[] = [
    { id: 1, sender: 'Sarah Johnson', senderImage: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150', content: 'Good morning everyone! Hope you all have a great day ahead.', timestamp: '9:30 AM', type: 'text' },
    { id: 2, sender: 'Mike Chen', senderImage: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150', content: 'Morning Sarah! Ready to tackle today\'s tasks.', timestamp: '9:32 AM', type: 'text' },
    { id: 3, sender: 'John Smith', senderImage: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150', content: 'I\'ve updated the project documentation. Please review when you have time.', timestamp: '9:45 AM', type: 'text' },
    { id: 4, sender: 'Emily Davis', senderImage: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150', content: 'project-requirements.pdf', timestamp: '10:15 AM', type: 'file' },
    { id: 5, sender: 'Lisa Wang', senderImage: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150', content: 'Great work on the mobile app improvements! The performance boost is noticeable.', timestamp: '10:30 AM', type: 'text' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      // In a real app, this would send the message to the backend
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredChannels = channels.filter(channel =>
    channel.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedChannel = channels.find(ch => ch.id === selectedChat);

  return (
    <div className="flex h-[calc(100vh-2rem)] bg-white rounded-lg border">
      {/* Sidebar */}
      <div className="w-80 border-r border-gray-200 flex flex-col">
        {/* Search */}
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <Tabs defaultValue="channels" className="flex-1 flex flex-col">
          <TabsList className="mx-4 mt-4">
            <TabsTrigger value="channels">Channels</TabsTrigger>
            <TabsTrigger value="people">People</TabsTrigger>
          </TabsList>

          <TabsContent value="channels" className="flex-1 mt-4">
            <ScrollArea className="h-full px-4">
              <div className="space-y-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-gray-700">Channels</h3>
                  <Button size="sm" variant="ghost">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                {filteredChannels.filter(ch => ch.type === 'channel').map((channel) => (
                  <div
                    key={channel.id}
                    onClick={() => setSelectedChat(channel.id)}
                    className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
                      selectedChat === channel.id ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                    }`}
                  >
                    <Hash className="h-4 w-4 text-gray-500" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900 truncate">{channel.name}</p>
                        {channel.unreadCount && (
                          <Badge variant="secondary" className="ml-2">
                            {channel.unreadCount}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 truncate">{channel.lastMessage}</p>
                    </div>
                  </div>
                ))}

                <Separator className="my-4" />

                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-gray-700">Direct Messages</h3>
                  <Button size="sm" variant="ghost">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                {filteredChannels.filter(ch => ch.type === 'dm').map((channel) => (
                  <div
                    key={channel.id}
                    onClick={() => setSelectedChat(channel.id)}
                    className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
                      selectedChat === channel.id ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="relative">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150" alt={channel.name} />
                        <AvatarFallback>{channel.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900 truncate">{channel.name}</p>
                        {channel.unreadCount && (
                          <Badge variant="secondary" className="ml-2">
                            {channel.unreadCount}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 truncate">{channel.lastMessage}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="people" className="flex-1 mt-4">
            <ScrollArea className="h-full px-4">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Team Members</h3>
                {filteredContacts.map((contact) => (
                  <div
                    key={contact.id}
                    onClick={() => setSelectedChat(contact.id + 10)} // Offset to avoid conflicts
                    className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <div className="relative">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={contact.image} alt={contact.name} />
                        <AvatarFallback>{contact.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 ${getStatusColor(contact.status)} rounded-full border-2 border-white`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{contact.name}</p>
                      <p className="text-xs text-gray-500 truncate">
                        {contact.status === 'online' ? 'Online' : 
                         contact.status === 'away' ? 'Away' : 
                         contact.lastSeen ? `Last seen ${contact.lastSeen}` : 'Offline'}
                      </p>
                    </div>
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(contact.status)}`} />
                  </div>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {selectedChannel?.type === 'channel' ? (
              <>
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Hash className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <h2 className="font-semibold text-gray-900">#{selectedChannel.name}</h2>
                  <p className="text-sm text-gray-500">{selectedChannel.members} members</p>
                </div>
              </>
            ) : (
              <>
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150" alt={selectedChannel?.name} />
                    <AvatarFallback>{selectedChannel?.name?.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                </div>
                <div>
                  <h2 className="font-semibold text-gray-900">{selectedChannel?.name}</h2>
                  <p className="text-sm text-gray-500">Online</p>
                </div>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Phone className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Video className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div key={message.id} className="flex gap-3">
                <Avatar className="h-8 w-8 mt-1">
                  <AvatarImage src={message.senderImage} alt={message.sender} />
                  <AvatarFallback>{message.sender.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-gray-900">{message.sender}</p>
                    <p className="text-xs text-gray-500">{message.timestamp}</p>
                  </div>
                  {message.type === 'file' ? (
                    <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg w-fit">
                      <Paperclip className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-blue-600 hover:underline cursor-pointer">
                        {message.content}
                      </span>
                    </div>
                  ) : (
                    <p className="text-gray-700">{message.content}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Message Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-end gap-2">
            <div className="flex-1 relative">
              <Input
                placeholder={`Message ${selectedChannel?.type === 'channel' ? '#' + selectedChannel.name : selectedChannel?.name}...`}
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={handleKeyPress}
                className="pr-20"
              />
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
                <Button variant="ghost" size="sm">
                  <Smile className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Paperclip className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <Button onClick={sendMessage} disabled={!newMessage.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Channel/User Info */}
      <div className="w-64 border-l border-gray-200 p-4 space-y-4">
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">
            {selectedChannel?.type === 'channel' ? 'Channel Info' : 'Profile'}
          </h3>
          
          {selectedChannel?.type === 'channel' ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-700">{selectedChannel.members} members</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 mb-2">Description</p>
                <p className="text-sm text-gray-600">
                  Team communication and general discussions
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <Avatar className="h-16 w-16 mx-auto mb-3">
                <AvatarImage src="https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150" alt={selectedChannel?.name} />
                <AvatarFallback>{selectedChannel?.name?.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <h4 className="font-medium text-gray-900">{selectedChannel?.name}</h4>
              <p className="text-sm text-gray-500">UI/UX Designer</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span className="text-sm text-gray-600">Online</span>
              </div>
            </div>
          )}
        </div>

        <Separator />

        <div>
          <h4 className="font-medium text-gray-900 mb-2">Quick Actions</h4>
          <div className="space-y-2">
            <Button variant="outline" size="sm" className="w-full justify-start">
              <Phone className="h-4 w-4 mr-2" />
              Voice Call
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start">
              <Video className="h-4 w-4 mr-2" />
              Video Call
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}