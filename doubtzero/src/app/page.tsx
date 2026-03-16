"use client";

import Link from "next/link";
import ResponsiveTest from "@/components/ResponsiveTest";
import { motion } from "framer-motion";
import {
  Upload,
  ArrowRight,
  Calculator,
  Code2,
  Atom,
  Cpu,
  Shield,
  GitBranch,
  TrendingUp,
  Users,
  Zap,
  Brain,
  Star,
  Sparkles,
  Lightbulb,
  CheckCircle2,
} from "lucide-react";

const subjects = [
  { name: "Mathematics", icon: Calculator, color: "#6366F1" },
  { name: "Programming", icon: Code2, color: "#22C55E" },
  { name: "Physics", icon: Atom, color: "#F59E0B" },
  { name: "Electronics", icon: Cpu, color: "#EF4444" },
  { name: "Algorithms", icon: GitBranch, color: "#8B5CF6" },
  { name: "Cybersecurity", icon: Shield, color: "#06B6D4" },
];

const trendingDoubts = [
  {
    title: "How to solve integration by substitution?",
    subject: "Mathematics",
    answers: 12,
    difficulty: "Intermediate",
  },
  {
    title: "Difference between TCP and UDP protocols",
    subject: "Programming",
    answers: 8,
    difficulty: "Beginner",
  },
  {
    title: "Explain the concept of moment of inertia",
    subject: "Physics",
    answers: 15,
    difficulty: "Advanced",
  },
  {
    title: "What is a buffer overflow attack?",
    subject: "Cybersecurity",
    answers: 6,
    difficulty: "Intermediate",
  },
];

