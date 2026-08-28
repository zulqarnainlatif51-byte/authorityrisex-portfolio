import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Users,
  ShieldCheck,
  Send,
  Handshake,
  FileCheck2,
  Award,
  Sparkles,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { FluidSmokeArrowCanvas } from './FluidSmokeArrowCanvas';

interface CampaignStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ElementType;
  tag: string;
  deliverable: string;
}

const CAMPAIGN_STAGES: CampaignStage[] = [
  {
    number: '01',
    title: 'RESEARCH',
    subtitle: 'Niche & Requirement Discovery',
    description: 'Understand niche, market dynamics, target audience, and campaign requirements.',
    icon: Search,
    tag: 'Stage 01',
    deliverable: 'Audience & topic footprint mapping',
  },
  {
    number: '02',
    title: 'PROSPECTING',
    subtitle: 'Publisher Discovery Engine',
    description: 'Discover relevant, high-affinity publisher opportunities and qualified blogs.',
    icon: Users,
    tag: 'Stage 02',
    deliverable: '150+ screened domain prospect list',
  },
  {
    number: '03',
    title: 'QUALITY ANALYSIS',
    subtitle: 'Multi-Point Metric Audit',
    description: 'Evaluate relevance, authority, organic traffic trends, and backlink health.',
    icon: ShieldCheck,
    tag: 'Stage 03',
    deliverable: 'DR 50+, 0% spam, traffic verification',
  },
  {
    number: '04',
    title: 'OUTREACH',
    subtitle: 'Targeted Editorial Pitches',
    description: 'Connect directly with verified editors through tailored, value-driven communication.',
    icon: Send,
    tag: 'Stage 04',
    deliverable: '1-on-1 personalized editor outreach',
  },
  {
    number: '05',
    title: 'NEGOTIATION',
    subtitle: 'Terms & Anchor Agreement',
    description: 'Discuss pricing, editorial guidelines, permanent do-follow terms, and timeline.',
    icon: Handshake,
    tag: 'Stage 05',
    deliverable: 'Permanent do-follow & clean anchors',
  },
  {
    number: '06',
    title: 'PLACEMENT',
    subtitle: 'Content Review & Publication',
    description: 'Coordinate substantive content crafting, editorial review, and live publication.',
    icon: FileCheck2,
    tag: 'Stage 06',
    deliverable: 'Editorial publishing & live indexing',
  },
  {
    number: '07',
    title: 'AUTHORITY',
    subtitle: 'Live Asset & Search Trust',
    description: 'Deliver relevant, permanent, professionally managed search authority placements.',
    icon: Award,
    tag: 'Stage 07',
    deliverable: 'Indexed tier-1 backlink & tracker report',
  },
];

// Coordinate nodes along a flowing S-curve across a 1200 x 620 virtual canvas
const NODE_COORDINATES = [
  { x: 100, y: 120 }, // 01 Research
  { x: 420, y: 90 },  // 02 Prospecting
  { x: 760, y: 120 }, // 03 Quality Analysis
  { x: 1080, y: 190 },// 04 Outreach
  { x: 860, y: 390 }, // 05 Negotiation
  { x: 500, y: 440 }, // 06 Placement
  { x: 150, y: 490 }, // 07 Authority
];

