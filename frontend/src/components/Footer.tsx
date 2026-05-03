"use client";

import Link from "next/link";
import { Timer, Globe, Mail, Info } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#fff8f2] border-t border-border pt-12 sm:pt-16 pb-6 sm:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
          {/* Brand */}
          <div className="sm:col-span-2">
            <div className="flex items-center space-x-2 mb-4 sm:mb-6">
              <div className="bg-primary p-1.5 rounded-lg">
                <Timer className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <span className="font-heading text-lg sm:text-xl font-bold text-text">Eggify</span>
            </div>
            <p className="text-text-muted max-w-sm mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
              We&apos;re on a mission to bring culinary precision to every home kitchen. Eggify combines smart timing with AI expertise to ensure your breakfast is always perfect.
            </p>
            <div className="flex space-x-3 sm:space-x-4">
              <a href="#" className="p-2 rounded-lg bg-white text-text-muted hover:text-primary transition-colors border border-border/50">
                <Globe className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white text-text-muted hover:text-primary transition-colors border border-border/50">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white text-text-muted hover:text-primary transition-colors border border-border/50">
                <Info className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-text mb-4 sm:mb-6 text-sm sm:text-base uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3 sm:space-y-4">
              <li><Link href="/" className="text-text-muted hover:text-primary transition-colors text-sm">Home</Link></li>
              <li><Link href="/cook" className="text-text-muted hover:text-primary transition-colors text-sm">Cooking Timer</Link></li>
              <li><Link href="/assistant" className="text-text-muted hover:text-primary transition-colors text-sm">Assistant AI</Link></li>
              <li><Link href="/about" className="text-text-muted hover:text-primary transition-colors text-sm">About Us</Link></li>
            </ul>
          </div>
          
          {/* Legal */}
          <div>
            <h4 className="font-heading font-bold text-text mb-4 sm:mb-6 text-sm sm:text-base uppercase tracking-wider">Legal</h4>
            <ul className="space-y-3 sm:space-y-4">
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors text-sm">Terms of Service</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors text-sm">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-text-muted text-[10px] sm:text-xs uppercase tracking-widest">
          <p>© 2026 Eggify. Crafted with Nourished Precision.</p>
          <div className="flex gap-4 sm:gap-8">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
