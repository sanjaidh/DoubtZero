"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Compass,
  LogIn,
  Menu,
  X,
  Zap,
  Home,
  Sparkles,
} from "lucide-react";

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
      isScrolled 
        ? "bg-background/95 backdrop-blur-xl border-border/80 shadow-lg shadow-black/10" 
        : "bg-background/80 backdrop-blur-xl border-border"
    }`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 180 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-purple-500 text-white shadow-lg shadow-accent/30"
          >
            <Zap size={18} />
          </motion.div>
          <div>
            <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-foreground to-muted bg-clip-text text-transparent">
              Doubt
            </span>
            <span className="text-lg font-bold tracking-tight text-accent">
              Zero
            </span>
          </div>
        </Link>

        {/* Desktop Search */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
          <AnimatePresence>
            {searchOpen ? (
              <motion.div
                initial={{ width: 0, opacity: 0, x: -10 }}
                animate={{ width: "100%", opacity: 1, x: 0 }}
                exit={{ width: 0, opacity: 0, x: -10 }}
                className="relative w-full"
              >
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
                  <Search size={16} />
                </div>
                <input
                  autoFocus
                  type="text"
                  placeholder="Search doubts, concepts, topics..."
                  className="w-full rounded-xl border border-border bg-card/50 px-12 py-3 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                  onBlur={() => setSearchOpen(false)}
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSearchOpen(false)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground transition-colors"
                >
                  <X size={16} />
                </motion.button>
              </motion.div>
            ) : (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/30 px-4 py-3 text-sm text-muted hover:border-accent/50 hover:text-foreground hover:bg-card/50 transition-all w-full group"
              >
                <Search size={16} className="group-hover:text-accent transition-colors" />
                <span className="text-foreground/80 group-hover:text-foreground transition-colors">Search doubts...</span>
                <span className="ml-auto rounded-lg border border-border/40 px-2 py-0.5 text-[10px] font-medium text-muted/80 group-hover:border-accent/40 group-hover:text-muted transition-colors">
                  ⌘K
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-muted hover:text-foreground hover:bg-card/50 transition-all group"
          >
            <Home size={16} className="group-hover:text-accent transition-colors" />
            <span>Home</span>
          </Link>
          <Link
            href="/graph"
            className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-muted hover:text-foreground hover:bg-card/50 transition-all group"
          >
            <Compass size={16} className="group-hover:text-accent transition-colors" />
            <span>Explore</span>
          </Link>
          <Link
            href="/ask"
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent/20 to-purple-500/20 border border-accent/30 px-4 py-2.5 text-sm font-medium text-accent hover:from-accent/30 hover:to-purple-500/30 hover:border-accent/50 transition-all group"
          >
            <Sparkles size={16} className="group-hover:animate-pulse" />
            <span>Ask Doubt</span>
          </Link>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 rounded-xl border border-border/60 bg-card/30 px-4 py-2.5 text-sm text-foreground hover:border-accent/40 hover:bg-card/50 transition-all group"
          >
            <LogIn size={16} className="group-hover:text-accent transition-colors" />
            <span>Login</span>
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden rounded-xl p-2.5 text-muted hover:text-foreground hover:bg-card/50 transition-all border border-border/40"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0, y: -10 }}
            animate={{ height: "auto", opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -10 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="flex flex-col gap-2 p-4 pb-6">
              <div className="relative mb-2">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
                  <Search size={16} />
                </div>
                <input
                  type="text"
                  placeholder="Search doubts..."
                  className="w-full rounded-xl border border-border/60 bg-card/30 px-12 py-3 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                />
              </div>
              <Link
                href="/"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-muted hover:text-foreground hover:bg-card/50 transition-all"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Home size={18} />
                <span>Home</span>
              </Link>
              <Link
                href="/graph"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-muted hover:text-foreground hover:bg-card/50 transition-all"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Compass size={18} />
                <span>Explore</span>
              </Link>
              <Link
                href="/ask"
                className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-accent/20 to-purple-500/20 border border-accent/30 px-4 py-3 text-sm font-medium text-accent hover:from-accent/30 hover:to-purple-500/30 hover:border-accent/50 transition-all"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Sparkles size={18} />
                <span>Ask Doubt</span>
              </Link>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/30 px-4 py-3 text-sm text-foreground hover:border-accent/40 hover:bg-card/50 transition-all"
              >
                <LogIn size={18} />
                <span>Login</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