export const CampaignFlowVisualizer: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const [hoveredStageIndex, setHoveredStageIndex] = useState<number | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Measure scroll progress through the campaign flow container
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(motionQuery.matches);
    const handleMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener('change', handleMotionChange);

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    let animationFrameId: number;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Start when container top enters lower 80% of window, finish when bottom leaves top 20%
      const totalDistance = rect.height + windowHeight * 0.6;
      const currentPassed = windowHeight * 0.8 - rect.top;
      const rawProgress = currentPassed / totalDistance;
      const clamped = Math.max(0, Math.min(1, rawProgress));

      setScrollProgress(clamped);

      // Map progress smoothly across the 7 stages (0 to 6)
      const stageIdx = Math.min(6, Math.floor(clamped * 7.4));
      setActiveStageIndex(stageIdx);
    };

    const onScrollThrottled = () => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScrollThrottled, { passive: true });
    handleScroll();

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('scroll', onScrollThrottled);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // SVG Cubic Bezier Spline connecting all 7 nodes naturally
  const svgCurvePath =
    'M 100 120 C 230 100, 310 90, 420 90 C 560 90, 640 105, 760 120 C 900 135, 1020 120, 1080 190 C 1140 260, 1000 350, 860 390 C 720 430, 620 430, 500 440 C 370 450, 240 450, 150 490';

  const effectiveActive = hoveredStageIndex !== null ? hoveredStageIndex : activeStageIndex;

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-3xl bg-gradient-to-b from-[#0A1020]/90 via-[#070B14] to-[#0A1020]/90 border border-white/10 p-6 sm:p-10 shadow-2xl overflow-hidden mb-20"
      id="campaign-flow-canvas"
    >
      {/* 3 PARALLAX DEPTH LAYERS */}
      {/* Layer 1: Very faint background coordinate grid */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"
        style={{
          transform: !prefersReducedMotion ? `translateY(${(scrollProgress - 0.5) * -20}px)` : 'none',
          transition: 'transform 0.1s ease-out',
        }}
      />

      {/* Layer 2: Slow-moving blurred cyan/purple ambient glow halos */}
      <div
        className="absolute w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -top-20 -left-20"
        style={{
          transform: !prefersReducedMotion
            ? `translate(${scrollProgress * 40}px, ${scrollProgress * 25}px)`
            : 'none',
        }}
      />
      <div
        className="absolute w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[140px] pointer-events-none -bottom-20 -right-20"
        style={{
          transform: !prefersReducedMotion
            ? `translate(${(1 - scrollProgress) * -40}px, ${(1 - scrollProgress) * -25}px)`
            : 'none',
        }}
      />

      {/* Layer 3: Header within the flow canvas */}
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-8 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Campaign Engine
          </div>
          <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white">
            SEO Outreach Campaign Flow
          </h3>
        </div>

        {/* Live Stage Progress Indicator */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-slate-400">Current Phase:</span>
          <span className="px-2.5 py-1 rounded-lg bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 font-bold">
            STAGE {CAMPAIGN_STAGES[effectiveActive].number} — {CAMPAIGN_STAGES[effectiveActive].title}
          </span>
        </div>
      </div>

      {/* DESKTOP / TABLET FLOW VISUALIZER (Large screens) */}
      <div className="hidden lg:block relative min-h-[640px] w-full select-none">
        {/* SVG Flowing Energy Path Canvas */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
          viewBox="0 0 1200 620"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Main Gradient */}
            <linearGradient id="flowLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.9" />
              <stop offset="35%" stopColor="#38BDF8" stopOpacity="0.8" />
              <stop offset="70%" stopColor="#6C63FF" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.95" />
            </linearGradient>

            {/* Glowing filter */}
            <filter id="pathGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            {/* Directional Arrow Marker */}
            <marker
              id="flowArrow"
              viewBox="0 0 10 10"
              refX="6"
              refY="5"
              markerWidth="4"
              markerHeight="4"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 7 5 L 0 8.5 z" fill="#00E5FF" />
            </marker>
          </defs>

          {/* Under-glow Path */}
          <path
            d={svgCurvePath}
            stroke="url(#flowLineGrad)"
            strokeWidth="8"
            strokeOpacity="0.25"
            strokeLinecap="round"
            filter="url(#pathGlow)"
          />

          {/* Core Energy Conduit Line with Dash Animation */}
          <path
            ref={pathRef}
            d={svgCurvePath}
            stroke="url(#flowLineGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={prefersReducedMotion ? 'none' : '8 12'}
            className={prefersReducedMotion ? '' : 'animate-flow-dash'}
          />

          {/* Node Anchors on Path */}
          {NODE_COORDINATES.map((coord, idx) => {
            const isActive = idx <= effectiveActive;
            const isCurrent = idx === effectiveActive;
            return (
              <g key={idx} className="transition-all duration-300">
                {/* Halo for active */}
                {isActive && (
                  <circle
                    cx={coord.x}
                    cy={coord.y}
                    r={isCurrent ? 24 : 16}
                    fill={isCurrent ? 'rgba(0, 229, 255, 0.25)' : 'rgba(108, 99, 255, 0.15)'}
                    className={isCurrent && !prefersReducedMotion ? 'animate-ping' : ''}
                    style={{ animationDuration: '3s' }}
                  />
                )}
                {/* Solid Ring */}
                <circle
                  cx={coord.x}
                  cy={coord.y}
                  r={isCurrent ? 12 : 9}
                  fill="#070B14"
                  stroke={isCurrent ? '#00E5FF' : isActive ? '#6C63FF' : 'rgba(255, 255, 255, 0.2)'}
                  strokeWidth={isCurrent ? '3' : '2'}
                />
                {/* Center Core */}
                <circle
                  cx={coord.x}
                  cy={coord.y}
                  r={isCurrent ? 5 : 3.5}
                  fill={isCurrent ? '#FFFFFF' : isActive ? '#00E5FF' : 'rgba(255, 255, 255, 0.3)'}
                />
              </g>
            );
          })}
        </svg>

        {/* HIGH-END MULTI-COLOR FLUID SMOKE / CLOUD / LIQUID ENERGY ATTACHED TO MOVING ARROWS */}
        <FluidSmokeArrowCanvas
          hoveredStageIndex={hoveredStageIndex}
          activeStageIndex={activeStageIndex}
        />

        {/* 7 Interactive Stage Glass Cards mapped over coordinates */}
        {CAMPAIGN_STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const coord = NODE_COORDINATES[idx];
          const isActive = idx <= effectiveActive;
          const isCurrent = idx === effectiveActive;

          // Compute card offsets around coordinates
          // Row 1 (0, 1, 2, 3) sit below or above nodes; Row 2 (4, 5, 6) sit accordingly
          const cardPositions: Record<number, string> = {
            0: 'left-[1%] top-[8%]',
            1: 'left-[26%] top-[2%]',
            2: 'left-[53%] top-[8%]',
            3: 'left-[78%] top-[20%]',
            4: 'left-[60%] top-[56%]',
            5: 'left-[32%] top-[62%]',
            6: 'left-[3%] top-[68%]',
          };

          return (
            <div
              key={stage.number}
              onMouseEnter={() => setHoveredStageIndex(idx)}
              onMouseLeave={() => setHoveredStageIndex(null)}
              onClick={() => setActiveStageIndex(idx)}
              className={`absolute ${cardPositions[idx]} w-[240px] p-4 rounded-2xl transition-all duration-300 cursor-pointer z-10 ${
                isCurrent
                  ? 'bg-[#0A1020]/95 border-cyan-400/60 shadow-xl shadow-cyan-950/60 -translate-y-2 border'
                  : isActive
                  ? 'bg-[#070B14]/85 border-white/15 hover:border-cyan-400/40 hover:-translate-y-1 border shadow-md'
                  : 'bg-[#070B14]/60 border-white/5 opacity-60 hover:opacity-90 hover:border-white/20 border'
              }`}
            >
              {/* Card Header */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md ${
                    isCurrent
                      ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/30'
                      : 'bg-white/5 text-slate-400'
                  }`}
                >
                  {stage.number}
                </span>

                <div
                  className={`p-1.5 rounded-lg transition-colors ${
                    isCurrent
                      ? 'bg-gradient-to-r from-cyan-400 to-purple-500 text-[#070B14]'
                      : isActive
                      ? 'bg-cyan-500/10 text-cyan-300'
                      : 'bg-white/5 text-slate-500'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Title & Subtitle */}
              <h4
                className={`font-heading font-bold text-sm tracking-wide mb-0.5 transition-colors ${
                  isCurrent ? 'text-white' : isActive ? 'text-slate-200' : 'text-slate-400'
                }`}
              >
                {stage.title}
              </h4>
              <p className="text-[11px] text-cyan-400 font-medium mb-2 leading-tight">
                {stage.subtitle}
              </p>

              {/* Description */}
              <p className="text-xs text-slate-300 leading-relaxed mb-2.5">
                {stage.description}
              </p>

              {/* Deliverable Badge */}
              <div
                className={`pt-2 border-t text-[10px] flex items-center gap-1.5 ${
                  isCurrent
                    ? 'border-cyan-500/30 text-cyan-200'
                    : 'border-white/5 text-slate-400'
                }`}
              >
                <ChevronRight className="w-3 h-3 text-cyan-400 shrink-0" />
                <span className="truncate">{stage.deliverable}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* MOBILE / TABLET ADAPTIVE FLOW (Scroll-linked card flow) */}
      <div className="lg:hidden space-y-4 relative">
        {/* Continuous Mobile Vertical Energy Line */}
        <div className="absolute left-6 top-4 bottom-4 w-[3px] bg-gradient-to-b from-[#00E5FF] via-[#6C63FF] to-[#00E5FF] rounded-full opacity-60"></div>

        {CAMPAIGN_STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const isActive = idx <= effectiveActive;
          const isCurrent = idx === effectiveActive;

          return (
            <div
              key={stage.number}
              onClick={() => setActiveStageIndex(idx)}
              className={`relative pl-14 p-4 rounded-2xl transition-all duration-300 ${
                isCurrent
                  ? 'bg-[#0A1020] border border-cyan-400/50 shadow-lg shadow-cyan-950/40'
                  : 'bg-[#070B14]/80 border border-white/10'
              }`}
            >
              {/* Node Icon on vertical line */}
              <div
                className={`absolute left-3 top-5 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold font-mono transition-transform ${
                  isCurrent
                    ? 'bg-gradient-to-r from-cyan-400 to-purple-500 text-[#070B14] ring-4 ring-cyan-500/20 scale-110'
                    : isActive
                    ? 'bg-[#0A1020] border-2 border-cyan-400 text-cyan-300'
                    : 'bg-[#0A1020] border border-white/20 text-slate-500'
                }`}
              >
                {stage.number}
              </div>

              <div className="flex items-center justify-between gap-2 mb-1">
                <h4 className="font-heading font-bold text-sm text-white">
                  {stage.title}
                </h4>
                <Icon className="w-4 h-4 text-cyan-400" />
              </div>

              <p className="text-xs text-cyan-300 font-medium mb-1">{stage.subtitle}</p>
              <p className="text-xs text-slate-300 leading-relaxed mb-2">{stage.description}</p>
              <p className="text-[11px] text-slate-400 font-mono">✓ {stage.deliverable}</p>
            </div>
          );
        })}
      </div>

      {/* Visual Conduit connecting the Flow into the Portfolio Cards */}
      <div className="relative mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></div>
          <span className="text-slate-300 font-medium">
            Continuous Campaign Lifecycle: Verified Authority Output
          </span>
        </div>

        <div className="flex items-center gap-2 text-cyan-400 font-semibold">
          <span>Flowing into Selected Case Studies</span>
          <ArrowRight className="w-4 h-4 animate-bounce-x" />
        </div>
      </div>
    </div>
  );
};
