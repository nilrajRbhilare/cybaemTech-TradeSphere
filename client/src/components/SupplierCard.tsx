import { MessageSquare, Store, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import VerifiedBadge from "./VerifiedBadge";

interface SupplierCardProps {
  id: string;
  name: string;
  location: string;
  verified?: boolean;
  gold?: boolean;
  premium?: boolean;
  products: number;
  responseRate: number;
  onMessage?: () => void;
  onViewStore?: () => void;
}

export default function SupplierCard({
  id,
  name,
  location,
  verified,
  gold,
  premium,
  products,
  responseRate,
  onMessage,
  onViewStore,
}: SupplierCardProps) {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  
  return (
    <Card className="hover-elevate active-elevate-2 transition-all duration-300 hover:shadow-lg" data-testid={`supplier-${id}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3 mb-4">
          <Avatar className="h-12 w-12">
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm mb-1 line-clamp-1">{name}</h3>
            <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
              <MapPin className="h-3 w-3" />
              <span className="truncate">{location}</span>
            </div>
            <div className="flex gap-1 flex-wrap">
              {verified && <VerifiedBadge type="verified" size="sm" />}
              {gold && <VerifiedBadge type="gold" size="sm" />}
              {premium && <VerifiedBadge type="premium" size="sm" />}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
          <div>
            <p className="text-muted-foreground text-xs">Products</p>
            <p className="font-semibold">{products.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-xs">Response Rate</p>
            <p className="font-semibold text-success">{responseRate}%</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            className="flex-1"
            onClick={onMessage}
            data-testid={`button-message-${id}`}
          >
            <MessageSquare className="h-4 w-4 mr-2" />
            Message
          </Button>
          <Button
            className="flex-1"
            onClick={onViewStore}
            data-testid={`button-store-${id}`}
          >
            <Store className="h-4 w-4 mr-2" />
            View Store
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
