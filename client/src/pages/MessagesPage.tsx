import { ArrowLeft, MoreVertical, Phone, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import ChatListItem from "@/components/ChatListItem";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useState, useRef, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  content: string;
  timestamp: Date;
  isSent: boolean;
  isRead?: boolean;
}

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<Record<string, Message[]>>({
    '1': [
      { id: '1', content: "Hello, I'm interested in your LED lighting products. What's your MOQ?", timestamp: new Date(Date.now() - 15 * 60 * 1000), isSent: true, isRead: true },
      { id: '2', content: "Hello! Thank you for your inquiry. Our MOQ for LED panels is 100 pieces.", timestamp: new Date(Date.now() - 12 * 60 * 1000), isSent: false },
      { id: '3', content: "We offer bulk discounts for orders over 500 units. Would you like to discuss pricing?", timestamp: new Date(Date.now() - 12 * 60 * 1000), isSent: false },
      { id: '4', content: "Yes, I'm interested in ordering 1000 units. Can you send me a detailed quote?", timestamp: new Date(Date.now() - 8 * 60 * 1000), isSent: true, isRead: true },
      { id: '5', content: "Certainly! I'll prepare a quote for you right away.", timestamp: new Date(Date.now() - 5 * 60 * 1000), isSent: false },
    ],
    '2': [],
    '3': [],
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const chats = [
    { id: '1', name: 'Tech Electronics Co.', lastMessage: 'Thank you for your inquiry...', timestamp: new Date(Date.now() - 5 * 60 * 1000), unread: 2, online: true },
    { id: '2', name: 'Bright Future Lighting', lastMessage: 'We can offer you a 10% discount...', timestamp: new Date(Date.now() - 30 * 60 * 1000), unread: 0, online: false },
    { id: '3', name: 'Precision Manufacturing', lastMessage: 'The samples have been shipped', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), unread: 1, online: true },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, selectedChat]);

  const handleSendMessage = (content: string) => {
    if (!selectedChat || !content.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      content: content.trim(),
      timestamp: new Date(),
      isSent: true,
      isRead: false,
    };

    setChatMessages(prev => ({
      ...prev,
      [selectedChat]: [...(prev[selectedChat] || []), newMessage]
    }));

    // Simulate supplier response after 2 seconds
    setTimeout(() => {
      const responseMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "Thank you for your message. We will get back to you shortly with the requested information.",
        timestamp: new Date(),
        isSent: false,
      };

      setChatMessages(prev => ({
        ...prev,
        [selectedChat]: [...(prev[selectedChat] || []), responseMessage]
      }));

      toast({
        title: "New message",
        description: `${chats.find(c => c.id === selectedChat)?.name} replied`,
      });
    }, 2000);
  };

  const messages = selectedChat ? (chatMessages[selectedChat] || []) : [];

  if (selectedChat) {
    const chat = chats.find(c => c.id === selectedChat);
    if (!chat) return null;

    return (
      <div className="flex flex-col h-screen" data-testid="page-chat">
        <div className="sticky top-0 z-50 bg-card border-b">
          <div className="flex items-center gap-3 p-3">
            <Button variant="ghost" size="icon" onClick={() => setSelectedChat(null)} data-testid="button-back-to-list">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {chat.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm truncate">{chat.name}</h3>
              <p className="text-xs text-muted-foreground">{chat.online ? 'Online' : 'Offline'}</p>
            </div>
            <Button variant="ghost" size="icon" data-testid="button-voice-call">
              <Phone className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-video-call">
              <Video className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-chat-menu">
              <MoreVertical className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 bg-muted/30">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} {...msg} />
          ))}
          <div ref={messagesEndRef} />
        </div>

        <ChatInput
          onSend={handleSendMessage}
          onAttach={() => toast({ title: "Attachment", description: "File attachment feature coming soon!" })}
          onVoice={() => toast({ title: "Voice Message", description: "Voice message feature coming soon!" })}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen pb-16" data-testid="page-messages">
      <div className="sticky top-0 z-50 bg-background border-b p-4">
        <h1 className="text-xl font-bold">Messages</h1>
      </div>
      <div className="flex-1 overflow-auto">
        {chats.map((chat) => (
          <ChatListItem
            key={chat.id}
            {...chat}
            onClick={() => setSelectedChat(chat.id)}
          />
        ))}
      </div>
    </div>
  );
}
