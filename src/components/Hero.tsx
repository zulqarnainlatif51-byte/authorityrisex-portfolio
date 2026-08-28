import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Globe,
  Shield,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { BRAND_CONFIG } from '../data/content';
import { PortraitImage } from './PortraitImage';
import { HeroNetworkFlow } from './HeroNetworkFlow';
import { FlowingEnergyBackground } from './FlowingEnergyBackground';

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [isDesktop, setIsDesktop] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger staggered entrance animation
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 50);

    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkDesktop);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isDesktop || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePos({ x, y });
  };

  return (
    <section
      ref={heroRef}
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-[92vh] pt-32 pb-20 md:pt-40 md:pb-28 flex items-center overflow-hidden bg-[#070B14]"
    >
      {/* Dynamic Flowing Energy Network & Multi-Color Smoke Plumes */}
      <HeroNetworkFlow mousePos={mousePos} isDesktop={isDesktop} />
      <FlowingEnergyBackground preset="hero" intensity="strong" speed="medium" opacity="medium" />

      {/* Layer 1: Ambient Background Halos & Subtle Coordinate Grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        {/* Top-left Cyan Ambient Glow */}
        <div className="absolute -top-40 -left-40 w-[450px] h-[450px] bg-[#00E5FF]/12 rounded-full blur-[140px]" />
        {/* Center-right Purple Ambient Glow */}
        <div className="absolute top-1/4 right-0 w-[550px] h-[550px] bg-[#6C63FF]/12 rounded-full blur-[150px]" />
        {/* Bottom subtle ambient cyan light */}
        <div className="absolute -bottom-20 left-1/3 w-[400px] h-[400px] bg-cyan-500/8 rounded-full blur-[120px]" />

        {/* Faint technical coordinate grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_70%,transparent_100%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Staggered Fade-In Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col text-left">
            {/* Step 1: Eyebrow Badge */}
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A1020]/90 backdrop-blur-md border border-cyan-500/25 text-[#00E5FF] text-xs font-semibold tracking-wider uppercase w-fit mb-6 shadow-sm transition-all duration-700 ease-out ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>SEO OUTREACH • LINK BUILDING • DIGITAL PR</span>
            </div>

            {/* Step 2: Main Headline with subtle gradient highlight */}
            <h1
              className={`font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1] mb-6 transition-all duration-700 delay-100 ease-out ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              Build Authority.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] via-cyan-200 to-[#6C63FF]">
                Earn Better Rankings.
              </span>
            </h1>

            {/* Step 3: Supporting Paragraphs */}
            <div
              className={`transition-all duration-700 delay-200 ease-out ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <p className="text-lg sm:text-xl text-slate-200 font-medium leading-relaxed mb-4 max-w-2xl">
                Strategic SEO outreach and high-quality link building that connects businesses with relevant publishers and authority websites.
              </p>

              <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-8 max-w-xl">
                Helping brands build stronger search authority through targeted outreach, vetted publisher relationships, and permanent editorial placements.
              </p>
            </div>

            {/* Step 4: High-Conversion CTA Buttons */}
            <div
              className={`flex flex-wrap items-center gap-4 mb-10 transition-all duration-700 delay-300 ease-out ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <a
                href="#portfolio"
                id="hero-view-work-btn"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#6C63FF] text-[#070B14] font-semibold text-sm hover:text-black shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>View Campaign Flow & Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={BRAND_CONFIG.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-fiverr-btn"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0A1020] hover:bg-[#111A33] text-slate-200 hover:text-white border border-white/15 hover:border-cyan-400/50 font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 shadow-md"
              >
                <span>Hire Me on Fiverr</span>
                <ArrowUpRight className="w-4 h-4 text-cyan-400" />
              </a>
            </div>

            {/* Step 5: Trust Statistics & Credentials */}
            <div
              className={`flex flex-wrap items-center gap-3 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-400 font-medium transition-all duration-700 delay-400 ease-out ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <div className="flex items-center gap-1.5 text-slate-300">
                <Shield className="w-4 h-4 text-[#00E5FF]" />
                <span>3+ Years Experience</span>
              </div>
              <span className="text-white/20">•</span>
              <div className="flex items-center gap-1.5 text-slate-300">
                <CheckCircle className="w-4 h-4 text-[#6C63FF]" />
                <span>1,000+ Campaigns</span>
              </div>
              <span className="text-white/20">•</span>
              <div className="flex items-center gap-1.5 text-slate-300">
                <TrendingUp className="w-4 h-4 text-[#00E5FF]" />
                <span>2,000+ Placements</span>
              </div>
            </div>
          </div>

          {/* Right Column: Protected Zulqarnain Latif Portrait with Enhanced Surrounding Atmosphere */}
          <div
            className={`lg:col-span-5 flex justify-center lg:justify-end relative transition-all duration-1000 delay-200 ease-out ${
              isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <div className="relative">
              {/* Outer Subtle Frame Glow & Decorative Orbit Lights */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-500/20 via-purple-500/15 to-transparent rounded-[32px] blur-2xl pointer-events-none opacity-80" />

              {/* Tiny decorative corner particle sparkles */}
              <div className="absolute -top-3 -left-3 w-2 h-2 rounded-full bg-cyan-400 animate-pulse pointer-events-none" />
              <div className="absolute -bottom-3 -right-3 w-2 h-2 rounded-full bg-purple-400 animate-pulse pointer-events-none" />

              {/* EXACT ORIGINAL PORTRAIT PHOTO (Protected, untouched, crystal clear) */}
              <PortraitImage size="hero" showBadge={true} />

              {/* Floating Glass Card 1: 2,000+ Placements (Top Right) */}
              <div
                id="floating-card-placements"
                className="absolute -top-4 -right-4 sm:-right-8 p-3.5 rounded-2xl bg-[#0A1020]/90 backdrop-blur-xl border border-cyan-400/30 shadow-xl shadow-cyan-950/40 flex items-center gap-3 animate-float-slow hover:border-cyan-400/60 transition-colors cursor-default z-20"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-heading font-bold text-lg text-white leading-tight">
                    2,000+
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium">
                    Placements Secured
                  </div>
                </div>
              </div>

              {/* Floating Glass Card 2: 3+ Years Experience (Bottom Left) */}
              <div
                id="floating-card-experience"
                className="absolute -bottom-5 -left-4 sm:-left-8 p-3.5 rounded-2xl bg-[#0A1020]/90 backdrop-blur-xl border border-indigo-400/30 shadow-xl shadow-indigo-950/40 flex items-center gap-3 animate-float-slow-reverse hover:border-indigo-400/60 transition-colors cursor-default z-20"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-300">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-heading font-bold text-lg text-white leading-tight">
                    3+ Years
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium">
                    Specialist Experience
                  </div>
                </div>
              </div>

              {/* Floating Glass Card 3: Global Outreach (Mid-Left) */}
              <div
                id="floating-card-global"
                className="hidden sm:flex absolute top-1/2 -translate-y-1/2 -left-12 p-3 rounded-2xl bg-[#0A1020]/90 backdrop-blur-xl border border-white/15 shadow-xl flex-col items-center gap-1.5 hover:border-cyan-400/40 transition-colors cursor-default z-20 animate-float-slow"
              >
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-300">
                  <Globe className="w-4 h-4" />
                </div>
                <span className="font-heading font-semibold text-xs text-white">
                  Global
                </span>
                <span className="text-[10px] text-slate-400 -mt-1">
                  Outreach
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
