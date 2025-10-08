import { Search, ShoppingCart, Bell, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  onMenuClick?: () => void;
  onSearchClick?: () => void;
  cartCount?: number;
  notificationCount?: number;
}

export default function Header({ onMenuClick, onSearchClick, cartCount = 0, notificationCount = 0 }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="flex h-14 items-center gap-2 px-4">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onMenuClick}
          data-testid="button-menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
        
        <div className="flex-1 max-w-2xl">
          <Button
            variant="outline"
            className="w-full justify-start text-muted-foreground hover-elevate"
            onClick={onSearchClick}
            data-testid="button-search-trigger"
          >
            <Search className="mr-2 h-4 w-4" />
            <span className="text-sm">Search products, suppliers...</span>
          </Button>
        </div>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="relative" data-testid="button-cart">
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-destructive text-destructive-foreground">
                {cartCount}
              </Badge>
            )}
          </Button>
          
          <Button variant="ghost" size="icon" className="relative" data-testid="button-notifications">
            <Bell className="h-5 w-5" />
            {notificationCount > 0 && (
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-destructive text-destructive-foreground">
                {notificationCount}
              </Badge>
            )}
          </Button>
          
          <Button variant="ghost" size="icon" data-testid="button-profile">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
