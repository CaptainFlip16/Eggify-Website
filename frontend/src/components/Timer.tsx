"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, X, CheckCircle2 } from "lucide-react";

interface TimerProps {
  initialSeconds: number;
  eggTitle: string;
  onClose: () => void;
}

export default function Timer({ initialSeconds, eggTitle, onClose }: TimerProps) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const steps = [
    "Bring water to a rolling boil in a medium saucepan.",
    "Carefully add cold eggs from the fridge using a slotted spoon.",
    "Reduce heat to a low simmer immediately and start the timer."
  ];

  const toggle = () => setIsActive(!isActive);
  
  const reset = () => {
    setSeconds(initialSeconds);
    setIsActive(false);
  };

  const addExtraTime = (mins: number) => {
    setSeconds(mins * 60);
    setIsActive(true);
    setShowModal(false);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    } else if (isActive && seconds === 0) {
      setIsActive(false);
      setShowModal(true);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, seconds]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const progress = ((initialSeconds - seconds) / initialSeconds) * 100;

  return (
    <div className="fixed inset-0 z-[100] bg-[#fff8f2] overflow-y-auto">
      {/* Top bar */}
      <div className="sticky top-0 z-10 bg-[#fff8f2]/90 backdrop-blur-sm border-b border-border/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <button onClick={onClose} className="flex items-center gap-2 text-text-muted hover:text-text font-bold uppercase tracking-widest text-xs transition-colors">
            <X className="w-4 h-4" /> Back to selection
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
          {/* Left Column: Info */}
          <div className="w-full lg:w-1/2 space-y-8 sm:space-y-12">
            <div>
              <span className="inline-flex items-center px-4 py-1 rounded-full bg-primary/10 text-text font-black text-[10px] tracking-widest uppercase mb-4 sm:mb-6">
                <span className="mr-2">🍴</span> Perfect Prep
              </span>
              <h1 className="text-4xl sm:text-6xl lg:text-8xl font-heading font-black text-text mb-4 sm:mb-6">{eggTitle}</h1>
            </div>

            <div className="bg-[#fdecd1]/50 rounded-2xl sm:rounded-[2rem] p-6 sm:p-8 border border-primary/10">
              <h3 className="text-lg sm:text-xl font-heading font-bold text-text mb-6 sm:mb-8">Preparation Steps</h3>
              <div className="space-y-4 sm:space-y-6">
                {steps.map((step, i) => (
                  <div key={i} className="flex gap-3 sm:gap-4">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 font-black text-xs sm:text-sm">
                      {i + 1}
                    </div>
                    <p className="text-sm sm:text-base text-text-muted leading-relaxed font-medium">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button
                onClick={toggle}
                className="w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 rounded-2xl bg-primary text-text font-black text-lg sm:text-xl shadow-xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 sm:gap-4"
              >
                {isActive ? <Pause className="w-5 h-5 sm:w-6 sm:h-6 fill-current" /> : <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />}
                {isActive ? "Pause Timer" : "Start Timer"}
              </button>
              <button
                onClick={reset}
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-text-muted hover:text-text hover:border-text/30 transition-all font-bold text-sm"
              >
                <RotateCcw className="w-4 h-4" /> Reset
              </button>
            </div>
            <p className="text-xs text-text-muted font-bold italic">Click to begin the {formatTime(initialSeconds)} countdown</p>
          </div>

          {/* Right Column: Timer Card */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl sm:rounded-[4rem] p-8 sm:p-12 shadow-2xl border border-border text-center w-full max-w-md"
            >
              {/* Egg image */}
              <div className="relative w-40 h-40 sm:w-56 sm:h-56 lg:w-64 lg:h-64 mx-auto mb-8 sm:mb-12">
                <img 
                  src="https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=600&auto=format&fit=crop" 
                  alt={eggTitle}
                  className="w-full h-full object-cover rounded-2xl sm:rounded-[3rem] shadow-xl"
                />
                {/* Progress ring overlay */}
                <svg className="absolute -inset-2 w-[calc(100%+1rem)] h-[calc(100%+1rem)]" viewBox="0 0 100 100">
                  <circle
                    cx="50" cy="50" r="46"
                    fill="none"
                    stroke="#e9d8be"
                    strokeWidth="2"
                    opacity="0.3"
                  />
                  <circle
                    cx="50" cy="50" r="46"
                    fill="none"
                    stroke="#F4C542"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={`${progress * 2.89} ${289 - progress * 2.89}`}
                    strokeDashoffset="72"
                    className="transition-all duration-1000"
                  />
                </svg>
              </div>
              
              {/* Timer display */}
              <div className="relative inline-block mb-3 sm:mb-4">
                <span className="text-5xl sm:text-7xl lg:text-8xl font-heading font-black text-[#765b00] tabular-nums tracking-tighter leading-none">
                  {formatTime(seconds)}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-black text-text-muted uppercase tracking-[0.2em]">Minutes Remaining</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Completion Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-text/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white rounded-2xl sm:rounded-[2rem] p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <CheckCircle2 className="w-8 h-8 sm:w-12 sm:h-12 text-green-600" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-black text-text mb-2">Perfectly Ready!</h3>
              <p className="text-text-muted mb-6 sm:mb-8 text-sm sm:text-base">Your {eggTitle.toLowerCase()} egg is exactly how you wanted it.</p>
              
              <div className="space-y-3">
                <button
                  onClick={onClose}
                  className="w-full py-3 sm:py-4 bg-primary rounded-xl font-black text-text hover:bg-primary-dark transition-all"
                >
                  Perfect, Thanks!
                </button>
                
                <div className="pt-2">
                  <p className="text-xs font-bold text-text-muted uppercase tracking-widest mb-3">Need more time?</p>
                  <div className="flex gap-2">
                    {[1, 2, 3].map((min) => (
                      <button
                        key={min}
                        onClick={() => addExtraTime(min)}
                        className="flex-1 py-2 px-3 rounded-xl border border-border text-sm font-bold text-text hover:bg-primary/10 hover:border-primary/30 transition-all"
                      >
                        +{min}m
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
