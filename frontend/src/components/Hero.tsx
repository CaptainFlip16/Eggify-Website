"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center pt-16 sm:pt-20 overflow-hidden bg-[#fff8f2]">
      {/* Warm gradient background instead of unreliable external image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#fff8f2] via-[#fdecd1]/60 to-[#F4C542]/20"></div>
        <div className="absolute top-20 right-0 w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] rounded-full bg-primary/10 blur-3xl"></div>
        <div className="absolute bottom-0 left-1/3 w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] rounded-full bg-[#fdecd1]/50 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block py-1.5 px-4 rounded-lg bg-primary text-text text-xs font-bold mb-6 sm:mb-8 tracking-wider uppercase shadow-sm">
                Culinary Precision
              </span>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-black text-text mb-6 sm:mb-8 leading-[1.1]">
                Perfect Eggs.<br />
                Every Time.
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-text-muted mb-8 sm:mb-12 leading-relaxed max-w-xl mx-auto lg:mx-0">
                No more overcooked eggs — just tap, start, and enjoy the perfect yolk consistency tailored to your breakfast mood.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
                <Link href="/cook" className="btn-primary flex items-center justify-center w-full sm:w-auto px-8 sm:px-10">
                  Start Cooking
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Link>
                <Link href="/about" className="btn-secondary flex items-center justify-center w-full sm:w-auto px-8 sm:px-10 bg-[#EEDDC3]/30 border-none">
                  View Guide
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Hero image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 w-full max-w-md lg:max-w-none"
          >
            <div className="relative aspect-square max-w-[400px] lg:max-w-[500px] mx-auto">
              <div className="absolute inset-0 bg-primary/20 rounded-[3rem] rotate-6"></div>
              <img 
                src="https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=800&auto=format&fit=crop" 
                alt="Perfectly prepared breakfast with eggs" 
                className="relative w-full h-full object-cover rounded-[3rem] shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
