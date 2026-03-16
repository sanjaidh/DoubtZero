"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  Share2,
  Flag,
  CheckCircle2,
  Bot,
  Award,
  Clock,
  ArrowUp,
  Copy,
  Lightbulb,
  AlertTriangle,
  Sparkles,
  User,
  Shield,
  Bookmark,
  Eye,
  Users,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

const steps = [
  {
    step: 1,
    title: "Identify the integral type",
    content:
      "We need to evaluate ∫sin(x)cos(x)dx. This is a product of two trigonometric functions. The key insight is recognizing that cos(x) is the derivative of sin(x), making this a perfect candidate for **u-substitution**.",
    concept: "Pattern Recognition",
  },
  {
    step: 2,
    title: "Apply u-substitution",
    content:
      "Let **u = sin(x)**. Then **du = cos(x)dx**.\n\nSubstituting into the integral:\n∫sin(x)cos(x)dx = ∫u du",
    concept: "U-Substitution",
  },
  {
    step: 3,
    title: "Evaluate the simplified integral",
    content:
      "Now we have a simple power rule integration:\n∫u du = u²/2 + C",
    concept: "Power Rule",
  },
  {
    step: 4,
    title: "Substitute back",
    content:
      "Replace u with sin(x):\n\n**∫sin(x)cos(x)dx = sin²(x)/2 + C**\n\nAlternatively, using the identity sin(2x) = 2sin(x)cos(x), we get -cos(2x)/4 + C, which differs by a constant.",
    concept: "Back-substitution",
  },
];

const communityAnswers = [
  {
    user: "MathWizard42",
    avatar: "M",
    badge: "Expert Approved",
    badgeColor: "text-warning bg-warning/10",
    answer:
      "Another approach: Use the double angle formula. sin(x)cos(x) = sin(2x)/2, then integrate to get -cos(2x)/4 + C. Both methods give equivalent results!",
    upvotes: 24,
    time: "3 hours ago",
  },
  {
    user: "CalculusKing",
    avatar: "C",
    badge: "Community Verified",
    badgeColor: "text-success bg-success/10",
    answer:
      "Pro tip: Whenever you see f(x)·f'(x), think u-substitution immediately. This pattern appears frequently in AP Calculus and university exams. The general form is ∫f(x)·f'(x)dx = [f(x)]²/2 + C.",
    upvotes: 18,
    time: "5 hours ago",
  },
  {
    user: "PhysicsNerd",
    avatar: "P",
    badge: "AI Generated",
    badgeColor: "text-accent bg-accent/10",
    answer:
      "In physics, this integral appears when calculating energy in oscillatory systems. The sin(x)cos(x) term often arises in the time-average of power dissipation. Understanding this connection helps build intuition for the calculus.",
    upvotes: 9,
    time: "1 day ago",
  },
];

