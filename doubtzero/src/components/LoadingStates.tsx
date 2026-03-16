"use client";

import { motion } from "framer-motion";
import { 
  Loader2, 
  Sparkles, 
  Brain, 
  Search, 
  Upload, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  MessageCircle,
  Bot,
  User
} from "lucide-react";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg" | "xl";
  text?: string;
  className?: string;
}

export function LoadingSpinner({ size = "md", text, className }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8",
    xl: "h-12 w-12"
  };

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className={`text-accent ${sizeClasses[size]}`}
      >
        <Loader2 size="100%" />
      </motion.div>
      {text && (
        <span className="text-sm text-muted">{text}</span>
      )}
    </div>
  );
}

interface ProcessingStateProps {
  stage: "analyzing" | "searching" | "generating" | "verifying";
  progress?: number;
  className?: string;
}

export function ProcessingState({ stage, progress = 0, className }: ProcessingStateProps) {
  const stages = {
    analyzing: {
      icon: Search,
      text: "Analyzing your question...",
      color: "text-accent"
    },
    searching: {
      icon: Upload,
      text: "Searching knowledge base...",
      color: "text-purple-500"
    },
    generating: {
      icon: Sparkles,
      text: "Generating AI explanation...",
      color: "text-emerald-500"
    },
    verifying: {
      icon: CheckCircle2,
      text: "Verifying solution...",
      color: "text-success"
    }
  };

  const currentStage = stages[stage];

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center gap-3">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className={`p-2 rounded-full bg-accent/10 ${currentStage.color}`}
        >
          <currentStage.icon size={20} />
        </motion.div>
        <div>
          <h3 className="font-medium text-foreground">{currentStage.text}</h3>
          <p className="text-xs text-muted">Please wait while we process your request</p>
        </div>
      </div>
      
      <div className="w-full bg-border rounded-full h-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="h-2 bg-gradient-to-r from-accent to-purple-500 rounded-full"
        />
      </div>
    </div>
  );
}

interface SkeletonProps {
  type?: "card" | "text" | "avatar" | "button";
  className?: string;
  count?: number;
}

export function Skeleton({ type = "card", className, count = 1 }: SkeletonProps) {
  const skeletons = Array.from({ length: count }, (_, i) => (
    <motion.div
      key={i}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: i * 0.1 }}
      className={`animate-pulse ${
        type === "card" 
          ? "rounded-xl bg-card border border-border h-24" 
          : type === "text"
          ? "rounded bg-card h-4"
          : type === "avatar"
          ? "rounded-full bg-card h-10 w-10"
          : type === "button"
          ? "rounded-lg bg-card h-10"
          : "rounded bg-card h-4"
      } ${className}`}
    />
  ));

  return <>{skeletons}</>;
}

interface ToastProps {
  message: string;
  type: "success" | "error" | "info" | "warning";
  duration?: number;
  onDismiss?: () => void;
}

export function Toast({ message, type, duration = 3000, onDismiss }: ToastProps) {
  const typeStyles = {
    success: "bg-success/10 text-success border-success/30",
    error: "bg-danger/10 text-danger border-danger/30",
    info: "bg-accent/10 text-accent border-accent/30",
    warning: "bg-warning/10 text-warning border-warning/30"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      className={`fixed top-4 right-4 z-50 flex items-center gap-3 rounded-xl border px-4 py-3 shadow-lg backdrop-blur-sm ${typeStyles[type]}`}
    >
      {type === "success" && <CheckCircle2 size={20} />}
      {type === "error" && <AlertCircle size={20} />}
      {type === "info" && <Sparkles size={20} />}
      {type === "warning" && <AlertCircle size={20} />}
      
      <span className="text-sm font-medium">{message}</span>
      
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="ml-2 text-muted hover:text-foreground transition-colors"
        >
          <span className="sr-only">Close</span>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </motion.div>
  );
}

interface ChatBubbleProps {
  message: string;
  isUser: boolean;
  isTyping?: boolean;
  className?: string;
}

export function ChatBubble({ message, isUser, isTyping = false, className }: ChatBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""} ${className}`}
    >
      <div
        className={`flex h-8 w-8 items-center justify-center rounded-full ${
          isUser
            ? "bg-gradient-to-br from-card to-border text-muted"
            : "bg-gradient-to-br from-accent to-purple-500 text-white"
        }`}
      >
        {isUser ? <User size={16} /> : <Bot size={16} />}
      </div>
      
      <div
        className={`max-w-[80%] rounded-xl px-4 py-3 ${
          isUser
            ? "bg-gradient-to-br from-accent to-purple-500 text-white"
            : "bg-gradient-to-br from-card to-border/50 text-foreground border border-border/40"
        }`}
      >
        {isTyping ? (
          <div className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-muted animate-bounce [animation-delay:0ms]"></span>
            <span className="h-2 w-2 rounded-full bg-muted animate-bounce [animation-delay:150ms]"></span>
            <span className="h-2 w-2 rounded-full bg-muted animate-bounce [animation-delay:300ms]"></span>
          </div>
        ) : (
          <p className="text-sm leading-relaxed">{message}</p>
        )}
      </div>
    </motion.div>
  );
}

interface ProgressBarProps {
  progress: number;
  label?: string;
  showPercentage?: boolean;
  className?: string;
}

export function ProgressBar({ progress, label, showPercentage = true, className }: ProgressBarProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-foreground font-medium">{label}</span>
          {showPercentage && (
            <span className="text-muted">{Math.round(progress)}%</span>
          )}
        </div>
      )}
      <div className="w-full bg-border rounded-full h-3 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-accent to-purple-500 rounded-full relative"
        >
          <motion.div
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 bg-white/20"
          />
        </motion.div>
      </div>
    </div>
  );
}

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`text-center py-12 px-4 ${className}`}
    >
      <div className="flex justify-center mb-4">
        {icon || (
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
            <Search size={32} className="text-accent" />
          </div>
        )}
      </div>
      
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted mb-6 max-w-md mx-auto">{description}</p>
      
      {action && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={action.onClick}
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-hover transition-colors"
        >
          {action.label}
        </motion.button>
      )}
    </motion.div>
  );
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function ErrorBoundary({ children, fallback }: ErrorBoundaryProps) {
  // This is a simplified error boundary for the UI improvements
  // In a real app, you'd want to use React's Error Boundary pattern
  return <>{children}</>;
}