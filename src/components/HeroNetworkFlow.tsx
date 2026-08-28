import React, { useState, useEffect, useRef } from 'react';

interface HeroNetworkFlowProps {
  mousePos: { x: number; y: number };
  isDesktop: boolean;
}

export const HeroNetworkFlow: React.FC<HeroNetworkFlowProps> = ({ mousePos, isDesktop }) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(motionQuery.matches);
    const handleMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener('change', handleMotionChange);

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // SVG Flow Paths traversing across a 1400 x 700 virtual canvas from left to right
  const path1 = 'M -60 180 C 220 90, 480 250, 780 150 C 1040 60, 1220 220, 1460 130';
  const path2 = 'M -60 380 C 240 480, 520 290, 840 420 C 1080 510, 1280 340, 1460 410';
  const path3 = 'M 40 540 C 320 380, 640 520, 960 310 C 1180 180, 1320 290, 1460 220';

  // Calculate subtle parallax offsets
  const parallaxX = isDesktop && !prefersReducedMotion ? (mousePos.x - 0.5) * 16 : 0;
  const parallaxY = isDesktop && !prefersReducedMotion ? (mousePos.y - 0.5) * 12 + scrollY * 0.08 : 0;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
      {/* Primary SVG Flowing Network Paths */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1400 700"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        style={{
          transform: `translate3d(${parallaxX}px, ${parallaxY}px, 0)`,
          transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <defs>
          {/* Subtle cyan-to-purple-to-cyan gradient */}
          <linearGradient id="heroGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.8" />
            <stop offset="35%" stopColor="#38BDF8" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#6C63FF" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id="heroGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6C63FF" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#00E5FF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#818CF8" stopOpacity="0.8" />
          </linearGradient>

          <linearGradient id="heroGrad3" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.5" />
            <stop offset="60%" stopColor="#6C63FF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.7" />
          </linearGradient>

          {/* Glow filter */}
          <filter id="heroGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Path 1: Upper Flow Wave */}
        <path
          d={path1}
          stroke="url(#heroGrad1)"
          strokeWidth="6"
          strokeOpacity="0.15"
          strokeLinecap="round"
          filter="url(#heroGlow)"
        />
        <path
          d={path1}
          stroke="url(#heroGrad1)"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeDasharray={prefersReducedMotion ? 'none' : '6 12'}
          className={prefersReducedMotion ? '' : 'animate-flow-dash'}
          opacity="0.75"
        />

        {/* Path 2: Mid-Lower Flow Wave */}
        <path
          d={path2}
          stroke="url(#heroGrad2)"
          strokeWidth="5"
          strokeOpacity="0.12"
          strokeLinecap="round"
          filter="url(#heroGlow)"
        />
        <path
          d={path2}
          stroke="url(#heroGrad2)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray={prefersReducedMotion ? 'none' : '8 14'}
          className={prefersReducedMotion ? '' : 'animate-flow-dash'}
          opacity="0.65"
        />

        {/* Path 3: Connecting Cross-Network Spline */}
        <path
          d={path3}
          stroke="url(#heroGrad3)"
          strokeWidth="4"
          strokeOpacity="0.1"
          strokeLinecap="round"
          filter="url(#heroGlow)"
        />
        <path
          d={path3}
          stroke="url(#heroGrad3)"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeDasharray={prefersReducedMotion ? 'none' : '5 10'}
          className={prefersReducedMotion ? '' : 'animate-flow-dash'}
          opacity="0.55"
        />

        {/* ANIMATED PARTICLES & ELEGANT DIRECTIONAL ARROWHEADS */}
        {!prefersReducedMotion && (
          <>
            {/* Path 1: White Glowing Particle */}
            <circle r="3.5" fill="#FFFFFF" filter="url(#heroGlow)">
              <animateMotion
                path={path1}
                dur="9s"
                repeatCount="indefinite"
                rotate="auto"
              />
            </circle>

            {/* Path 1: Cyan Particle */}
            <circle r="3" fill="#00E5FF" filter="url(#heroGlow)">
              <animateMotion
                path={path1}
                dur="9s"
                begin="3s"
                repeatCount="indefinite"
                rotate="auto"
              />
            </circle>

            {/* Path 1: Refined Micro-Arrowhead */}
            <g>
              <path d="M -4 -2.5 L 2.5 0 L -4 2.5 Z" fill="#00E5FF" filter="url(#heroGlow)" />
              <animateMotion
                path={path1}
                dur="8s"
                begin="1.5s"
                repeatCount="indefinite"
                rotate="auto"
              />
            </g>

            {/* Path 2: Purple Particle */}
            <circle r="3.5" fill="#818CF8" filter="url(#heroGlow)">
              <animateMotion
                path={path2}
                dur="10s"
                repeatCount="indefinite"
                rotate="auto"
              />
            </circle>

            {/* Path 2: White Particle */}
            <circle r="2.5" fill="#FFFFFF" filter="url(#heroGlow)">
              <animateMotion
                path={path2}
                dur="10s"
                begin="4.5s"
                repeatCount="indefinite"
                rotate="auto"
              />
            </circle>

            {/* Path 2: Refined Micro-Arrowhead */}
            <g>
              <path d="M -4 -2.5 L 2.5 0 L -4 2.5 Z" fill="#6C63FF" filter="url(#heroGlow)" />
              <animateMotion
                path={path2}
                dur="9s"
                begin="2.5s"
                repeatCount="indefinite"
                rotate="auto"
              />
            </g>

            {/* Path 3: Cyan Particle & Arrow */}
            <circle r="3" fill="#38BDF8" filter="url(#heroGlow)">
              <animateMotion
                path={path3}
                dur="11s"
                repeatCount="indefinite"
                rotate="auto"
              />
            </circle>
            <g>
              <path d="M -4 -2.5 L 2.5 0 L -4 2.5 Z" fill="#38BDF8" filter="url(#heroGlow)" />
              <animateMotion
                path={path3}
                dur="10s"
                begin="5s"
                repeatCount="indefinite"
                rotate="auto"
              />
            </g>
          </>
        )}

        {/* Strategic Network Harmonic Nodes (Abstract representation of Research -> Outreach -> Authority) */}
        {[
          { cx: 220, cy: 90, label: 'Research' },
          { cx: 780, cy: 150, label: 'Quality' },
          { cx: 1220, cy: 220, label: 'Outreach' },
          { cx: 520, cy: 290, label: 'Placement' },
          { cx: 960, cy: 310, label: 'Authority' },
        ].map((node, i) => (
          <g key={i} className="opacity-75">
            {/* Subtle Pulse Ring */}
            {!prefersReducedMotion && (
              <circle
                cx={node.cx}
                cy={node.cy}
                r="10"
                fill="none"
                stroke="#00E5FF"
                strokeWidth="0.75"
                strokeOpacity="0.4"
                className="animate-ping"
                style={{ animationDuration: `${3 + i * 0.8}s` }}
              />
            )}
            {/* Outer Anchor Ring */}
            <circle
              cx={node.cx}
              cy={node.cy}
              r="4.5"
              fill="#070B14"
              stroke={i % 2 === 0 ? '#00E5FF' : '#6C63FF'}
              strokeWidth="1.5"
            />
            {/* Core Glow Center */}
            <circle
              cx={node.cx}
              cy={node.cy}
              r="2"
              fill="#FFFFFF"
            />
          </g>
        ))}
      </svg>
    </div>
  );
};
