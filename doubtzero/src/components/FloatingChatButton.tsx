"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User, Sparkles, Star, Brain } from "lucide-react";

interface Message {
  id: number;
  role: "user" | "ai";
  content: string;
}

const initialMessages: Message[] = [
  {
    id: 1,
    role: "ai",
    content:
      "Hi! I'm your AI tutor. Ask me anything about your doubts — I'll explain step by step. 🚀",
  },
];

const aiResponses = [
  "Great question! Let me break this down step by step.\n\nFirst, identify the core concept at play here. The key insight is understanding how the underlying principles connect.\n\nThink of it this way: each step builds on the previous one, creating a chain of logical reasoning.\n\nWould you like me to elaborate on any specific step?",
  "That's a common doubt! Here's how to think about it:\n\n**Step 1:** Start with the fundamentals — make sure you understand the base case.\n\n**Step 2:** Apply the general rule to see how it transforms.\n\n**Step 3:** Verify your result matches expected outcomes.\n\nThe concept you might be missing is the connection between theory and application. Want me to show an example?",
  "Excellent follow-up! The reason this works is because of a fundamental property:\n\nWhen we apply the transformation, the structure is preserved. This is key to understanding why the result holds true.\n\nI'd recommend practicing with simpler cases first, then gradually increasing complexity. Shall I generate some practice problems?",
  "You're asking exactly the right questions! This concept is crucial for understanding advanced topics.\n\nLet me walk you through a real-world application to make it click. The beauty of this principle is how it appears across different subjects.\n\nReady to dive deeper?",
];

export default function FloatingChatButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = {
      id: Date.now(),
      role: "user",
      content: input.trim(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    setHasInteracted(true);

    setTimeout(() => {
      const aiContent =
        aiResponses[Math.floor(Math.random() * aiResponses.length)];
      const aiMsg: Message = {
        id: Date.now() + 1,
        role: "ai",
        content: aiContent,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent to-purple-500 text-white shadow-2xl shadow-accent/40 hover:shadow-accent/60 transition-all duration-300"
        whileHover={{ 
          scale: 1.15, 
          rotate: 180,
          boxShadow: "0 0 30px rgba(99, 102, 241, 0.6)"
        }}
        whileTap={{ scale: 0.95 }}
        animate={isOpen ? { 
          scale: 1.1,
          boxShadow: "0 0 40px rgba(99, 102, 241, 0.8)"
        } : {}}
        initial={{ scale: 0, rotate: -180 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        {isOpen ? (
          <motion.div
            animate={{ rotate: 180 }}
            transition={{ duration: 0.3 }}
          >
            <X size={24} />
          </motion.div>
        ) : (
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="relative"
          >
            <MessageCircle size={24} />
            <motion.div
              animate={{ 
                scale: [0, 1, 0],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: 1.5,
                repeat: Infinity,
                delay: 0.5
              }}
              className="absolute -top-1 -right-1"
            >
              <Star size={10} className="text-yellow-300" />
            </motion.div>
          </motion.div>
        )}
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ 
              opacity: 0, 
              y: 20, 
              scale: 0.9,
              rotateX: -10
            }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              rotateX: 0
            }}
            exit={{ 
              opacity: 0, 
              y: 20, 
              scale: 0.9,
              rotateX: -10
            }}
            transition={{ 
              type: "spring", 
              damping: 25, 
              stiffness: 300,
              mass: 1
            }}
            className="fixed bottom-24 right-6 z-50 flex h-[560px] w-[360px] flex-col overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-background to-card shadow-2xl shadow-black/50 backdrop-blur-xl sm:w-[420px] ring-1 ring-border/30"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-border/60 bg-gradient-to-r from-accent/10 to-purple-500/10 px-4 py-3">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-purple-500 text-white shadow-lg shadow-accent/30"
                >
                  <Brain size={20} />
                </motion.div>
                <div>
                  <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                    AI Tutor
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="flex h-2 w-2 rounded-full bg-success"
                    />
                  </h3>
                  <p className="text-[11px] text-muted">
                    {hasInteracted ? "Ask follow-up questions" : "Ready to help you learn"}
                  </p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(false)}
                className="rounded-xl p-2 text-muted hover:text-foreground hover:bg-card/50 transition-all"
              >
                <X size={16} />
              </motion.button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.map((msg, index) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex gap-3 ${
                    msg.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                      msg.role === "ai"
                        ? "bg-gradient-to-br from-accent to-purple-500 text-white shadow-lg shadow-accent/30"
                        : "bg-gradient-to-br from-card to-border text-muted shadow-lg shadow-black/20"
                    }`}
                  >
                    {msg.role === "ai" ? (
                      <Sparkles size={16} />
                    ) : (
                      <User size={16} />
                    )}
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: msg.role === "user" ? 10 : -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-[13px] leading-relaxed ${
                      msg.role === "ai"
                        ? "bg-gradient-to-br from-card to-border/50 text-foreground border border-border/40"
                        : "bg-gradient-to-br from-accent to-purple-500 text-white shadow-lg shadow-accent/20"
                    }`}
                  >
                    {msg.content.split("\n").map((line, i) => (
                      <span key={i}>
                        {line}
                        {i < msg.content.split("\n").length - 1 && <br />}
                      </span>
                    ))}
                  </motion.div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex gap-3"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-purple-500 text-white shadow-lg shadow-accent/30">
                    <Sparkles size={16} />
                  </div>
                  <div className="rounded-xl bg-gradient-to-br from-card to-border/50 px-4 py-3 border border-border/40">
                    <div className="flex gap-2">
                      <motion.span
                        animate={{ 
                          y: [0, -4, 0],
                          opacity: [0.5, 1, 0.5]
                        }}
                        transition={{ 
                          duration: 0.6,
                          repeat: Infinity,
                          delay: 0
                        }}
                        className="h-2 w-2 rounded-full bg-accent"
                      />
                      <motion.span
                        animate={{ 
                          y: [0, -4, 0],
                          opacity: [0.5, 1, 0.5]
                        }}
                        transition={{ 
                          duration: 0.6,
                          repeat: Infinity,
                          delay: 0.2
                        }}
                        className="h-2 w-2 rounded-full bg-accent"
                      />
                      <motion.span
                        animate={{ 
                          y: [0, -4, 0],
                          opacity: [0.5, 1, 0.5]
                        }}
                        transition={{ 
                          duration: 0.6,
                          repeat: Infinity,
                          delay: 0.4
                        }}
                        className="h-2 w-2 rounded-full bg-accent"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-border/60 bg-gradient-to-r from-card/50 to-background/50 p-4">
              <div className="flex items-center gap-3">
                <motion.div
                  whileFocus={{ scale: 1.05 }}
                  className="relative flex-1"
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Ask a follow-up question..."
                    className="w-full rounded-xl border border-border/60 bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all pr-12"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted/60">
                    <Send size={16} />
                  </div>
                </motion.div>
                <motion.button
                  whileHover={{ 
                    scale: 1.1,
                    rotate: 45,
                    boxShadow: "0 0 20px rgba(99, 102, 241, 0.4)"
                  }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-purple-500 text-white shadow-lg shadow-accent/30 hover:shadow-accent/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                >
                  <Send size={20} />
                </motion.button>
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-2 text-[11px] text-muted/70 text-center"
              >
                Tip: Be specific for better answers
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
