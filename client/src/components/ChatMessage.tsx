import { formatDistanceToNow } from "date-fns";
import { Check, CheckCheck } from "lucide-react";

interface ChatMessageProps {
  id: string;
  content: string;
  timestamp: Date;
  isSent: boolean;
  isRead?: boolean;
  isDelivered?: boolean;
}

export default function ChatMessage({
  id,
  content,
  timestamp,
  isSent,
  isRead = false,
  isDelivered = false,
}: ChatMessageProps) {
  return (
    <div
      className={`flex ${isSent ? 'justify-end' : 'justify-start'} mb-4`}
      data-testid={`message-${id}`}
    >
      <div className={`max-w-[75%] ${isSent ? 'items-end' : 'items-start'} flex flex-col`}>
        <div
          className={`rounded-2xl px-4 py-2 ${
            isSent
              ? 'bg-gradient-to-r from-primary to-primary/90 text-primary-foreground'
              : 'bg-card border'
          }`}
        >
          <p className="text-sm break-words">{content}</p>
        </div>
        <div className="flex items-center gap-1 mt-1 px-2">
          <span className="text-xs text-muted-foreground">
            {formatDistanceToNow(timestamp, { addSuffix: true })}
          </span>
          {isSent && (
            <span className="ml-1">
              {isRead ? (
                <CheckCheck className="h-3 w-3 text-primary" />
              ) : isDelivered ? (
                <CheckCheck className="h-3 w-3 text-muted-foreground" />
              ) : (
                <Check className="h-3 w-3 text-muted-foreground" />
              )}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
