"use client";

import { useState, useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Send, Bot, User, Loader2, Shield } from "lucide-react";

export default function AssistantPage() {
  const [messages, setMessages] = useState<{ role: "user" | "bot"; content: string }[]>([
    { role: "bot", content: "Hello! I'm your Eggify assistant. How can I help you perfect your breakfast today? 🥚" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    "How to avoid overcooking eggs?",
    "Best way to peel eggs?",
    "Is overboiled egg safe?"
  ];

  // Check backend health on mount
  useEffect(() => {
    fetch("/api/chat", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({message:"ping"}) })
      .then(res => res.json())
      .then(() => setIsConnected(true))
      .catch(() => setIsConnected(false));
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (messageText?: string) => {
    const textToSend = (messageText || input).trim();
    if (!textToSend || isLoading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: textToSend }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || `Server error: ${response.status}`);
      }

      if (data.response) {
        setMessages((prev) => [...prev, { role: "bot", content: data.response }]);
      } else {
        throw new Error("No response text received");
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      console.error("Chat error:", errorMessage);
      setMessages((prev) => [
        ...prev,
        { role: "bot", content: `⚠️ ${errorMessage}\n\nMake sure the backend is running:\ncd backend && npm run dev` }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fff8f2] flex flex-col">
      <Navbar />
      
      <div className="flex-grow pt-20 sm:pt-28 pb-4 sm:pb-10 px-3 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto flex flex-col" style={{ height: "calc(100vh - 6rem)" }}>
          {/* Header */}
          <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-8 pt-2">
            <button onClick={() => window.history.back()} className="p-2 hover:bg-black/5 rounded-full transition-colors flex-shrink-0">
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            </button>
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20 flex-shrink-0">
              <Bot className="w-5 h-5 sm:w-7 sm:h-7" />
            </div>
            <div className="min-w-0">
              <h1 className="text-xl sm:text-3xl font-heading font-black text-text truncate">Sous-Chef AI</h1>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-500" : "bg-red-400"}`}></span>
                <p className="text-[10px] sm:text-xs text-text-muted font-bold truncate">
                  {isConnected ? "Connected to /api/chat" : "Backend offline — start with: npm run dev"}
                </p>
              </div>
            </div>
          </div>

          <div className="flex-grow bg-white rounded-2xl sm:rounded-[2rem] border border-border shadow-xl flex flex-col overflow-hidden min-h-0">
            {/* Messages */}
            <div ref={scrollRef} className="flex-grow overflow-y-auto p-4 sm:p-8 space-y-4 sm:space-y-8">
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-2 sm:gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${
                    msg.role === "user" ? "bg-[#f4bb92] text-white" : "bg-primary text-white"
                  }`}>
                    {msg.role === "user" ? <User className="w-4 h-4 sm:w-5 sm:h-5" /> : <Bot className="w-4 h-4 sm:w-5 sm:h-5" />}
                  </div>
                  <div className="flex flex-col max-w-[80%] sm:max-w-[70%]">
                    <div className={`p-3 sm:p-4 rounded-2xl ${
                      msg.role === "user" 
                      ? "bg-primary text-white rounded-tr-none" 
                      : "bg-[#fdecd1] text-text rounded-tl-none"
                    }`}>
                      <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-2 sm:gap-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="p-3 sm:p-4 rounded-2xl bg-[#fdecd1] text-text rounded-tl-none">
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                      <span className="text-xs text-text-muted">Thinking...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Suggestions */}
            <div className="px-3 sm:px-8 py-3 sm:py-4 border-t border-border bg-[#fff8f2]/50 flex gap-2 overflow-x-auto">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(s)}
                  disabled={isLoading}
                  className="px-3 sm:px-4 py-2 rounded-full border border-border bg-white text-[10px] sm:text-xs font-bold text-text-muted hover:border-primary hover:text-primary transition-all whitespace-nowrap shadow-sm disabled:opacity-50"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 sm:p-6 bg-white border-t border-border">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask your culinary question..."
                  disabled={isLoading}
                  className="w-full py-3 sm:py-4 pl-4 sm:pl-6 pr-14 sm:pr-16 rounded-xl bg-[#fdecd1]/30 border-none focus:ring-2 focus:ring-primary/20 text-sm font-medium placeholder:text-text-muted/50 disabled:opacity-50"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20 disabled:opacity-50 transition-all hover:scale-105 active:scale-95"
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
              <div className="mt-2 sm:mt-4 flex items-center justify-center gap-2 text-[9px] sm:text-[10px] text-text-muted/50 font-bold uppercase tracking-widest">
                <Shield className="w-3 h-3" />
                Encrypted connection to Eggify culinary engine
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
