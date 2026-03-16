"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowRight,
  Search,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Clock,
  CheckCircle2,
  Sparkles,
  Brain,
  Network,
} from "lucide-react";
import Link from "next/link";

interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
  color: string;
  size: number;
  category: string;
}

interface GraphEdge {
  from: string;
  to: string;
}

const nodes: GraphNode[] = [
  { id: "calc", label: "Calculus", x: 450, y: 280, color: "#6366F1", size: 44, category: "core" },
  { id: "deriv", label: "Derivatives", x: 280, y: 160, color: "#818CF8", size: 36, category: "topic" },
  { id: "integ", label: "Integration", x: 620, y: 160, color: "#818CF8", size: 36, category: "topic" },
  { id: "limits", label: "Limits", x: 180, y: 300, color: "#A5B4FC", size: 30, category: "topic" },
  { id: "chain", label: "Chain Rule", x: 150, y: 120, color: "#C7D2FE", size: 28, category: "subtopic" },
  { id: "product", label: "Product Rule", x: 350, y: 80, color: "#C7D2FE", size: 28, category: "subtopic" },
  { id: "usub", label: "U-Substitution", x: 700, y: 80, color: "#C7D2FE", size: 28, category: "subtopic" },
  { id: "parts", label: "Integration by Parts", x: 800, y: 200, color: "#C7D2FE", size: 28, category: "subtopic" },
  { id: "implicit", label: "Implicit Diff.", x: 80, y: 200, color: "#E0E7FF", size: 24, category: "advanced" },
  { id: "trig", label: "Trig Integrals", x: 750, y: 320, color: "#E0E7FF", size: 24, category: "advanced" },
  { id: "diffEq", label: "Diff. Equations", x: 550, y: 400, color: "#F59E0B", size: 32, category: "topic" },
  { id: "linear", label: "Linear Algebra", x: 300, y: 420, color: "#22C55E", size: 34, category: "core" },
  { id: "matrix", label: "Matrices", x: 180, y: 480, color: "#4ADE80", size: 28, category: "topic" },
  { id: "eigen", label: "Eigenvalues", x: 380, y: 500, color: "#4ADE80", size: 26, category: "subtopic" },
  { id: "vectors", label: "Vectors", x: 120, y: 400, color: "#86EFAC", size: 24, category: "subtopic" },
  { id: "prob", label: "Probability", x: 650, y: 440, color: "#EF4444", size: 32, category: "core" },
  { id: "stats", label: "Statistics", x: 780, y: 460, color: "#F87171", size: 28, category: "topic" },
  { id: "bayes", label: "Bayes Theorem", x: 600, y: 530, color: "#FCA5A5", size: 24, category: "subtopic" },
];

const edges: GraphEdge[] = [
  { from: "calc", to: "deriv" },
  { from: "calc", to: "integ" },
  { from: "calc", to: "limits" },
  { from: "deriv", to: "chain" },
  { from: "deriv", to: "product" },
  { from: "deriv", to: "implicit" },
  { from: "integ", to: "usub" },
  { from: "integ", to: "parts" },
  { from: "integ", to: "trig" },
  { from: "calc", to: "diffEq" },
  { from: "linear", to: "matrix" },
  { from: "linear", to: "eigen" },
  { from: "linear", to: "vectors" },
  { from: "prob", to: "stats" },
  { from: "prob", to: "bayes" },
  { from: "linear", to: "calc" },
  { from: "diffEq", to: "linear" },
];

const relatedQuestions: Record<
  string,
  { title: string; answers: number; verified: boolean }[]
