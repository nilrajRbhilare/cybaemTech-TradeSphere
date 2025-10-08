import { ArrowLeft, User, Settings, Heart, ShoppingBag, FileText, HelpCircle, LogOut, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const menuItems = [
    { icon: ShoppingBag, label: 'My Orders', badge: '3', onClick: () => toast({ title: 'My Orders', description: 'Order history feature coming soon!' }) },
    { icon: Heart, label: 'Saved Products', badge: '12', onClick: () => toast({ title: 'Saved Products', description: 'View your saved products feature coming soon!' }) },
    { icon: FileText, label: 'RFQ & Quotes', badge: '5', onClick: () => toast({ title: 'RFQ & Quotes', description: 'Manage your RFQs and quotes feature coming soon!' }) },
    { icon: User, label: 'Account Settings', onClick: () => toast({ title: 'Account Settings', description: 'Update your account settings feature coming soon!' }) },
    { icon: Settings, label: 'Preferences', onClick: () => toast({ title: 'Preferences', description: 'Manage your preferences feature coming soon!' }) },
    { icon: HelpCircle, label: 'Help & Support', onClick: () => toast({ title: 'Help & Support', description: 'Contact support feature coming soon!' }) },
  ];

  const stats = [
    { label: 'Orders', value: '23' },
    { label: 'Saved', value: '45' },
    { label: 'Reviews', value: '12' },
  ];

  return (
    <div className="min-h-screen bg-background pb-20" data-testid="page-profile">
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="flex items-center gap-3 p-4">
          <Button variant="ghost" size="icon" onClick={() => setLocation('/')} data-testid="button-back">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Profile</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Profile Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-primary/10 text-primary text-2xl font-semibold">
                  JD
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-xl font-bold mb-1">John Doe</h2>
                <p className="text-sm text-muted-foreground">john.doe@example.com</p>
                <Button variant="outline" size="sm" className="mt-2" onClick={() => toast({ title: 'Edit Profile', description: 'Edit profile feature coming soon!' })}>
                  Edit Profile
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <p className="text-2xl font-bold text-primary">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Menu Items */}
        <Card>
          <CardContent className="p-0">
            {menuItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  onClick={item.onClick}
                  className="w-full flex items-center gap-4 p-4 hover-elevate active-elevate-2 border-b last:border-0"
                  data-testid={`menu-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Icon className="h-5 w-5 text-muted-foreground" />
                  <span className="flex-1 text-left font-medium">{item.label}</span>
                  {item.badge && (
                    <span className="bg-primary text-primary-foreground text-xs font-semibold px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </button>
              );
            })}
          </CardContent>
        </Card>

        {/* Logout */}
        <Button
          variant="outline"
          className="w-full text-destructive hover:bg-destructive/10"
          onClick={() => toast({ title: 'Logout', description: 'You have been logged out successfully!' })}
          data-testid="button-logout"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>

        {/* App Info */}
        <div className="text-center text-sm text-muted-foreground pt-4">
          <p>TradeSphere v1.0.0</p>
          <p className="mt-1">© 2024 TradeSphere. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
