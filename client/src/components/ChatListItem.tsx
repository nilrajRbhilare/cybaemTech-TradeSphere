import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";

interface ChatListItemProps {
  id: string;
  name: string;
  lastMessage: string;
  timestamp: Date;
  unread?: number;
  online?: boolean;
  onClick?: () => void;
}

export default function ChatListItem({
  id,
  name,
  lastMessage,
  timestamp,
  unread = 0,
  online = false,
  onClick,
}: ChatListItemProps) {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  
  return (
    <div
      className="flex items-start gap-3 p-4 cursor-pointer hover-elevate active-elevate-2 border-b last:border-0 transition-all duration-200"
      onClick={onClick}
      data-testid={`chat-${id}`}
    >
      <div className="relative">
        <Avatar>
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>
        {online && (
          <div className="absolute bottom-0 right-0 h-3 w-3 bg-status-online border-2 border-card rounded-full" />
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <h3 className="font-semibold text-sm truncate">{name}</h3>
          <span className="text-xs text-muted-foreground whitespace-nowrap">
            {formatDistanceToNow(timestamp, { addSuffix: true })}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground truncate">{lastMessage}</p>
          {unread > 0 && (
            <Badge className="h-5 min-w-[20px] flex items-center justify-center px-1.5 bg-primary text-primary-foreground text-xs">
              {unread}
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}