const stats = [
  { label: "Doubts Solved", value: "12,450+", icon: Zap },
  { label: "Active Learners", value: "3,200+", icon: Users },
  { label: "AI Accuracy", value: "97.8%", icon: Brain },
  { label: "Avg. Rating", value: "4.9★", icon: Star },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

const floatingOrbs = [
  { id: 1, x: "10%", y: "20%", delay: 0 },
  { id: 2, x: "90%", y: "30%", delay: 0.5 },
  { id: 3, x: "20%", y: "80%", delay: 1 },
  { id: 4, x: "80%", y: "70%", delay: 1.5 },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* ═══════════════════ HERO SECTION ═══════════════════ */}
      <section className="relative flex flex-col items-center justify-center px-6 pt-32 pb-20 sm:pt-40 sm:pb-32 md:pt-48 md:pb-36 overflow-hidden">
        {/* Floating Orbs Background */}
        {floatingOrbs.map((orb) => (
          <motion.div
            key={orb.id}
            className="absolute w-32 h-32 rounded-full opacity-10"
            style={{
              left: orb.x,
              top: orb.y,
              background: `radial-gradient(circle, ${orb.id % 2 === 0 ? '#6366F1' : '#8B5CF6'} 0%, transparent 70%)`
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: orb.delay,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Background Glow */}
        <motion.div
          className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full blur-[140px] pointer-events-none"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.6, 0.8, 0.6]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.8) 0%, rgba(139, 92, 246, 0.4) 50%, transparent 70%)'
          }}
        />
        
        <motion.div
          className="absolute top-[100px] right-[-120px] w-[300px] h-[300px] rounded-full blur-[100px] pointer-events-none"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, rgba(59, 130, 246, 0.2) 50%, transparent 70%)'
          }}
        />

        {/* Floating Particles */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 4,
            repeat: Infinity
          }}
        >
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-accent rounded-full opacity-30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.2, 0.8, 0.2]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: -20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mb-6 flex items-center gap-3 rounded-full border border-accent/30 bg-gradient-to-r from-accent/10 to-purple-500/10 px-6 py-2.5 text-sm text-accent shadow-lg shadow-accent/20"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/20"
            >
              <Sparkles size={14} />
            </motion.div>
            <span className="font-semibold tracking-wide">AI-Powered Learning</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex h-2 w-2 rounded-full bg-accent"
            />
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
          >
            <span className="block">Clear your doubts</span>
            <motion.span
              initial={{ backgroundSize: "0% 100%" }}
              animate={{ backgroundSize: "100% 100%" }}
              transition={{ delay: 0.6, duration: 1.2, ease: "easeOut" }}
              className="block bg-gradient-to-r from-accent via-purple-500 to-pink-500 bg-clip-text text-transparent"
            >
              in seconds
            </motion.span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-6 max-w-2xl text-base text-muted/90 sm:text-lg md:text-xl leading-relaxed"
          >
            Get instant AI-powered explanations, verified by the community.
            Learn faster with step-by-step solutions and concept detection.
          </motion.p>

          {/* Main Input */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-10 w-full max-w-2xl"
          >
            <div className="relative group">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent/20 to-purple-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative glass-card rounded-2xl p-1 border border-border/60 bg-background/60 shadow-xl shadow-black/20">
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 10, -10, 0]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-purple-500 text-white shadow-lg shadow-accent/30"
                  >
                    <Lightbulb size={20} />
                  </motion.div>
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="Ask your doubt instantly..."
                      className="w-full rounded-xl bg-transparent px-4 py-4 text-sm text-foreground placeholder:text-muted/70 focus:outline-none sm:text-base"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href="/ask"
                      className="hidden sm:flex items-center gap-2 rounded-xl border border-border/60 bg-card/30 px-4 py-3.5 text-sm text-muted hover:text-foreground hover:border-accent/50 hover:bg-card/50 transition-all group/upload"
                    >
                      <Upload size={16} className="group-hover/upload:text-accent transition-colors" />
                      <span>Upload</span>
                    </Link>
                    <Link
                      href="/ask"
                      className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-purple-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/30 hover:shadow-accent/50 transition-all group/ask"
                    >
                      <span className="hidden sm:inline">Ask</span>
                      <motion.div
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                        className="group-hover/ask:scale-110 transition-transform"
                      >
                        <ArrowRight size={16} />
                      </motion.div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            {[
              { text: "Math Help", icon: Calculator, color: "#6366F1" },
              { text: "Code Review", icon: Code2, color: "#22C55E" },
              { text: "Physics Explained", icon: Atom, color: "#F59E0B" },
              { text: "Quick Answers", icon: Sparkles, color: "#8B5CF6" },
            ].map((action, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4 + i * 0.1 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-card/30 px-4 py-2.5 text-sm text-muted hover:text-foreground hover:border-accent/40 hover:bg-card/50 transition-all group"
              >
                <action.icon size={16} style={{ color: action.color }} className="group-hover:text-accent transition-colors" />
                <span className="group-hover:text-foreground transition-colors">{action.text}</span>
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Floating CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center gap-2 rounded-full border border-border/60 bg-card/30 px-4 py-2 text-sm text-muted hover:text-foreground transition-all cursor-pointer"
          >
            <CheckCircle2 size={16} className="text-success" />
            <span>Trusted by 3,200+ students</span>
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════ STATS SECTION ═══════════════════ */}
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 gap-5 md:grid-cols-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={item}
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="glass-card rounded-2xl p-6 text-center transition-all duration-300 hover:border-accent/30 group"
            >
              <div className="flex h-14 w-14 items-center justify-center mx-auto mb-3 rounded-2xl bg-gradient-to-br from-accent/20 to-purple-500/20 group-hover:from-accent/30 group-hover:to-purple-500/30 transition-all">
                <stat.icon size={24} className="text-accent group-hover:scale-110 transition-transform" />
              </div>
              <span className="text-2xl font-bold text-foreground group-hover:text-accent transition-colors">
                {stat.value}
              </span>
              <span className="block text-xs font-medium text-muted uppercase tracking-wider mt-1">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ═══════════════════ TRENDING DOUBTS ═══════════════════ */}
      <section className="mx-auto max-w-5xl px-6 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                <TrendingUp size={24} className="text-accent" />
                Trending Doubts
              </h2>
              <p className="text-sm text-muted mt-2">
                Popular questions from the community
              </p>
            </div>
            <Link
              href="/graph"
              className="flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover transition-colors group"
            >
              View all
              <motion.div
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="group-hover:translate-x-1 transition-transform"
              >
                →
              </motion.div>
            </Link>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {trendingDoubts.map((doubt, i) => (
              <motion.div key={i} variants={item}>
                <Link href="/question/1">
                  <motion.div
                    whileHover={{ scale: 1.02, y: -4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className="glass-card rounded-2xl p-6 cursor-pointer group transition-all duration-300"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-[15px] font-medium text-foreground group-hover:text-accent transition-colors leading-snug">
                          {doubt.title}
                        </h3>
                        <div className="mt-3 flex items-center gap-2.5 flex-wrap">
                          <span className="rounded-full bg-accent/10 px-3 py-1 text-[11px] font-medium text-accent border border-accent/20">
                            {doubt.subject}
                          </span>
                          <span className="text-[12px] text-muted">
                            {doubt.answers} answers
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                              doubt.difficulty === "Beginner"
                                ? "bg-success/10 text-success border border-success/20"
                                : doubt.difficulty === "Intermediate"
                                ? "bg-warning/10 text-warning border border-warning/20"
                                : "bg-danger/10 text-danger border border-danger/20"
                            }`}
                          >
                            {doubt.difficulty}
                          </span>
                        </div>
                      </div>
                      <motion.div
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                        className="shrink-0 text-muted group-hover:text-accent transition-colors mt-0.5"
                      >
                        <ArrowRight size={18} />
                      </motion.div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════ HOW IT WORKS ═══════════════════ */}
      <section className="mx-auto max-w-5xl px-6 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <h2 className="text-2xl font-bold text-foreground text-center mb-3">
            How it works
          </h2>
          <p className="text-base text-muted text-center mb-14">
            Three simple steps to crystal clear understanding
          </p>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-8 md:grid-cols-3"
          >
            {[
              {
                step: "01",
                title: "Ask Your Doubt",
                desc: "Type or upload an image of your question. Our AI understands math, code, and science.",
                gradient: "from-accent to-blue-500",
                icon: Sparkles,
              },
              {
                step: "02",
                title: "Get AI Explanation",
                desc: "Receive step-by-step solutions instantly. The AI detects what concept you're missing.",
                gradient: "from-purple-500 to-pink-500",
                icon: Lightbulb,
              },
              {
                step: "03",
                title: "Learn & Verify",
                desc: "Community members verify answers. Explore the knowledge graph to deepen understanding.",
                gradient: "from-emerald-500 to-teal-500",
                icon: Users,
              },
            ].map((s, i) => (
              <motion.div
                key={i}
                variants={item}
                whileHover={{ scale: 1.03, y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="glass-card rounded-2xl p-8 group hover:border-accent/30 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-purple-500/20 group-hover:from-accent/30 group-hover:to-purple-500/30 transition-all">
                    <s.icon size={24} className="text-accent" />
                  </div>
                  <span
                    className={`text-3xl font-extrabold bg-gradient-to-r ${s.gradient} bg-clip-text text-transparent`}
                  >
                    {s.step}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {s.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════ RESPONSIVE TEST ═══════════════════ */}
      <ResponsiveTest />

      {/* ═══════════════════ FOOTER ═══════════════════ */}
      <footer className="border-t border-border/60 py-12">
        <div className="mx-auto max-w-5xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-purple-500 text-white shadow-lg shadow-accent/30"
            >
              <Zap size={18} />
            </motion.div>
            <div>
              <span className="text-sm font-bold text-foreground">
                Doubt<span className="text-accent">Zero</span>
              </span>
              <p className="text-xs text-muted">Empowering students worldwide</p>
            </div>
          </div>
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-xs text-muted"
          >
            © 2026 DoubtZero. Built for students, by students.
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