export default function QuestionPage() {
  const [helpfulClicked, setHelpfulClicked] = useState(false);
  const [votes, setVotes] = useState<Record<number, number>>({});
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleVote = (idx: number, dir: number) => {
    setVotes((prev) => ({ ...prev, [idx]: (prev[idx] || 0) + dir }));
  };

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  return (
    <div className="min-h-screen px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[12px] text-muted mb-3">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <span>›</span>
            <Link href="/graph" className="hover:text-foreground transition-colors">
              Knowledge Graph
            </Link>
            <span>›</span>
            <span className="text-foreground">Question</span>
          </div>

          {/* Question Title */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-4"
          >
            <h1 className="text-xl font-bold text-foreground sm:text-2xl lg:text-3xl leading-tight">
              How to evaluate ∫sin(x)cos(x)dx using substitution method?
            </h1>
            <div className="flex items-center gap-3 mt-3 flex-wrap">
              <span className="rounded-full bg-gradient-to-r from-accent/20 to-purple-500/20 px-3 py-1.5 text-[11px] font-medium text-accent border border-accent/30">
                Mathematics
              </span>
              <span className="rounded-full border border-border/60 px-3 py-1.5 text-[11px] text-muted bg-card/30">
                Calculus
              </span>
              <span className="rounded-full border border-border/60 px-3 py-1.5 text-[11px] text-muted bg-card/30">
                Integration
              </span>
              <span className="rounded-full border border-border/60 px-3 py-1.5 text-[11px] text-muted bg-card/30">
                Substitution
              </span>
            </div>
          </motion.div>

          {/* Question Meta */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-between flex-wrap gap-4"
          >
            <div className="flex items-center gap-4 text-[12px] text-muted">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-accent to-purple-500 text-white text-[12px] font-semibold shadow-lg shadow-accent/30">
                  A
                </div>
                <div>
                  <span className="text-foreground font-medium">Alex K.</span>
                  <span className="text-muted"> asked</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} />
                <span>2 hours ago</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye size={14} />
                <span>156 views</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={14} />
                <span>12 active learners</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-warning/10 px-3 py-1.5 text-[10px] font-medium text-warning border border-warning/30">
                Intermediate Level
              </span>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleBookmark}
                className={`flex items-center gap-2 rounded-xl border border-border/60 px-3 py-2 text-sm transition-all ${
                  isBookmarked
                    ? "bg-accent/10 text-accent border-accent/40"
                    : "text-muted hover:text-foreground hover:border-accent/40"
                }`}
              >
                <Bookmark size={16} />
                <span>{isBookmarked ? "Bookmarked" : "Bookmark"}</span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Concept Gap Alert */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6 rounded-xl border border-accent/30 bg-gradient-to-r from-accent/5 to-purple-500/5 p-4"
        >
          <div className="flex items-start gap-3">
            <motion.div
              animate={{ rotate: [0, 180, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="flex h-7 w-7 items-center justify-center rounded-xl bg-accent/20 text-accent"
            >
              <Lightbulb size={18} />
            </motion.div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-foreground mb-1 flex items-center gap-2">
                <span>Concept Gap Detected</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-accent/20 text-accent border border-accent/40">
                  AI Analysis
                </span>
              </h3>
              <p className="text-[13px] text-muted leading-relaxed">
                This question involves the{" "}
                <span className="text-accent font-medium">
                  u-substitution method
                </span>
                . Make sure you understand the{" "}
                <span className="text-accent font-medium">chain rule</span> for
                derivatives first, as substitution is essentially the reverse of
                the chain rule.
              </p>
              <div className="mt-3 flex items-center gap-2">
                <Link
                  href="/graph"
                  className="inline-flex items-center gap-2 text-[12px] text-accent hover:text-accent-hover transition-colors font-medium"
                >
                  <TrendingUp size={14} />
                  View in knowledge graph
                </Link>
                <span className="w-1 h-1 rounded-full bg-border"></span>
                <Link
                  href="/ask"
                  className="inline-flex items-center gap-2 text-[12px] text-muted hover:text-foreground transition-colors"
                >
                  <Sparkles size={14} />
                  Ask related question
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* AI Explanation Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-purple-500 text-white shadow-lg shadow-accent/30"
              >
                <Bot size={18} />
              </motion.div>
              <div>
                <h2 className="text-base font-bold text-foreground">
                  AI Explanation
                </h2>
                <p className="text-xs text-muted">Step-by-step solution</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs px-2 py-1 rounded-full bg-accent/10 text-accent border border-accent/30 font-medium">
                AI Generated
              </span>
              <span className="text-xs px-2 py-1 rounded-full bg-success/10 text-success border border-success/30 font-medium">
                Verified
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="glass-card rounded-xl p-5 border border-border/60 transition-all hover:border-accent/30 group"
              >
                <div className="flex items-center gap-4 mb-4">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-purple-500 text-white font-bold text-sm shadow-lg shadow-accent/30"
                  >
                    {s.step}
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-foreground group-hover:text-accent transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-xs text-muted mt-1">{s.concept}</p>
                  </div>
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="hidden sm:block"
                  >
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
                  </motion.div>
                </div>
                <div className="ml-14 text-[14px] text-muted leading-relaxed whitespace-pre-line">
                  {s.content.split("**").map((part, idx) =>
                    idx % 2 === 1 ? (
                      <span key={idx} className="font-semibold text-foreground bg-accent/10 px-1 rounded">
                        {part}
                      </span>
                    ) : (
                      <span key={idx}>{part}</span>
                    )
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setHelpfulClicked(!helpfulClicked)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                helpfulClicked
                  ? "bg-gradient-to-r from-success/20 to-emerald-500/20 text-success border border-success/40 shadow-lg shadow-success/20"
                  : "border border-border/60 text-muted hover:text-foreground hover:border-accent/40 hover:bg-card/50"
              }`}
            >
              <ThumbsUp size={16} />
              <span>{helpfulClicked ? "Helpful ✓" : "This was helpful"}</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 rounded-xl border border-border/60 px-4 py-2.5 text-sm text-muted hover:text-foreground hover:border-accent/40 hover:bg-card/50 transition-all"
            >
              <Sparkles size={16} />
              <span>Improve Answer</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 rounded-xl border border-border/60 px-4 py-2.5 text-sm text-muted hover:text-foreground hover:border-accent/40 hover:bg-card/50 transition-all"
            >
              <MessageCircle size={16} />
              <span>Ask Follow-up</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 rounded-xl border border-border/60 px-4 py-2.5 text-sm text-muted hover:text-foreground hover:border-accent/40 hover:bg-card/50 transition-all"
            >
              <Copy size={16} />
              <span>Copy Solution</span>
            </motion.button>

            <div className="ml-auto flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 rounded-xl border border-border/60 px-3 py-2.5 text-sm text-muted hover:text-foreground hover:border-accent/40 hover:bg-card/50 transition-all"
              >
                <Share2 size={16} />
                <span className="hidden sm:inline">Share</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 rounded-xl border border-border/60 px-3 py-2.5 text-sm text-muted hover:text-danger hover:border-danger/40 hover:bg-card/50 transition-all"
              >
                <Flag size={16} />
                <span className="hidden sm:inline">Report</span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Learning Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mt-8 rounded-xl border border-accent/20 bg-gradient-to-r from-accent/5 to-purple-500/5 p-5"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Award size={20} className="text-accent" />
              <div>
                <h3 className="text-sm font-bold text-foreground">
                  Learning Card
                </h3>
                <p className="text-xs text-muted">Save for later reference</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 rounded-xl border border-border/60 px-3 py-2 text-xs text-muted hover:text-foreground hover:border-accent/40 transition-all"
            >
              <span>{isExpanded ? "Hide" : "Show"} Details</span>
            </motion.button>
          </div>
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px] text-muted leading-relaxed">
                  <div>
                    <p className="font-medium text-foreground mb-2">Key Concept:</p>
                    <p>
                      <span className="font-semibold text-accent">U-Substitution Rule:</span>{" "}
                      When you see f(g(x))·g'(x), let u=g(x). The integral simplifies
                      to ∫f(u)du. This is the reverse of the chain rule for
                      differentiation.
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-foreground mb-2">Common Applications:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>∫sin(x)cos(x)dx</li>
                      <li>∫x·e^(x²)dx</li>
                      <li>∫(2x+1)/(x²+x)dx</li>
                      <li>∫cos(x)sin²(x)dx</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Community Answers */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-10"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-bold text-foreground flex items-center gap-3">
              <User size={18} />
              <span>Community Answers</span>
              <span className="text-sm font-normal text-muted">
                ({communityAnswers.length})
              </span>
            </h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 rounded-xl border border-border/60 px-4 py-2.5 text-sm text-muted hover:text-foreground hover:border-accent/40 hover:bg-card/50 transition-all"
            >
              <Sparkles size={16} />
              <span>Contribute Answer</span>
            </motion.button>
          </div>

          <div className="space-y-4">
            {communityAnswers.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + i * 0.1 }}
                className="glass-card rounded-xl p-5 border border-border/60 transition-all hover:border-accent/30"
              >
                <div className="flex items-start gap-4">
                  {/* Vote Section */}
                  <div className="flex flex-col items-center gap-2 shrink-0">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleVote(i, 1)}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-purple-500/20 text-accent hover:from-accent/30 hover:to-purple-500/30 transition-all"
                    >
                      <ThumbsUp size={18} />
                    </motion.button>
                    <span className="text-lg font-bold text-foreground min-w-[24px] text-center">
                      {a.upvotes + (votes[i] || 0)}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleVote(i, -1)}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-danger/20 to-red-500/20 text-danger hover:from-danger/30 hover:to-red-500/30 transition-all rotate-180"
                    >
                      <ThumbsUp size={18} />
                    </motion.button>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-card to-border text-[12px] font-semibold text-foreground shadow-lg shadow-black/20">
                        {a.avatar}
                      </div>
                      <span className="text-sm font-semibold text-foreground">
                        {a.user}
                      </span>
                      <span
                        className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-medium ${a.badgeColor} border border-border/40`}
                      >
                        {a.badge === "Expert Approved" ? (
                          <Shield size={12} />
                        ) : a.badge === "Community Verified" ? (
                          <CheckCircle2 size={12} />
                        ) : (
                          <Bot size={12} />
                        )}
                        {a.badge}
                      </span>
                      <span className="text-[11px] text-muted ml-auto flex items-center gap-1">
                        <Clock size={12} />
                        {a.time}
                      </span>
                    </div>
                    <p className="text-[14px] text-muted leading-relaxed">
                      {a.answer}
                    </p>
                    
                    {/* Answer Actions */}
                    <div className="flex items-center gap-4 mt-4">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 text-xs text-muted hover:text-foreground transition-colors"
                      >
                        <MessageCircle size={14} />
                        <span>Reply</span>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 text-xs text-muted hover:text-foreground transition-colors"
                      >
                        <Copy size={14} />
                        <span>Copy</span>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 text-xs text-muted hover:text-danger transition-colors"
                      >
                        <Flag size={14} />
                        <span>Report</span>
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Reputation hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-8 mb-12 rounded-xl border border-border/60 bg-gradient-to-r from-card/50 to-background/50 p-4 flex items-center gap-3"
        >
          <AlertTriangle size={18} className="text-warning shrink-0" />
          <div className="flex-1">
            <p className="text-[12px] text-muted">
              <span className="font-medium text-foreground">
                Earn reputation and badges!
              </span>{" "}
              Answer doubts to earn recognition like{" "}
              <span className="text-accent font-medium">Concept Master</span>,{" "}
              <span className="text-success font-medium">Fast Solver</span>, and{" "}
              <span className="text-warning font-medium">Verified Mentor</span>.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-2 inline-flex items-center gap-2 text-[12px] text-accent hover:text-accent-hover transition-colors font-medium"
            >
              View Leaderboard →
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
