import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FloatingAIButtonProps {
  onClick?: () => void;
}

export default function FloatingAIButton({ onClick }: FloatingAIButtonProps) {
  return (
    <Button
      size="icon"
      className="fixed bottom-20 right-4 z-50 h-14 w-14 rounded-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 shadow-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl animate-pulse"
      onClick={onClick}
      data-testid="button-ai-assistant"
    >
      <Sparkles className="h-6 w-6 text-white" />
    </Button>
  );
}
