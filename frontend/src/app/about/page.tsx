"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Zap, Shield, Bot, Lightbulb } from "lucide-react";

export default function AboutPage() {
  const proTips = [
    { id: 1, icon: Zap, title: "The Ice Bath", desc: "The 'Ice Bath' is non-negotiable. Stop the carry-over cooking instantly for a tender white and creamy yolk." },
    { id: 2, icon: Lightbulb, title: "Room Temp Eggs", desc: "Room temperature eggs prevent the shell from cracking when hitting the boiling water. Let them rest for 15 minutes." },
    { id: 3, icon: Shield, title: "Add Salt", desc: "Add a pinch of salt to the water. It doesn't just season; it helps the egg white coagulate faster if a leak occurs." }
  ];

  return (
    <main className="min-h-screen bg-[#fff8f2]">
      <Navbar />
      
      <section className="pt-24 sm:pt-32 pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="flex flex-col lg:flex-row gap-10 sm:gap-16 items-center mb-20 sm:mb-32">
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-5xl sm:text-7xl lg:text-9xl font-heading font-black text-[#765b00] mb-8 sm:mb-12 leading-[1.05]">
                Nourished<br />Precision
              </h1>
              <p className="text-base sm:text-lg text-text-muted mb-8 sm:mb-12 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Eggify isn&apos;t just a kitchen tool; it&apos;s a culinary companion designed to bring the science of &apos;Precision Boiling&apos; into your home kitchen. We&apos;ve married centuries-old wisdom with modern AI to ensure every egg is a masterpiece.
              </p>
              <button className="btn-primary px-8 sm:px-10">Discover More</button>
            </div>
            <div className="flex-1 relative w-full max-w-sm lg:max-w-none">
              <div className="aspect-square bg-white rounded-3xl sm:rounded-[4rem] overflow-hidden shadow-2xl rotate-3 border-4 sm:border-8 border-white">
                <div className="w-full h-full bg-gradient-to-br from-[#fef3c7] via-[#fde68a] to-[#F4C542] flex items-center justify-center">
                  <span className="text-[120px] sm:text-[160px]">🥚</span>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div className="bg-white rounded-2xl sm:rounded-[3rem] p-6 sm:p-10 border border-border shadow-xl">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/20 rounded-xl sm:rounded-2xl flex items-center justify-center text-primary mb-6 sm:mb-8">
                <Bot className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h2 className="text-2xl sm:text-4xl font-heading font-black text-text mb-4 sm:mb-6">AI-Powered Culinary Assistance</h2>
              <p className="text-sm sm:text-base text-text-muted mb-6 sm:mb-10 leading-relaxed font-medium">
                Our proprietary AI algorithm calculates the perfect boil time by factoring in your altitude, egg size, and even starting temperature. It&apos;s like having a Michelin-star chef standing by your stove.
              </p>
              <div className="rounded-xl sm:rounded-[2rem] overflow-hidden h-40 sm:h-64 bg-gradient-to-br from-[#fef3c7] to-[#fbbf24] flex items-center justify-center">
                <span className="text-7xl sm:text-9xl">🤖</span>
              </div>
            </div>
            <div className="bg-white rounded-2xl sm:rounded-[3rem] p-6 sm:p-10 border border-border shadow-xl">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/20 rounded-xl sm:rounded-2xl flex items-center justify-center text-primary mb-6 sm:mb-8">
                <Zap className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h2 className="text-2xl sm:text-4xl font-heading font-black text-text mb-4 sm:mb-6">Precision Boiling</h2>
              <p className="text-sm sm:text-base text-text-muted mb-6 sm:mb-10 leading-relaxed font-medium">
                We move beyond &quot;Soft&quot; or &quot;Hard.&quot; Experience 12 distinct texture profiles from &quot;Liquid Gold&quot; to &quot;Cloud Creamy.&quot;
              </p>
              <div className="rounded-xl sm:rounded-[2rem] overflow-hidden h-40 sm:h-64 bg-gradient-to-br from-[#fdecd1] to-[#f59e0b] flex items-center justify-center">
                <span className="text-7xl sm:text-9xl">⚡</span>
              </div>
            </div>
          </div>

          {/* Pro Tips */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-20 sm:mb-32">
            {proTips.map((tip) => (
              <div key={tip.id} className="bg-[#fdecd1]/50 p-6 sm:p-8 rounded-2xl sm:rounded-[2rem] border border-primary/5">
                <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4 text-primary">
                  <tip.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-[10px] font-black tracking-widest uppercase">PRO TIP #{tip.id}</span>
                </div>
                <h4 className="text-lg sm:text-xl font-heading font-bold text-text mb-2 sm:mb-3">{tip.title}</h4>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed font-medium">{tip.desc}</p>
              </div>
            ))}
          </div>

          {/* Science Section */}
          <div className="bg-white rounded-2xl sm:rounded-[4rem] p-8 sm:p-12 lg:p-24 border border-border shadow-2xl relative overflow-hidden">
            <div className="flex flex-col lg:flex-row gap-10 sm:gap-20 items-center">
              <div className="flex-1">
                <h2 className="text-3xl sm:text-5xl lg:text-7xl font-heading font-black text-[#765b00] mb-8 sm:mb-12 leading-tight">The Science of the Perfect Egg</h2>
                <p className="text-sm sm:text-lg text-text-muted mb-8 sm:mb-12 leading-relaxed">
                  Proteins in the white and yolk coagulate at different temperatures. Eggify uses thermal dynamic modeling to calculate the heat transfer rate through the shell, ensuring the whites are set while the yolk remains at your desired consistency.
                </p>
                <ul className="space-y-4 sm:space-y-6">
                  {[
                    "Altitude Adjustment Technology",
                    "Ambient Temperature Sensing",
                    "Size Calibration via Camera Vision"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 sm:gap-4 text-text font-black uppercase tracking-widest text-[10px] sm:text-xs">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-primary flex items-center justify-center flex-shrink-0">
                        <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-primary" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" /></svg>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-1 relative w-full">
                <div className="aspect-[4/5] rounded-2xl sm:rounded-[3rem] shadow-2xl overflow-hidden bg-gradient-to-br from-[#fef3c7] via-[#fde68a] to-[#f59e0b] flex items-center justify-center">
                  <span className="text-[100px] sm:text-[140px]">🔬</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
