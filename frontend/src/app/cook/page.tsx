"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EggSelector from "@/components/EggSelector";
import Timer from "@/components/Timer";
import { motion } from "framer-motion";

export default function CookPage() {
  const [selectedEgg, setSelectedEgg] = useState<{ id: string; title: string; duration: number } | null>(null);

  return (
    <main className="min-h-screen bg-[#fff8f2]">
      <Navbar />
      
      <div className="pt-24 sm:pt-32 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8 sm:mb-12"
          >
            <span className="inline-block py-1.5 px-4 rounded-lg bg-primary/10 text-primary text-xs font-bold mb-4 tracking-wider uppercase">
              Cooking Station
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-text mb-3 sm:mb-4">Precision Cooking Station</h1>
            <p className="text-sm sm:text-base text-text-muted max-w-md mx-auto">Select your preference below to start the perfect countdown.</p>
          </motion.div>
          
          <EggSelector onSelect={(egg) => setSelectedEgg(egg)} />
        </div>
      </div>

      <Footer />

      {selectedEgg && (
        <Timer
          initialSeconds={selectedEgg.duration}
          eggTitle={selectedEgg.title}
          onClose={() => setSelectedEgg(null)}
        />
      )}
    </main>
  );
}
