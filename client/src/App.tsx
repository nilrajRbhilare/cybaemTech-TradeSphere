import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/HomePage";
import SearchPage from "@/pages/SearchPage";
import MessagesPage from "@/pages/MessagesPage";
import ProductDetailPage from "@/pages/ProductDetailPage";
import CategoriesPage from "@/pages/CategoriesPage";
import CategoryProductsPage from "@/pages/CategoryProductsPage";
import SupplierProfilePage from "@/pages/SupplierProfilePage";
import ProfilePage from "@/pages/ProfilePage";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import FloatingAIButton from "@/components/FloatingAIButton";
import ThemeToggle from "@/components/ThemeToggle";
import { useToast } from "@/hooks/use-toast";

function Router() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();

  const getActiveTab = () => {
    if (location === "/") return "home";
    if (location === "/search") return "search";
    if (location === "/messages") return "messages";
    if (location === "/categories") return "categories";
    if (location === "/profile") return "profile";
    return "home";
  };

  const handleTabChange = (tab: string) => {
    const routes: Record<string, string> = {
      home: "/",
      search: "/search",
      messages: "/messages",
      categories: "/categories",
      profile: "/profile",
    };
    setLocation(routes[tab] || "/");
  };

  const handleAIAssistant = () => {
    toast({
      title: "🤖 TradeSphere AI Assistant",
      description: "How can I help you find the perfect supplier or product today?",
    });
    console.log("AI Assistant opened");
  };

  const showHeaderAndNav = !location.startsWith("/search") && 
                           !location.startsWith("/messages") && 
                           !location.startsWith("/product/") &&
                           !location.startsWith("/categories") &&
                           !location.startsWith("/category/") &&
                           !location.startsWith("/supplier/") &&
                           !location.startsWith("/profile");

  return (
    <div className="min-h-screen bg-background">
      {showHeaderAndNav && (
        <Header
          onMenuClick={() => {
            toast({
              title: "Menu",
              description: "Menu functionality coming soon!",
            });
          }}
          onSearchClick={() => setLocation("/search")}
          cartCount={3}
          notificationCount={5}
        />
      )}

      <main className={showHeaderAndNav ? "pt-0" : ""}>
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/search" component={SearchPage} />
          <Route path="/messages" component={MessagesPage} />
          <Route path="/product/:id" component={ProductDetailPage} />
          <Route path="/categories" component={CategoriesPage} />
          <Route path="/category/:category" component={CategoryProductsPage} />
          <Route path="/supplier/:id" component={SupplierProfilePage} />
          <Route path="/profile" component={ProfilePage} />
          <Route component={NotFound} />
        </Switch>
      </main>

      <BottomNav activeTab={getActiveTab()} onTabChange={handleTabChange} />
      <FloatingAIButton onClick={handleAIAssistant} />
      
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
