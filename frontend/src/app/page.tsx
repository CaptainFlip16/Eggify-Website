"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EggSelector from "@/components/EggSelector";
import Timer from "@/components/Timer";
import Chatbot from "@/components/Chatbot";
import Footer from "@/components/Footer";
import { Bell } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const [selectedEgg, setSelectedEgg] = useState<{ id: string; title: string; duration: number } | null>(null);

  return (
    <main className="min-h-screen bg-[#fff8f2]">
      <Navbar />
      <Hero />
      <EggSelector onSelect={(egg) => setSelectedEgg(egg)} />
      
      {/* Chef's Secret + Smart Alerts */}
      <section className="py-12 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
            {/* Ice Bath Card */}
            <div className="md:col-span-2 bg-[#fdecd1]/50 p-8 sm:p-12 rounded-2xl sm:rounded-[3rem] border border-primary/5 relative overflow-hidden">
              <div className="relative z-10 max-w-md">
                <h2 className="text-2xl sm:text-4xl font-heading font-black text-text mb-4 sm:mb-6">Chef&apos;s Secret: The Ice Bath</h2>
                <p className="text-sm sm:text-lg text-text-muted mb-6 sm:mb-8 leading-relaxed">
                  Always drop your eggs into an ice-cold water bath immediately after the timer goes off. This stops the cooking process and ensures the shell peels off like a dream.
                </p>
                <Link href="/about" className="inline-flex items-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-[#1a1a1a] text-white rounded-xl font-bold hover:scale-105 transition-transform text-sm sm:text-base">
                  Learn Pro Tips
                  <span className="text-lg">→</span>
                </Link>
              </div>
              {/* Decorative blob */}
              <div className="absolute -right-16 -bottom-16 w-48 h-48 sm:w-64 sm:h-64 bg-primary/10 rounded-full blur-3xl"></div>
            </div>

            {/* Smart Alerts Card */}
            <div className="bg-primary p-8 sm:p-12 rounded-2xl sm:rounded-[3rem] flex flex-col items-center justify-center text-center shadow-2xl shadow-primary/20">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 rounded-xl sm:rounded-[2rem] flex items-center justify-center text-text mb-6 sm:mb-8">
                <Bell className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              <h4 className="text-xl sm:text-2xl font-heading font-black text-text mb-3 sm:mb-4">Smart Alerts</h4>
              <p className="text-text font-bold leading-relaxed opacity-70 text-sm sm:text-base">
                Get notified the exact second your eggs reach perfection.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      
      <Chatbot />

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
