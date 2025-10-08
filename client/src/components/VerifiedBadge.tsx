import { CheckCircle, Crown, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface VerifiedBadgeProps {
  type?: "verified" | "gold" | "premium";
  size?: "sm" | "md";
}

export default function VerifiedBadge({ type = "verified", size = "sm" }: VerifiedBadgeProps) {
  const variants = {
    verified: {
      icon: CheckCircle,
      label: "Verified",
      className: "bg-verified text-verified-foreground",
    },
    gold: {
      icon: Crown,
      label: "Gold Supplier",
      className: "bg-gradient-to-r from-yellow-500 to-yellow-600 text-white",
    },
    premium: {
      icon: Star,
      label: "Premium",
      className: "bg-gradient-to-r from-purple-500 to-pink-500 text-white",
    },
  };

  const variant = variants[type];
  const Icon = variant.icon;
  const iconSize = size === "sm" ? "h-3 w-3" : "h-4 w-4";

  return (
    <Badge className={`${variant.className} gap-1 ${size === "sm" ? "text-xs" : "text-sm"}`} data-testid={`badge-${type}`}>
      <Icon className={iconSize} />
      {variant.label}
    </Badge>
  );
}
