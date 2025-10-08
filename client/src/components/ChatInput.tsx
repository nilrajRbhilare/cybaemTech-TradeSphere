import { Send, Paperclip, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

interface ChatInputProps {
  onSend?: (message: string) => void;
  onAttach?: () => void;
  onVoice?: () => void;
}

export default function ChatInput({ onSend, onAttach, onVoice }: ChatInputProps) {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim()) {
      onSend?.(message);
      setMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t bg-card p-3">
      <div className="flex items-end gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={onAttach}
          data-testid="button-attach"
        >
          <Paperclip className="h-5 w-5" />
        </Button>
        
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
          className="resize-none min-h-[44px] max-h-32"
          rows={1}
          data-testid="input-message"
        />
        
        {message.trim() ? (
          <Button
            size="icon"
            onClick={handleSend}
            data-testid="button-send"
          >
            <Send className="h-5 w-5" />
          </Button>
        ) : (
          <Button
            variant="ghost"
            size="icon"
            onClick={onVoice}
            data-testid="button-voice"
          >
            <Mic className="h-5 w-5" />
          </Button>
        )}
      </div>
    </div>
  );
}
