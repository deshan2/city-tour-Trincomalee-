import { useEffect, useRef } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LanguageProvider } from "@/contexts/LanguageContext";

import Index from "./pages/Index";
import MapPage from "./pages/MapPage";
import LocationDetails from "./pages/LocationDetails";
import HotelsPackages from "./pages/HotelsPackages";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // 🔇 start muted (browser allows autoplay)
    audio.muted = true;
    audio.volume = 0.25;

    audio.play().catch(() => {
      console.log("Muted autoplay started");
    });

    // 🔊 unmute automatically on ANY interaction
    const unlockAudio = () => {
      audio.muted = false;
      audio.play();

      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("scroll", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
    };

    window.addEventListener("click", unlockAudio);
    window.addEventListener("scroll", unlockAudio);
    window.addEventListener("touchstart", unlockAudio);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />

            {/* 🎵 Background Music */}
            <audio ref={audioRef} loop preload="auto">
              <source src="/music/Travel & Tropical.mp3" type="audio/mpeg" />
            </audio>

            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/map" element={<MapPage />} />
                <Route path="/location/:id" element={<LocationDetails />} />
                <Route path="/hotels" element={<HotelsPackages />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
