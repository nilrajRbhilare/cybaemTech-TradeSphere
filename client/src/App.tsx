import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/HomePage";
import SearchPage from "@/pages/SearchPage";
import MessagesPage from "@/pages/MessagesPage";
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
    return "home";
  };

  const handleTabChange = (tab: string) => {
    const routes: Record<string, string> = {
      home: "/",
      search: "/search",
      messages: "/messages",
      categories: "/",
      profile: "/",
    };
    setLocation(routes[tab] || "/");
  };

  const handleAIAssistant = () => {
    toast({
      title: "AI Assistant",
      description: "How can I help you find the perfect supplier or product today?",
    });
    console.log("AI Assistant opened");
  };

  return (
    <div className="min-h-screen bg-background">
      {location !== "/search" && location !== "/messages" && (
        <Header
          onMenuClick={() => console.log("Menu")}
          onSearchClick={() => setLocation("/search")}
          cartCount={3}
          notificationCount={5}
        />
      )}

      <main className={location !== "/search" && location !== "/messages" ? "pt-0" : ""}>
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/search" component={SearchPage} />
          <Route path="/messages" component={MessagesPage} />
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
