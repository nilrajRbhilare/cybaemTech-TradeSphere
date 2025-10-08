import { Heart, ShoppingCart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import VerifiedBadge from "./VerifiedBadge";

interface ProductCardProps {
  id: string;
  image: string;
  name: string;
  price: { min: number; max?: number; currency?: string };
  moq: number;
  supplier: {
    name: string;
    verified?: boolean;
    gold?: boolean;
  };
  rating?: number;
  orders?: number;
  onClick?: () => void;
}

export default function ProductCard({ id, image, name, price, moq, supplier, rating, orders, onClick }: ProductCardProps) {
  return (
    <Card className="overflow-hidden cursor-pointer hover-elevate active-elevate-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-1" onClick={onClick} data-testid={`product-${id}`}>
      <div className="relative aspect-square">
        <img src={image} alt={name} className="w-full h-full object-cover" />
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 h-8 w-8 bg-white/80 backdrop-blur-sm hover:bg-white"
          onClick={(e) => {
            e.stopPropagation();
            console.log('Product saved:', id);
          }}
          data-testid={`button-save-${id}`}
        >
          <Heart className="h-4 w-4" />
        </Button>
      </div>
      <CardContent className="p-3">
        <h3 className="font-semibold text-sm line-clamp-2 mb-2">{name}</h3>
        <div className="flex items-baseline gap-1 mb-2">
          <span className="text-lg font-bold text-primary">
            {price.currency || '$'}{price.min.toFixed(2)}
          </span>
          {price.max && (
            <span className="text-sm text-muted-foreground">
              - {price.currency || '$'}{price.max.toFixed(2)}
            </span>
          )}
        </div>
        <p className="text-xs text-muted-foreground mb-3">MOQ: {moq} pieces</p>
        
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground truncate">{supplier.name}</p>
          </div>
          {(supplier.verified || supplier.gold) && (
            <VerifiedBadge type={supplier.gold ? "gold" : "verified"} size="sm" />
          )}
        </div>

        {(rating || orders) && (
          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
            {rating && <span>⭐ {rating.toFixed(1)}</span>}
            {orders && <span>{orders.toLocaleString()} orders</span>}
          </div>
        )}

        <Button className="w-full" size="sm" onClick={(e) => { e.stopPropagation(); console.log('Inquire:', id); }} data-testid={`button-inquire-${id}`}>
          <ShoppingCart className="h-4 w-4 mr-2" />
          Inquire Now
        </Button>
      </CardContent>
    </Card>
  );
}
