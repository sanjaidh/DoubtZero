"use client";

import { useState, useEffect } from "react";
import { 
  Monitor, 
  Tablet, 
  Smartphone, 
  Maximize2, 
  Minimize2,
  Eye,
  EyeOff,
  Code,
  Layout,
  SmartphoneNfc
} from "lucide-react";

interface Breakpoint {
  name: string;
  width: number;
  label: string;
  icon: React.ReactNode;
}

const breakpoints: Breakpoint[] = [
  {
    name: "mobile",
    width: 640,
    label: "Mobile",
    icon: <Smartphone size={16} />
  },
  {
    name: "tablet",
    width: 768,
    label: "Tablet",
    icon: <Tablet size={16} />
  },
  {
    name: "laptop",
    width: 1024,
    label: "Laptop",
    icon: <Monitor size={16} />
  },
  {
    name: "desktop",
    width: 1280,
    label: "Desktop",
    icon: <Monitor size={16} />
  }
];

export default function ResponsiveTest() {
  const [isTesting, setIsTesting] = useState(false);
  const [currentBreakpoint, setCurrentBreakpoint] = useState(breakpoints[2]); // Default to laptop
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);

  useEffect(() => {
    if (isTesting) {
      const handleResize = () => {
        const width = window.innerWidth;
        const bp = breakpoints.find(b => width <= b.width) || breakpoints[breakpoints.length - 1];
        setCurrentBreakpoint(bp);
      };
      
      window.addEventListener('resize', handleResize);
      handleResize();
      
      return () => window.removeEventListener('resize', handleResize);
    }
  }, [isTesting]);

  const simulateBreakpoint = (bp: Breakpoint) => {
    setCurrentBreakpoint(bp);
    // In a real implementation, you might inject CSS or use a testing framework
    console.log(`Simulating ${bp.label} breakpoint (${bp.width}px)`);
  };

  if (!isTesting) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setIsTesting(true)}
          className="flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-all shadow-lg shadow-accent/30"
        >
          <SmartphoneNfc size={16} />
          <span>Test Responsive</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      {/* Control Panel */}
      <div className="absolute top-4 left-4 right-4 z-50 pointer-events-auto">
        <div className="glass-card rounded-xl p-4 border border-border/60">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/20 text-accent">
                <Layout size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Responsive Testing</h3>
                <p className="text-xs text-muted">Test your design across different screen sizes</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowOverlay(!showOverlay)}
                className="flex items-center gap-2 rounded-lg border border-border/60 px-3 py-1.5 text-xs text-muted hover:text-foreground hover:border-accent/40 transition-all"
              >
                {showOverlay ? <EyeOff size={14} /> : <Eye size={14} />}
                <span>{showOverlay ? "Hide" : "Show"} Overlay</span>
              </button>
              
              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="flex items-center gap-2 rounded-lg border border-border/60 px-3 py-1.5 text-xs text-muted hover:text-foreground hover:border-accent/40 transition-all"
              >
                {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                <span>{isFullscreen ? "Exit" : "Enter"} Fullscreen</span>
              </button>
              
              <button
                onClick={() => setIsTesting(false)}
                className="flex items-center gap-2 rounded-lg border border-border/60 px-3 py-1.5 text-xs text-muted hover:text-foreground hover:border-accent/40 transition-all"
              >
                <Code size={14} />
                <span>Exit Test</span>
              </button>
            </div>
          </div>

          {/* Breakpoint Controls */}
          <div className="flex items-center gap-2 flex-wrap">
            {breakpoints.map((bp) => (
              <button
                key={bp.name}
                onClick={() => simulateBreakpoint(bp)}
                className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  currentBreakpoint.name === bp.name
                    ? "bg-accent text-white shadow-lg shadow-accent/20"
                    : "border border-border/60 text-muted hover:text-foreground hover:border-accent/40"
                }`}
              >
                {bp.icon}
                <span>{bp.label}</span>
                <span className="text-xs opacity-75">({bp.width}px)</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Current Breakpoint Indicator */}
      {showOverlay && (
        <div className="absolute top-20 left-4 pointer-events-auto">
          <div className="glass-card rounded-xl p-3 border border-border/60">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-purple-500 text-white">
                {currentBreakpoint.icon}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-foreground">
                    {currentBreakpoint.label}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/30">
                    {window.innerWidth}px
                  </span>
                </div>
                <p className="text-xs text-muted">
                  Current viewport size: {window.innerWidth} × {window.innerHeight}px
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Responsive Grid Overlay */}
      {showOverlay && (
        <div className="absolute inset-0 pointer-events-none">
          {/* Vertical lines for breakpoints */}
          {breakpoints.map((bp, index) => (
            <div
              key={bp.name}
              className="absolute top-0 bottom-0 w-px bg-accent/30"
              style={{ left: `${bp.width}px` }}
            >
              <div className="absolute -left-16 top-4 bg-accent/20 text-accent text-xs px-2 py-1 rounded">
                {bp.label}
              </div>
            </div>
          ))}
          
          {/* Current viewport highlight */}
          <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-r from-transparent via-accent/5 to-transparent pointer-events-none" />
        </div>
      )}
    </div>
  );
}