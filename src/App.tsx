import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./components/ThemeProvider";
import ComingSoonOverlay from "./components/ComingSoonOverlay";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import { useState } from "react";

const queryClient = new QueryClient();

const App = () => {
  const [showOverlay, setShowOverlay] = useState(true);

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>
      {showOverlay && <ComingSoonOverlay onClose={() => setShowOverlay(false)} />}
    </>
  );
};

export default App;