> = {
  calc: [
    { title: "What is the fundamental theorem of calculus?", answers: 15, verified: true },
    { title: "How do limits and continuity relate?", answers: 8, verified: true },
  ],
  deriv: [
    { title: "How to find the derivative of composite functions?", answers: 12, verified: true },
    { title: "When to use implicit differentiation?", answers: 6, verified: false },
  ],
  integ: [
    { title: "How to evaluate ∫sin(x)cos(x)dx?", answers: 8, verified: true },
    { title: "When to use substitution vs parts?", answers: 10, verified: true },
  ],
  usub: [
    { title: "Step-by-step u-substitution guide", answers: 15, verified: true },
    { title: "Common mistakes in u-substitution", answers: 7, verified: false },
  ],
  chain: [
    { title: "Chain rule with multiple compositions", answers: 5, verified: true },
  ],
  limits: [
    { title: "How to evaluate indeterminate forms?", answers: 9, verified: true },
    { title: "L'Hôpital's rule explained", answers: 11, verified: true },
  ],
  linear: [
    { title: "Solving systems of linear equations", answers: 14, verified: true },
  ],
  prob: [
    { title: "When to use Bayes theorem?", answers: 7, verified: true },
  ],
};

export default function KnowledgeGraphPage() {
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [zoom, setZoom] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const filteredNodes = search
    ? nodes.filter((n) =>
        n.label.toLowerCase().includes(search.toLowerCase())
      )
    : nodes;

  const highlightedIds = new Set(filteredNodes.map((n) => n.id));

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if ((e.target as HTMLElement).tagName === "circle" || (e.target as HTMLElement).tagName === "text")
        return;
      setIsPanning(true);
      setPanStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
    },
    [panOffset]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isPanning) return;
      setPanOffset({
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y,
      });
    },
    [isPanning, panStart]
  );

  const handleMouseUp = useCallback(() => {
    setIsPanning(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedNode(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const getConnected = (nodeId: string) => {
    const connected = new Set<string>();
    edges.forEach((e) => {
      if (e.from === nodeId) connected.add(e.to);
      if (e.to === nodeId) connected.add(e.from);
    });
    return connected;
  };

  const focusOnNode = (node: GraphNode) => {
    setIsAnimating(true);
    const targetX = window.innerWidth / 2 - node.x * zoom;
    const targetY = window.innerHeight / 2 - node.y * zoom;
    
    setPanOffset({ x: targetX, y: targetY });
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-4 pt-8 pb-4 sm:px-6"
      >
        <div className="mx-auto max-w-7xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-purple-500 text-white shadow-lg shadow-accent/30"
              >
                <Network size={20} />
              </motion.div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  Knowledge Graph
                </h1>
                <p className="mt-1 text-sm text-muted">
                  Explore concepts and their relationships. Click a node to see related questions.
                </p>
              </div>
            </div>
            
            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4 text-xs text-muted"
            >
              <span className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-accent"></div>
                {nodes.length} Concepts
              </span>
              <span className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-success"></div>
                {edges.length} Connections
              </span>
              <span className="flex items-center gap-1.5">
                <Sparkles size={12} className="text-warning" />
                AI-powered insights
              </span>
            </motion.div>
          </div>

          <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-64">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search concepts..."
                className="w-full rounded-xl border border-border bg-card pl-9 pr-3 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all"
              />
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setZoom(1);
                setPanOffset({ x: 0, y: 0 });
              }}
              className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 text-sm text-muted hover:text-foreground hover:border-accent/40 transition-all"
            >
              <Maximize2 size={14} />
              <span className="hidden sm:inline">Reset View</span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Graph + Sidebar */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Graph Canvas */}
        <div className="flex-1 relative border-t border-border">
          {/* Floating Nodes */}
          <motion.div
            animate={{
              y: [0, -10, 0],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-10 left-10 w-20 h-20 rounded-full bg-accent/10 blur-xl pointer-events-none"
          />
          <motion.div
            animate={{
              x: [0, 10, 0],
              opacity: [0.2, 0.5, 0.2]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-10 right-10 w-24 h-24 rounded-full bg-purple-500/10 blur-xl pointer-events-none"
          />

          {/* Zoom Controls */}
          <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 bg-card/80 backdrop-blur-sm rounded-xl border border-border/60 p-2 shadow-lg">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setZoom((z) => Math.min(z + 0.2, 2))}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted hover:text-foreground hover:bg-card-hover transition-all"
            >
              <ZoomIn size={16} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setZoom((z) => Math.max(z - 0.2, 0.4))}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted hover:text-foreground hover:bg-card-hover transition-all"
            >
              <ZoomOut size={16} />
            </motion.button>
            <div className="h-px bg-border/40 mx-2" />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setZoom(1);
                setPanOffset({ x: 0, y: 0 });
              }}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted hover:text-foreground hover:bg-card-hover transition-all"
            >
              <Maximize2 size={16} />
            </motion.button>
          </div>

          {/* Instructions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-4 left-4 z-10 bg-card/80 backdrop-blur-sm rounded-xl border border-border/60 px-3 py-2 text-xs text-muted"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
              <span>Drag to pan • Scroll to zoom</span>
            </div>
          </motion.div>

          <svg
            ref={svgRef}
            className={`w-full h-[500px] lg:h-full cursor-${isPanning ? 'grabbing' : 'grab'} transition-all duration-300 ${isAnimating ? 'pointer-events-none' : ''}`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <defs>
              {/* Glow filter for active nodes */}
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            <g
              transform={`translate(${panOffset.x}, ${panOffset.y}) scale(${zoom})`}
            >
              {/* Edges with gradient */}
              {edges.map((edge) => {
                const fromNode = nodes.find((n) => n.id === edge.from)!;
                const toNode = nodes.find((n) => n.id === edge.to)!;
                const isActive =
                  hovered === edge.from ||
                  hovered === edge.to ||
                  selectedNode?.id === edge.from ||
                  selectedNode?.id === edge.to;
                const dimmed =
                  search &&
                  (!highlightedIds.has(edge.from) ||
                    !highlightedIds.has(edge.to));

                return (
                  <motion.line
                    key={`${edge.from}-${edge.to}`}
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke={isActive ? "url(#edgeGradient)" : "#334155"}
                    strokeWidth={isActive ? 2.5 : 1.5}
                    opacity={dimmed ? 0.1 : isActive ? 1 : 0.4}
                    style={{ transition: "all 0.3s ease" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: dimmed ? 0.1 : isActive ? 1 : 0.4 }}
                    transition={{ duration: 0.3 }}
                  />
                );
              })}

              {/* Gradient definition for edges */}
              <defs>
                <linearGradient id="edgeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6366F1" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>

              {/* Nodes */}
              {nodes.map((node) => {
                const isSelected = selectedNode?.id === node.id;
                const isHovered = hovered === node.id;
                const isConnected = selectedNode
                  ? getConnected(selectedNode.id).has(node.id)
                  : false;
                const dimmed =
                  search && !highlightedIds.has(node.id);

                return (
                  <g
                    key={node.id}
                    style={{
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      opacity: dimmed ? 0.2 : 1,
                    }}
                    onClick={() => {
                      setSelectedNode(node);
                      focusOnNode(node);
                    }}
                    onMouseEnter={() => setHovered(node.id)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    {/* Pulsing glow for active nodes */}
                    {(isSelected || isHovered) && (
                      <motion.circle
                        cx={node.x}
                        cy={node.y}
                        r={node.size + 12}
                        fill={node.color}
                        opacity={0.2}
                        animate={{ 
                          r: [node.size + 12, node.size + 16, node.size + 12],
                          opacity: [0.2, 0.4, 0.2]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                    )}
                    
                    {/* Main node circle */}
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r={node.size}
                      fill={`${node.color}20`}
                      stroke={node.color}
                      strokeWidth={isSelected ? 3.5 : isHovered ? 3 : isConnected ? 2.5 : 2}
                      style={{ transition: "all 0.3s ease" }}
                      animate={{
                        r: isSelected ? node.size + 4 : isHovered ? node.size + 2 : node.size,
                        filter: isSelected ? "url(#glow)" : "none"
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                    
                    {/* Node label */}
                    <text
                      x={node.x}
                      y={node.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#E2E8F0"
                      fontSize={node.size > 32 ? 12 : node.size > 26 ? 11 : 10}
                      fontWeight={isSelected ? 800 : isHovered ? 700 : 600}
                      fontFamily="Inter, sans-serif"
                      style={{ pointerEvents: "none" }}
                    >
                      {node.label}
                    </text>
                    
                    {/* Category indicator */}
                    <motion.circle
                      cx={node.x + node.size - 6}
                      cy={node.y - node.size + 6}
                      r={4}
                      fill={node.color}
                      opacity={isSelected ? 1 : isHovered ? 0.8 : 0.3}
                      style={{ transition: "all 0.3s ease" }}
                    />
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        {/* Sidebar */}
        <AnimatePresence>
          {selectedNode && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-full lg:w-[380px] border-t lg:border-t-0 lg:border-l border-border bg-gradient-to-br from-card/50 to-background/50 p-6 overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{ background: `radial-gradient(circle, ${selectedNode.color} 0%, ${selectedNode.color}40 70%, transparent 100%)` }}
                  >
                    <Brain size={20} className="text-white" />
                  </motion.div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">
                      {selectedNode.label}
                    </h3>
                    <p className="text-xs text-muted capitalize">
                      {selectedNode.category} concept
                    </p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedNode(null)}
                  className="rounded-xl p-2 text-muted hover:text-foreground hover:bg-card/50 transition-all"
                >
                  <X size={20} />
                </motion.button>
              </div>

              {/* Connected Concepts */}
              <div className="mb-6">
                <h4 className="text-xs font-medium text-muted uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Network size={14} className="text-accent" />
                  Connected Concepts
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {Array.from(getConnected(selectedNode.id)).map((id) => {
                    const n = nodes.find((n) => n.id === id);
                    if (!n) return null;
                    return (
                      <motion.button
                        key={id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          setSelectedNode(n);
                          focusOnNode(n);
                        }}
                        className="flex items-center gap-2 rounded-xl border border-border/60 bg-card/30 px-3 py-2 text-xs text-muted hover:text-foreground hover:border-accent/40 transition-all"
                      >
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ background: n.color }}
                        />
                        <span className="font-medium">{n.label}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Related Questions */}
              <div className="mb-6">
                <h4 className="text-xs font-medium text-muted uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Sparkles size={14} className="text-accent" />
                  Related Questions
                </h4>
                <div className="space-y-2">
                  {(
                    relatedQuestions[selectedNode.id] || [
                      {
                        title: `Explain ${selectedNode.label} step by step`,
                        answers: 3,
                        verified: false,
                      },
                    ]
                  ).map((q, i) => (
                    <Link key={i} href="/question/1">
                      <motion.div
                        whileHover={{ scale: 1.02, x: 4 }}
                        className="group rounded-xl border border-border/60 bg-background/50 p-3 cursor-pointer hover:border-accent/30 hover:bg-card/50 transition-all"
                      >
                        <h5 className="text-[13px] font-medium text-foreground group-hover:text-accent transition-colors leading-snug mb-2">
                          {q.title}
                        </h5>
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
                          <motion.div
                            animate={{ x: [0, 4, 0] }}
                            transition={{ duration: 0.8, repeat: Infinity }}
                            className="flex items-center gap-1"
                          >
                            <ArrowRight
                              size={12}
                              className="opacity-0 group-hover:opacity-100 transition-opacity text-accent"
                            />
                            <span className="text-accent font-medium">View</span>
                          </motion.div>
                        </div>
                      </motion.div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <Link href="/question/1">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-accent to-purple-500 px-4 py-3 text-sm font-medium text-white shadow-lg shadow-accent/30 hover:shadow-accent/50 transition-all"
                  >
                    <Sparkles size={16} />
                    <span>Ask About This Concept</span>
                  </motion.button>
                </Link>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedNode(null)}
                  className="w-full flex items-center justify-center gap-3 rounded-xl border border-border/60 bg-card/30 px-4 py-3 text-sm text-muted hover:text-foreground hover:border-accent/40 hover:bg-card/50 transition-all"
                >
                  <Network size={16} />
                  <span>Explore More Concepts</span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
