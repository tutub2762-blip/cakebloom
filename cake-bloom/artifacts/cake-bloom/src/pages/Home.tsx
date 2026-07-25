import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Menu } from '@/components/Menu';
import { Gallery } from '@/components/Gallery';
import { Reviews } from '@/components/Reviews';
import { Contact } from '@/components/Contact';
import { Footer, WhatsAppButton } from '@/components/Footer';

// Simple SVG Loader
function LoadingScreen() {
  return (
    <motion.div 
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="text-primary mb-4"
      >
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
          <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"/>
          {/* A customized flower/cake icon could go here, using a simpler representation for now */}
          <circle cx="12" cy="12" r="3" fill="currentColor"/>
          <path d="M12 9v-2" />
          <path d="M12 17v-2" />
          <path d="M15 12h2" />
          <path d="M7 12h2" />
          <path d="M14.12 9.88l1.41-1.41" />
          <path d="M8.46 15.54l1.41-1.41" />
          <path d="M14.12 14.12l1.41 1.41" />
          <path d="M8.46 8.46l1.41 1.41" />
        </svg>
      </motion.div>
      <h2 className="font-serif text-2xl font-bold italic text-primary">Cake Bloom</h2>
      <p className="text-muted-foreground text-sm tracking-widest uppercase mt-2">Baking happiness...</p>
    </motion.div>
  );
}

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Artificial delay to show loading screen
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen />}
      </AnimatePresence>
      
      {!loading && (
        <div className="min-h-screen bg-background text-foreground flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Hero />
            <About />
            <Menu />
            <Gallery />
            <Reviews />
            <Contact />
          </main>
          <Footer />
          <WhatsAppButton />
        </div>
      )}
    </>
  );
}
