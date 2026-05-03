"use client";

import { motion } from "framer-motion";

const EGG_TYPES = [
  {
    id: "soft",
    title: "Soft Boiled",
    duration: 300,
    color: "#fef3c7",
    emoji: "🥚",
    description: "Runny yolk, just set whites. Perfect for dipping toast.",
    tag: "CLASSIC"
  },
  {
    id: "medium-soft",
    title: "Medium Soft",
    duration: 420,
    color: "#fde68a",
    emoji: "🍳",
    description: "Custard-like yolk, fully set whites."
  },
  {
    id: "medium",
    title: "Medium Boiled",
    duration: 540,
    color: "#fbbf24",
    emoji: "🥘",
    description: "Jammy yolk, firm whites. Great for ramen or salads."
  },
  {
    id: "hard",
    title: "Hard Boiled",
    duration: 720,
    color: "#f59e0b",
    emoji: "🥗",
    description: "Fully set yolk and whites. Ideal for snacks or deviled eggs.",
    tag: "STORAGE"
  }
];

interface EggSelectorProps {
  onSelect: (egg: typeof EGG_TYPES[0]) => void;
}

export default function EggSelector({ onSelect }: EggSelectorProps) {
  return (
    <section id="selector" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-text mb-4">Choose Your Consistency</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {EGG_TYPES.map((egg, index) => (
            <motion.div
              key={egg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl sm:rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-border flex flex-col"
            >
              {/* Card image area with emoji fallback and gradient */}
              <div className="relative h-48 sm:h-56 lg:h-64 p-3 sm:p-4">
                <div 
                  className="w-full h-full rounded-xl sm:rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-700"
                  style={{ background: `linear-gradient(135deg, ${egg.color}40, ${egg.color})` }}
                >
                  <span className="text-6xl sm:text-7xl lg:text-8xl drop-shadow-lg">{egg.emoji}</span>
                </div>
              </div>
              
              <div className="px-4 sm:px-6 pb-6 sm:pb-8 pt-2 flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg sm:text-xl font-heading font-bold text-text">{egg.title}</h3>
                  {egg.tag && (
                    <span className="text-[9px] sm:text-[10px] font-black tracking-widest bg-primary/20 px-2 py-1 rounded text-primary">
                      {egg.tag}
                    </span>
                  )}
                </div>
                <div className="flex items-center text-xs text-text-muted font-bold mb-2">
                  <span className="mr-1 opacity-50">⏱</span>
                  {egg.duration / 60} min
                </div>
                <p className="text-xs sm:text-sm text-text-muted mb-4 sm:mb-6 flex-grow leading-relaxed">{egg.description}</p>
                
                <button
                  onClick={() => onSelect(egg)}
                  className="w-full py-3 sm:py-4 px-4 rounded-xl bg-[#fdecd1] text-text font-bold hover:bg-primary hover:text-white transition-all duration-300 text-sm sm:text-base"
                >
                  Let&apos;s Make It
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
