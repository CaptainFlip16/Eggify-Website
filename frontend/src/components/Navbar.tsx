"use client";

import { useState } from "react";
import Link from "next/link";
import { Timer, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/cook", label: "Timer" },
    { href: "/assistant", label: "AI Assistant" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="bg-primary p-1 rounded-lg group-hover:rotate-12 transition-transform">
              <Timer className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <span className="font-heading text-lg sm:text-xl font-bold text-text tracking-tight">Eggify</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-12">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm font-bold text-text-muted hover:text-primary transition-colors">
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 hover:bg-black/5 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6 text-text" /> : <Menu className="w-6 h-6 text-text" />}
          </button>

          {/* Desktop hamburger (hidden on mobile since we already show it) */}
          <button className="hidden md:block p-2 hover:bg-black/5 rounded-lg transition-colors">
            <Menu className="w-6 h-6 text-text" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-border overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 px-4 rounded-xl text-sm font-bold text-text hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
