import React from 'react';

interface AbstractNodeVisualProps {
  theme: 'saas' | 'finance' | 'tech' | 'multi';
}

export const AbstractNodeVisual: React.FC<AbstractNodeVisualProps> = ({ theme }) => {
  if (theme === 'saas') {
    // Hub-and-spoke Software Authority Architecture
    return (
      <div className="relative w-full h-40 rounded-2xl overflow-hidden bg-[#050811] border border-white/5 flex items-center justify-center group-hover:border-cyan-500/30 transition-colors duration-300 select-none pointer-events-none">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        
        {/* Ambient glow */}
        <div className="absolute w-28 h-28 rounded-full bg-cyan-500/10 blur-2xl group-hover:bg-cyan-500/20 transition-all duration-500"></div>

        <svg className="relative z-10 w-full h-full p-4" viewBox="0 0 320 130" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Connection Lines */}
          <path d="M160 65 L60 35" stroke="rgba(0, 229, 255, 0.35)" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M160 65 L60 95" stroke="rgba(108, 99, 255, 0.35)" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M160 65 L260 35" stroke="rgba(0, 229, 255, 0.35)" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M160 65 L260 95" stroke="rgba(108, 99, 255, 0.35)" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M60 35 L260 35" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
          <path d="M60 95 L260 95" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

          {/* Central Client Hub Node */}
          <circle cx="160" cy="65" r="18" fill="#0A1020" stroke="#00E5FF" strokeWidth="2" />
          <circle cx="160" cy="65" r="8" fill="#00E5FF" fillOpacity="0.8" className="animate-pulse" />
          <text x="160" y="93" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace" letterSpacing="0.5">AUTHORITY HUB</text>

          {/* Node 1: SaaS Blog */}
          <circle cx="60" cy="35" r="11" fill="#0A1020" stroke="rgba(0, 229, 255, 0.6)" strokeWidth="1.5" />
          <circle cx="60" cy="35" r="4" fill="#00E5FF" />
          <text x="60" y="20" textAnchor="middle" fill="#64748B" fontSize="7.5" fontFamily="monospace">TECH REVIEW</text>

          {/* Node 2: Dev Hub */}
          <circle cx="60" cy="95" r="11" fill="#0A1020" stroke="rgba(108, 99, 255, 0.6)" strokeWidth="1.5" />
          <circle cx="60" cy="95" r="4" fill="#6C63FF" />
          <text x="60" y="117" textAnchor="middle" fill="#64748B" fontSize="7.5" fontFamily="monospace">DEV PORTAL</text>

          {/* Node 3: Workflow Guide */}
          <circle cx="260" cy="35" r="11" fill="#0A1020" stroke="rgba(0, 229, 255, 0.6)" strokeWidth="1.5" />
          <circle cx="260" cy="35" r="4" fill="#00E5FF" />
          <text x="260" y="20" textAnchor="middle" fill="#64748B" fontSize="7.5" fontFamily="monospace">WORKFLOW HUB</text>

          {/* Node 4: Product Roundup */}
          <circle cx="260" cy="95" r="11" fill="#0A1020" stroke="rgba(108, 99, 255, 0.6)" strokeWidth="1.5" />
          <circle cx="260" cy="95" r="4" fill="#6C63FF" />
          <text x="260" y="117" textAnchor="middle" fill="#64748B" fontSize="7.5" fontFamily="monospace">SAAS ROUNDUP</text>

          {/* Flow Indicator Badges */}
          <rect x="100" y="44" width="28" height="12" rx="4" fill="#00E5FF15" stroke="#00E5FF30" strokeWidth="0.8" />
          <text x="114" y="52.5" textAnchor="middle" fill="#00E5FF" fontSize="6.5" fontFamily="sans-serif" fontWeight="bold">DR 78</text>

          <rect x="192" y="44" width="28" height="12" rx="4" fill="#00E5FF15" stroke="#00E5FF30" strokeWidth="0.8" />
          <text x="206" y="52.5" textAnchor="middle" fill="#00E5FF" fontSize="6.5" fontFamily="sans-serif" fontWeight="bold">DR 82</text>
        </svg>
      </div>
    );
  }

  if (theme === 'finance') {
    // High-Trust Editorial Financial Gateway Matrix
    return (
      <div className="relative w-full h-40 rounded-2xl overflow-hidden bg-[#050811] border border-white/5 flex items-center justify-center group-hover:border-indigo-500/30 transition-colors duration-300 select-none pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        <div className="absolute w-28 h-28 rounded-full bg-indigo-500/10 blur-2xl group-hover:bg-indigo-500/20 transition-all duration-500"></div>

        <svg className="relative z-10 w-full h-full p-4" viewBox="0 0 320 130" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Trust Tier Concentric Arcs */}
          <circle cx="160" cy="65" r="52" stroke="rgba(108, 99, 255, 0.15)" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="160" cy="65" r="34" stroke="rgba(0, 229, 255, 0.2)" strokeWidth="1" />

          {/* Radial vectors */}
          <line x1="160" y1="65" x2="70" y2="40" stroke="rgba(108, 99, 255, 0.4)" strokeWidth="1.2" />
          <line x1="160" y1="65" x2="85" y2="100" stroke="rgba(0, 229, 255, 0.4)" strokeWidth="1.2" />
          <line x1="160" y1="65" x2="250" y2="40" stroke="rgba(108, 99, 255, 0.4)" strokeWidth="1.2" />
          <line x1="160" y1="65" x2="235" y2="100" stroke="rgba(0, 229, 255, 0.4)" strokeWidth="1.2" />

          {/* Center Trust Anchor */}
          <polygon points="160,48 174,75 146,75" fill="#0A1020" stroke="#6C63FF" strokeWidth="2" />
          <circle cx="160" cy="65" r="4" fill="#6C63FF" />
          <text x="160" y="92" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace" letterSpacing="0.5">YMYL TRUST CORE</text>

          {/* Publisher Verticals */}
          <circle cx="70" cy="40" r="10" fill="#0A1020" stroke="#6C63FF" strokeWidth="1.5" />
          <text x="70" y="24" textAnchor="middle" fill="#64748B" fontSize="7" fontFamily="monospace">FINTECH</text>

          <circle cx="85" cy="100" r="10" fill="#0A1020" stroke="#00E5FF" strokeWidth="1.5" />
          <text x="85" y="119" textAnchor="middle" fill="#64748B" fontSize="7" fontFamily="monospace">BANKING</text>

          <circle cx="250" cy="40" r="10" fill="#0A1020" stroke="#6C63FF" strokeWidth="1.5" />
          <text x="250" y="24" textAnchor="middle" fill="#64748B" fontSize="7" fontFamily="monospace">COMMERCIAL</text>

          <circle cx="235" cy="100" r="10" fill="#0A1020" stroke="#00E5FF" strokeWidth="1.5" />
          <text x="235" y="119" textAnchor="middle" fill="#64748B" fontSize="7" fontFamily="monospace">VENTURE</text>

          {/* Vetting Shield Badge */}
          <rect x="138" y="20" width="44" height="14" rx="4" fill="#6C63FF15" stroke="#6C63FF30" strokeWidth="0.8" />
          <text x="160" y="30" textAnchor="middle" fill="#A5B4FC" fontSize="6.5" fontFamily="sans-serif" fontWeight="bold">VERIFIED DR 80+</text>
        </svg>
      </div>
    );
  }

  if (theme === 'tech') {
    // Multi-Point Indexing & Pipeline Flow Constellation
    return (
      <div className="relative w-full h-40 rounded-2xl overflow-hidden bg-[#050811] border border-white/5 flex items-center justify-center group-hover:border-cyan-500/30 transition-colors duration-300 select-none pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        <div className="absolute w-28 h-28 rounded-full bg-cyan-500/10 blur-2xl group-hover:bg-cyan-500/20 transition-all duration-500"></div>

        <svg className="relative z-10 w-full h-full p-4" viewBox="0 0 320 130" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Horizontal Pipeline Steps */}
          <path d="M40 65 L100 65 L160 65 L220 65 L280 65" stroke="rgba(0, 229, 255, 0.25)" strokeWidth="2" strokeDasharray="4 4" />

          {/* Step 1: Prospecting */}
          <circle cx="50" cy="65" r="12" fill="#0A1020" stroke="#00E5FF" strokeWidth="1.5" />
          <circle cx="50" cy="65" r="4" fill="#00E5FF" />
          <text x="50" y="44" textAnchor="middle" fill="#00E5FF" fontSize="7" fontFamily="monospace" fontWeight="bold">01 PROSPECT</text>
          <text x="50" y="90" textAnchor="middle" fill="#64748B" fontSize="6.5" fontFamily="sans-serif">250+ Target</text>

          {/* Step 2: Quality Vetting */}
          <circle cx="120" cy="65" r="12" fill="#0A1020" stroke="#6C63FF" strokeWidth="1.5" />
          <circle cx="120" cy="65" r="4" fill="#6C63FF" />
          <text x="120" y="44" textAnchor="middle" fill="#A5B4FC" fontSize="7" fontFamily="monospace" fontWeight="bold">02 AUDIT</text>
          <text x="120" y="90" textAnchor="middle" fill="#64748B" fontSize="6.5" fontFamily="sans-serif">Traffic & Spam</text>

          {/* Step 3: Direct Negotiation */}
          <circle cx="190" cy="65" r="12" fill="#0A1020" stroke="#00E5FF" strokeWidth="1.5" />
          <circle cx="190" cy="65" r="4" fill="#00E5FF" />
          <text x="190" y="44" textAnchor="middle" fill="#00E5FF" fontSize="7" fontFamily="monospace" fontWeight="bold">03 NEGOTIATE</text>
          <text x="190" y="90" textAnchor="middle" fill="#64748B" fontSize="6.5" fontFamily="sans-serif">Do-Follow SLA</text>

          {/* Step 4: Live Placement */}
          <circle cx="265" cy="65" r="14" fill="#0A1020" stroke="#00E5FF" strokeWidth="2" />
          <circle cx="265" cy="65" r="6" fill="#00E5FF" className="animate-pulse" />
          <text x="265" y="44" textAnchor="middle" fill="#38BDF8" fontSize="7" fontFamily="monospace" fontWeight="bold">04 LIVE</text>
          <text x="265" y="92" textAnchor="middle" fill="#94A3B8" fontSize="6.5" fontFamily="sans-serif" fontWeight="bold">INDEXED</text>
        </svg>
      </div>
    );
  }

  // theme === 'multi': Multi-Niche Global Mesh Network
  return (
    <div className="relative w-full h-40 rounded-2xl overflow-hidden bg-[#050811] border border-white/5 flex items-center justify-center group-hover:border-purple-500/30 transition-colors duration-300 select-none pointer-events-none">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      <div className="absolute w-28 h-28 rounded-full bg-purple-500/10 blur-2xl group-hover:bg-purple-500/20 transition-all duration-500"></div>

      <svg className="relative z-10 w-full h-full p-4" viewBox="0 0 320 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Diamond / Mesh Geometry */}
        <polygon points="160,20 250,65 160,110 70,65" stroke="rgba(108, 99, 255, 0.25)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="70" y1="65" x2="250" y2="65" stroke="rgba(0, 229, 255, 0.2)" strokeWidth="1" />
        <line x1="160" y1="20" x2="160" y2="110" stroke="rgba(0, 229, 255, 0.2)" strokeWidth="1" />

        {/* Central Orchestrator */}
        <circle cx="160" cy="65" r="16" fill="#0A1020" stroke="#00E5FF" strokeWidth="1.8" />
        <circle cx="160" cy="65" r="6" fill="#6C63FF" />
        <text x="160" y="92" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontFamily="monospace">CROSS-NICHE MESH</text>

        {/* Niche Nodes */}
        <circle cx="160" cy="20" r="9" fill="#0A1020" stroke="#6C63FF" strokeWidth="1.5" />
        <text x="160" y="11" textAnchor="middle" fill="#64748B" fontSize="6.5" fontFamily="monospace">MARKETING</text>

        <circle cx="250" cy="65" r="9" fill="#0A1020" stroke="#00E5FF" strokeWidth="1.5" />
        <text x="285" y="68" textAnchor="middle" fill="#64748B" fontSize="6.5" fontFamily="monospace">LIFESTYLE</text>

        <circle cx="160" cy="110" r="9" fill="#0A1020" stroke="#6C63FF" strokeWidth="1.5" />
        <text x="160" y="125" textAnchor="middle" fill="#64748B" fontSize="6.5" fontFamily="monospace">SERVICES</text>

        <circle cx="70" cy="65" r="9" fill="#0A1020" stroke="#00E5FF" strokeWidth="1.5" />
        <text x="35" y="68" textAnchor="middle" fill="#64748B" fontSize="6.5" fontFamily="monospace">ECOMMERCE</text>
      </svg>
    </div>
  );
};
