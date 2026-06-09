import { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, X, Bot, Landmark, Sparkles, Phone, Mail } from "lucide-react";
import { Message } from "../types";

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: "Hello! I'm your Divine Elevator Assistant. How can I assist you with your construction, renovation, or property management needs in Columbia, MD today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    "What services do you offer?",
    "How can I request a free estimate?",
    "Property Management services",
    "Are you based in Columbia, MD?"
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isLoading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage: Message = {
      role: "user",
      content: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: messages.map((m) => ({
            role: m.role,
            content: m.content
          }))
        })
      });

      const data = await response.json();
      
      const botMessage: Message = {
        role: "model",
        content: data.text || "Thank you. Please call us at 667-391-0084 or contact e.harr0827@gmail.com for an immediate quote!",
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      // Fallback
      const fallbackMsg: Message = {
        role: "model",
        content: "I apologize, but I'm currently having connection issues. You can reach our Columbia, MD team directly at 667-391-0084 or e.harr0827@gmail.com for prompt assistance!",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-3 bg-[#0F2D52] hover:bg-[#1a4474] text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-[#C9A227] animate-bounce"
          title="Chat with Divine AI Assistant"
        >
          <div className="relative">
            <MessageSquare className="w-6 h-6 text-[#C9A227]" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#C9A227] rounded-full border border-white animate-ping"></span>
          </div>
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out font-display font-medium text-sm whitespace-nowrap text-[#FFFFFF]">
            Need help? Ask Divine AI
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[340px] sm:w-[400px] h-[520px] bg-slate-950 rounded-2xl shadow-3xl flex flex-col overflow-hidden border border-[#C9A227]/40 transform origin-bottom-right transition-all duration-300">
          
          {/* Header */}
          <div className="bg-[#0F2D52] p-4 flex items-center justify-between border-b border-[#C9A227]/30">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-slate-900 flex items-center justify-center border border-[#C9A227]/60">
                <Sparkles className="w-4 h-4 text-[#C9A227]" />
              </div>
              <div>
                <h4 className="font-display font-bold text-white text-sm tracking-wide">Divine AI Assistant</h4>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-[10px] text-gray-300 font-medium">Columbia, MD Office Support</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-slate-900/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div 
            ref={scrollRef}
            className="flex-1 p-4 overflow-y-auto space-y-4 bg-gradient-to-b from-[#08182a] to-slate-950"
          >
            {/* Disclaimer */}
            <div className="text-[10px] text-gray-400 text-center bg-[#0F2D52]/40 rounded-lg p-2.5 border border-[#C9A227]/20">
              ⚡ Secure Gemini AI agent prepared specifically for customer service at <strong>Divine Elevated Solution</strong>.
            </div>

            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3.5 text-xs shadow-md leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#C9A227] text-slate-950 rounded-tr-none font-medium"
                      : "bg-[#0F2D52]/80 text-[#F5F5F5] border border-[#C9A227]/20 rounded-tl-none"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{m.content}</p>
                  <span className={`block text-[8px] mt-1 text-right  ${
                    m.role === "user" ? "text-slate-900" : "text-gray-400"
                  }`}>
                    {new Date(m.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              </div>
            ))}

            {/* Loading / Typing */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-[#0F2D52]/50 border border-[#C9A227]/10 rounded-2xl rounded-tl-none p-3.5 text-xs text-gray-300">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-[#C9A227] rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="w-1.5 h-1.5 bg-[#C9A227] rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-1.5 h-1.5 bg-[#C9A227] rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Prompts Container */}
          <div className="px-4 py-2 bg-slate-950 border-t border-[#0F2D52]/40">
            <p className="text-[10px] text-[#C9A227] font-medium mb-1.5 font-display uppercase tracking-wider">Suggested Questions:</p>
            <div className="flex flex-wrap gap-1.5 max-h-[64px] overflow-y-auto pr-1">
              {quickPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(p)}
                  className="bg-[#0F2D52]/40 hover:bg-[#C9A227]/10 text-[10px] text-gray-300 hover:text-[#C9A227] px-2.5 py-1 rounded-full border border-gray-800 hover:border-[#C9A227]/30 transition-all text-left truncate max-w-full"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="p-3 bg-slate-950 border-t border-[#C9A227]/25 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about renovations, maintenance..."
              className="flex-1 bg-[#0F2D52]/30 border border-[#C9A227]/20 rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#C9A227] transition-colors"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-2.5 rounded-xl bg-[#C9A227] hover:bg-[#b08d20] disabled:bg-slate-900 disabled:text-gray-600 text-slate-950 transition-colors flex items-center justify-center cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      )}
    </div>
  );
}
