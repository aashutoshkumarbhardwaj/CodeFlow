import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { GamificationProvider } from "@/contexts/GamificationContext";
import Index from "./pages/Index";
import Programming from "./pages/Programming";
import Databases from "./pages/Databases";
import OpenSource from "./pages/OpenSource";
import Docs from "./pages/Docs";
import LanguageEditor from "./pages/LanguageEditor";
import DatabaseEditor from "./pages/DatabaseEditor";
import DailyChallenge from "./pages/DailyChallenge";
import Profile from "./pages/Profile";
import Visualizer from "./pages/Visualizer";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Wrapper component to conditionally render navbar
function AppContent() {
  const location = useLocation();
  
  // Hide navbar on editor pages (they have their own IDE layout)
  const isEditorPage = 
    location.pathname.startsWith("/programming/") && location.pathname !== "/programming" ||
    location.pathname.startsWith("/databases/") && location.pathname !== "/databases";

  return (
    <>
      {!isEditorPage && <Navbar />}
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/programming" element={<Programming />} />
        <Route path="/programming/:language" element={<LanguageEditor />} />
        <Route path="/databases" element={<Databases />} />
        <Route path="/databases/:database" element={<DatabaseEditor />} />
        <Route path="/open-source" element={<OpenSource />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/daily" element={<DailyChallenge />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/visualizer" element={<Visualizer />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <GamificationProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </GamificationProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
