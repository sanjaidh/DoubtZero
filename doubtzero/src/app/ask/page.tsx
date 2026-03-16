"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  Send,
  X,
  ChevronDown,
  Image as ImageIcon,
  FileText,
  Clock,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Tag,
  Lightbulb,
  Check,
  AlertCircle,
  AlertTriangle,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

const subjectOptions = [
  { name: "Mathematics", icon: "📐", color: "#6366F1" },
  { name: "Programming", icon: "💻", color: "#22C55E" },
  { name: "Physics", icon: "⚛️", color: "#F59E0B" },
  { name: "Electronics", icon: "🔌", color: "#EF4444" },
  { name: "Cybersecurity", icon: "🔒", color: "#06B6D4" },
];

const suggestedTags = [
  "calculus",
  "derivatives",
  "integration",
  "linear-algebra",
  "probability",
  "trigonometry",
  "data-structures",
  "algorithms",
  "python",
  "javascript",
  "mechanics",
  "thermodynamics",
];

const similarQuestions = [
  {
    title: "How to evaluate ∫sin(x)cos(x)dx using substitution?",
    answers: 8,
    verified: true,
    time: "2h ago",
  },
  {
    title: "Step-by-step guide to integration by parts",
    answers: 15,
    verified: true,
    time: "5h ago",
  },
  {
    title: "When to use u-substitution vs trigonometric identity?",
    answers: 6,
    verified: false,
    time: "1d ago",
  },
  {
    title: "Common mistakes in definite integral evaluation",
    answers: 12,
    verified: true,
    time: "2d ago",
  },
  {
    title: "How does the chain rule connect to substitution in integrals?",
    answers: 4,
    verified: false,
    time: "3d ago",
  },
];

