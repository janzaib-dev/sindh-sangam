import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Donation from "./pages/Donation";
import LearnMore from "./pages/LearnMore";
import OurTeam from "./pages/OurTeam";
import JoinUs from "./pages/JoinUs";
import WomenLeaders from "./pages/WomenLeaders";
import Contact from "./pages/Contact";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/donate" element={<Donation />} />
          <Route path="/learn-more" element={<LearnMore />} />
          <Route path="/our-team" element={<OurTeam />} />
          <Route path="/join" element={<JoinUs />} />
          <Route path="/women-leaders" element={<WomenLeaders />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