export default function AskDoubtPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subject, setSubject] = useState("");
  const [subjectOpen, setSubjectOpen] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [imageFile, setImageFile] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [errors, setErrors] = useState<{title?: string; description?: string; subject?: string}>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleFileUpload = (file: File) => {
    // Validation
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    const maxSize = 10 * 1024 * 1024; // 10MB

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a valid image file (JPEG, PNG)");
      return;
    }

    if (file.size > maxSize) {
      alert("File size must be less than 10MB");
      return;
    }

    setIsUploading(true);
    // Simulate upload
    setTimeout(() => {
      setImageFile(file.name);
      setIsUploading(false);
    }, 1000);
  };

  const validateForm = () => {
    const newErrors: {title?: string; description?: string; subject?: string} = {};

    if (!title.trim()) {
      newErrors.title = "Title is required";
    } else if (title.length < 10) {
      newErrors.title = "Title must be at least 10 characters long";
    } else if (title.length > 50) {
      newErrors.title = "Title must be less than 50 characters";
    }

    if (!description.trim()) {
      newErrors.description = "Description is required";
    } else if (description.length < 30) {
      newErrors.description = "Description must be at least 30 characters long";
    } else if (description.length > 500) {
      newErrors.description = "Description must be less than 500 characters";
    }

    if (!subject) {
      newErrors.subject = "Please select a subject";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      // Redirect to question page
      window.location.href = "/question/1";
    } catch (error) {
      console.error("Error submitting question:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getHelpText = () => {
    if (title.length > 0 && title.length < 10) {
      return { type: "warning", text: "Make your title more descriptive for better answers" };
    }
    if (description.length > 0 && description.length < 30) {
      return { type: "info", text: "Add more details about what specifically confuses you" };
    }
    if (title.length > 10 && description.length > 50 && subject) {
      return { type: "success", text: "Great! Your question looks clear and complete" };
    }
    return null;
  };

  const helpText = getHelpText();

  return (
    <div className="min-h-screen px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-3">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-purple-500 text-white shadow-lg shadow-accent/30"
            >
              <Sparkles size={20} />
            </motion.div>
            <div>
              <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                Ask a Doubt
              </h1>
              <p className="text-sm text-muted">
                Describe your question clearly. AI will find similar solved doubts
                and generate an instant explanation.
              </p>
            </div>
          </div>

          {/* Help Tips */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 p-4 rounded-xl border border-border/60 bg-gradient-to-r from-accent/5 to-purple-500/5"
          >
            <Lightbulb size={16} className="text-accent flex-shrink-0" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[13px] text-muted">
              <div className="flex items-center gap-2">
                <Check size={12} className="text-success" />
                <span>Be specific about your confusion</span>
              </div>
              <div className="flex items-center gap-2">
                <Check size={12} className="text-success" />
                <span>Include relevant context</span>
              </div>
              <div className="flex items-center gap-2">
                <Check size={12} className="text-success" />
                <span>Select appropriate tags</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* LEFT: Question Editor */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-5"
          >
            {/* Title */}
            <motion.div
              animate={{ 
                borderColor: title.length > 10 ? "#22C55E" : "#334155" 
              }}
              transition={{ duration: 0.3 }}
            >
              <label className="mb-1.5 block text-sm font-medium text-foreground flex items-center gap-2">
                <span>Title</span>
                <span className="text-xs text-muted">(Required)</span>
                {title.length > 0 && (
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    title.length > 10 ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                  }`}>
                    {title.length}/50
                  </span>
                )}
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value.slice(0, 50))}
                placeholder="e.g., How to solve integration by substitution step-by-step?"
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all"
              />
            </motion.div>

            {/* Description */}
            <motion.div
              animate={{ 
                borderColor: description.length > 50 ? "#22C55E" : "#334155" 
              }}
              transition={{ duration: 0.3 }}
            >
              <label className="mb-1.5 block text-sm font-medium text-foreground flex items-center gap-2">
                <span>Describe your doubt</span>
                <span className="text-xs text-muted">(Required)</span>
                {description.length > 0 && (
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    description.length > 50 ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                  }`}>
                    {description.length}/500
                  </span>
                )}
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value.slice(0, 500))}
                rows={6}
                placeholder="Explain what you're struggling with. Be specific about what part you don't understand, what you've tried, and where you're getting stuck..."
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all resize-none"
              />
            </motion.div>

            {/* Image Upload */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Upload Image{" "}
                <span className="text-muted font-normal">(optional)</span>
              </label>
              {imageFile ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <ImageIcon size={20} />
                  </div>
                  <div className="flex-1">
                    <span className="text-sm font-medium text-foreground">
                      {imageFile}
                    </span>
                    <p className="text-xs text-muted">OCR will extract text automatically</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setImageFile(null)}
                    className="text-muted hover:text-danger transition-colors"
                  >
                    <X size={16} />
                  </motion.button>
                </motion.div>
              ) : (
                <label className="flex cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed border-border/60 bg-card/30 px-4 py-8 text-center hover:border-accent/50 hover:bg-card/50 transition-all group">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-purple-500/20 text-accent group-hover:from-accent/30 group-hover:to-purple-500/30 transition-all"
                  >
                    <Upload size={24} />
                  </motion.div>
                  <div>
                    <span className="text-sm font-medium text-foreground">
                      Click to upload or drag & drop
                    </span>
                    <p className="text-[11px] text-muted/80 mt-1">
                      PNG, JPG up to 10MB — OCR will extract text automatically
                    </p>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleFileUpload(file);
                    }}
                  />
                </label>
              )}
            </div>

            {/* Subject */}
            <div className="relative">
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Subject
              </label>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSubjectOpen(!subjectOpen)}
                className="flex w-full items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground hover:border-accent/50 transition-all"
              >
                <div className="flex items-center gap-3">
                  {subject && (
                    <span className="text-lg">
                      {subjectOptions.find(s => s.name === subject)?.icon}
                    </span>
                  )}
                  <span className={subject ? "text-foreground font-medium" : "text-muted"}>
                    {subject || "Select a subject..."}
                  </span>
                </div>
                <ChevronDown
                  size={16}
                  className={`text-muted transition-transform ${
                    subjectOpen ? "rotate-180" : ""
                  }`}
                />
              </motion.button>
              <AnimatePresence>
                {subjectOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className="absolute z-10 mt-1 w-full rounded-xl border border-border bg-card shadow-xl shadow-black/20 overflow-hidden"
                  >
                    {subjectOptions.map((opt) => (
                      <motion.button
                        key={opt.name}
                        whileHover={{ backgroundColor: "rgba(30, 41, 59, 0.8)" }}
                        onClick={() => {
                          setSubject(opt.name);
                          setSubjectOpen(false);
                        }}
                        className={`flex w-full items-center gap-3 px-4 py-3 text-sm transition-all ${
                          subject === opt.name
                            ? "bg-accent/10 text-accent border-l-2 border-accent"
                            : "text-foreground hover:bg-card-hover"
                        }`}
                      >
                        <span className="text-lg">{opt.icon}</span>
                        <span className="font-medium">{opt.name}</span>
                        {subject === opt.name && (
                          <CheckCircle2 size={16} className="ml-auto" />
                        )}
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Tags */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground flex items-center gap-1.5">
                <Tag size={14} />
                <span>Tags</span>
                <span className="text-xs text-muted">(Optional)</span>
                {selectedTags.length > 0 && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent">
                    {selectedTags.length} selected
                  </span>
                )}
              </label>
              <div className="flex flex-wrap gap-2">
                {suggestedTags.map((tag) => (
                  <motion.button
                    key={tag}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleTag(tag)}
                    className={`rounded-full px-3 py-1.5 text-[12px] font-medium transition-all ${
                      selectedTags.includes(tag)
                        ? "bg-gradient-to-r from-accent to-purple-500 text-white shadow-lg shadow-accent/20"
                        : "border border-border/60 bg-card/30 text-muted hover:text-foreground hover:border-accent/40"
                    }`}
                  >
                    {tag}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Help Text */}
            <AnimatePresence>
              {helpText && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`flex items-center gap-2 p-3 rounded-xl border ${
                    helpText.type === "success" 
                      ? "border-success/30 bg-success/5 text-success" 
                      : helpText.type === "warning"
                      ? "border-warning/30 bg-warning/5 text-warning"
                      : "border-accent/30 bg-accent/5 text-accent"
                  }`}
                >
                  {helpText.type === "success" ? (
                    <Check size={16} />
                  ) : helpText.type === "warning" ? (
                    <AlertCircle size={16} />
                  ) : (
                    <Lightbulb size={16} />
                  )}
                  <span className="text-sm">{helpText.text}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit */}
            <div className="space-y-3">
              {/* Error Display */}
              {Object.keys(errors).length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-danger/30 bg-danger/5 p-3"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle size={16} className="text-danger" />
                    <span className="text-sm font-medium text-danger">Please fix the following errors:</span>
                  </div>
                  <ul className="space-y-1 text-xs text-danger">
                    {errors.title && <li>{errors.title}</li>}
                    {errors.description && <li>{errors.description}</li>}
                    {errors.subject && <li>{errors.subject}</li>}
                  </ul>
                </motion.div>
              )}

              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium transition-all ${
                    title && description && subject
                      ? "bg-gradient-to-r from-accent to-purple-500 text-white shadow-lg shadow-accent/30 hover:shadow-accent/50 hover:scale-105"
                      : "bg-card/50 text-muted cursor-not-allowed"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full"
                      />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} />
                      <span>Ask & Get AI Answer</span>
                    </>
                  )}
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 rounded-xl border border-border/60 bg-card/30 px-5 py-3 text-sm text-muted hover:text-foreground hover:border-accent/40 hover:bg-card/50 transition-all"
                >
                  <SaveDraftIcon size={16} />
                  <span>Save Draft</span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Similar Questions */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="glass-card p-5 sticky top-24">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-purple-500 text-white">
                  <FileText size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    Similar Questions
                  </h3>
                  <p className="text-[11px] text-muted">Save time with existing answers</p>
                </div>
              </div>

              <div className="space-y-3">
                {similarQuestions.map((q, i) => (
                  <Link key={i} href="/question/1">
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.05 }}
                      whileHover={{ scale: 1.02, y: -2 }}
                      className="group rounded-xl border border-border/60 bg-background/50 p-4 cursor-pointer hover:border-accent/30 hover:bg-card/50 transition-all"
                    >
                      <h4 className="text-[13px] font-medium text-foreground group-hover:text-accent transition-colors leading-snug mb-2">
                        {q.title}
                      </h4>
                      <div className="flex items-center justify-between text-[11px] text-muted">
                        <div className="flex items-center gap-2">
                          <span>{q.answers} answers</span>
                          {q.verified && (
                            <span className="flex items-center gap-1 text-success">
                              <CheckCircle2 size={10} />
                              Verified
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={10} />
                          <span>{q.time}</span>
                          <ArrowRight
                            size={10}
                            className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-accent"
                          />
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-4 p-3 rounded-xl border border-border/60 bg-gradient-to-r from-accent/5 to-purple-500/5"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-foreground">Quick Stats</span>
                  <span className="text-xs text-muted">Today</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-muted">
                  <div className="flex items-center justify-between">
                    <span>Questions asked</span>
                    <span className="font-medium text-foreground">24</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Avg. response time</span>
                    <span className="font-medium text-foreground">2.3 min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>AI accuracy</span>
                    <span className="font-medium text-foreground">97.2%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Satisfaction</span>
                    <span className="font-medium text-foreground">4.8★</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// Simple save draft icon component
function SaveDraftIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="17 21 17 13 7 13 7 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="7" y1="3" x2="7" y2="7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}
