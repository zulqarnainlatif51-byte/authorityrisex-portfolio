import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Globe,
  Briefcase,
  Calendar,
  Layers,
  FileText,
  Link2,
  Mail,
  Cpu,
  Compass,
  BarChart3,
  Handshake,
  Tag,
  ArrowDown,
  Building2,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  EXPERTISE_CARDS,
  NICHES_LIST,
  GLOBAL_MARKETS_TAGS,
  TIMELINE_DATA,
} from '../data/content';
import { PortraitImage } from './PortraitImage';
import { FlowingEnergyBackground } from './FlowingEnergyBackground';

// Map icon string names to Lucide icons
const iconMap: Record<string, React.ElementType> = {
  FileText,
  Link2,
  Mail,
  Cpu,
  Compass,
  BarChart3,
  Handshake,
  Layers,
};

export const About: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 sm:py-32 bg-[#070B14] overflow-hidden"
    >
      {/* Signature Multi-Color Flowing Energy & Moving Arrow Background */}
      <FlowingEnergyBackground
        preset="about"
        intensity="subtle"
        speed="slow"
        opacity="faint"
      />

      {/* Subtle Ambient Radial Glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#00E5FF]/5 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-[#6C63FF]/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ================================================== */}
        {/* 1. SECTION TITLE & SUBTITLE */}
        {/* ================================================== */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A1020]/90 border border-cyan-500/30 text-[#00E5FF] text-xs font-semibold tracking-wider uppercase mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Specialist Background
          </div>

          <h2
            className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-5 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Experience That Builds Authority
          </h2>

          <p
            className={`text-base sm:text-lg text-slate-300 leading-relaxed transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            3+ years of hands-on experience in SEO outreach, guest posting, blogger outreach and link building.
          </p>
        </div>

        {/* ================================================== */}
        {/* 2. CORE PROFILE & BIO CARD WITH STATS */}
        {/* ================================================== */}
        <div className="mb-16 p-8 sm:p-10 rounded-3xl bg-[#0A1020]/75 backdrop-blur-2xl border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Subtle multi-color gradient ambient line at the top */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-indigo-500"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            {/* Left: Portrait & Credibility Badge */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative group">
                {/* Portrait Photo */}
                <PortraitImage size="about" showBadge={false} />

                {/* Direct Oversight Badge */}
                <div className="mt-4 flex items-center justify-center gap-2 p-3 rounded-xl bg-[#070B14] border border-white/10 text-center w-full">
                  <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="text-xs text-slate-300 font-medium">
                    Direct Specialist Oversight on Every Campaign
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Bio Copy & Verified Stats */}
            <div className="lg:col-span-7 flex flex-col text-left">
              <div className="mb-2 flex items-center gap-2">
                <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-lg bg-cyan-400/10 border border-cyan-400/20 text-cyan-300">
                  ZULQARNAIN LATIF
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  SEO Outreach Specialist
                </span>
              </div>

              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-4">
                Dedicated to High-Standard Publisher Outreach
              </h3>

              {/* Exact user requested professional copy */}
              <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                <p>
                  I'm an SEO Outreach Specialist focused on building relevant publisher relationships and securing quality link placements for businesses, agencies and SEO teams.
                </p>
                <p>
                  My work combines publisher prospecting, website quality analysis, personalized outreach, negotiation and campaign management to help clients build stronger search authority.
                </p>
              </div>

              {/* Three Verified Stats Blocks */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-white/8">
                <div className="p-3 sm:p-4 rounded-xl bg-[#070B14]/80 border border-white/5 text-center">
                  <div className="font-heading font-bold text-lg sm:text-2xl text-white">
                    3+ Years Experience
                  </div>
                  <div className="text-[11px] sm:text-xs text-cyan-400 font-medium mt-0.5">
                    Hands-On Focus
                  </div>
                </div>

                <div className="p-3 sm:p-4 rounded-xl bg-[#070B14]/80 border border-white/5 text-center">
                  <div className="font-heading font-bold text-lg sm:text-2xl text-white">
                    1,000+ Campaigns
                  </div>
                  <div className="text-[11px] sm:text-xs text-indigo-400 font-medium mt-0.5">
                    Managed
                  </div>
                </div>

                <div className="p-3 sm:p-4 rounded-xl bg-[#070B14]/80 border border-white/5 text-center">
                  <div className="font-heading font-bold text-lg sm:text-2xl text-white">
                    2,000+ Placements
                  </div>
                  <div className="text-[11px] sm:text-xs text-emerald-400 font-medium mt-0.5">
                    Secured
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================== */}
        {/* 3. EXPERIENCE TIMELINE (INTERACTIVE VERTICAL) */}
        {/* ================================================== */}
        <div className="mb-20">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-[#0A1020] border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl text-white">
                Experience Timeline
              </h3>
              <p className="text-xs text-slate-400">
                Continuous active specialist track record in agency & publisher outreach
              </p>
            </div>
          </div>

          {/* Vertical Interactive Timeline Container */}
          <div className="relative pl-6 sm:pl-10">
            {/* Animated Luminous Vertical Line */}
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#00E5FF] via-[#6C63FF] to-[#D946EF]/30"
            >
              {/* Traveling luminous energy pulse along the vertical track */}
              <div
                className={`absolute -left-[3px] w-2 h-20 bg-gradient-to-b from-transparent via-[#00E5FF] to-transparent rounded-full blur-[1px] ${
                  isVisible ? 'animate-[flowDown_3.5s_ease-in-out_infinite]' : ''
                }`}
              ></div>

              {/* Traveling Arrow Indicator */}
              <div
                className={`absolute -left-[7px] w-4 h-4 rounded-full bg-[#070B14] border border-cyan-400 flex items-center justify-center text-cyan-300 shadow-[0_0_12px_rgba(0,229,255,0.8)] ${
                  isVisible ? 'animate-[arrowGlide_4s_ease-in-out_infinite]' : ''
                }`}
              >
                <ArrowDown className="w-2.5 h-2.5" />
              </div>
            </div>

            {/* Milestone Node Card */}
            {TIMELINE_DATA.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* Timeline Node Point (Left Indicator) */}
                <div className="absolute -left-[30px] sm:-left-[46px] top-6 w-5 h-5 rounded-full bg-[#070B14] border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_16px_rgba(0,229,255,0.6)] group-hover:scale-125 transition-all duration-300 z-10">
                  <div className="w-2 h-2 rounded-full bg-cyan-300 animate-ping opacity-75"></div>
                </div>

                {/* Glass Milestone Card */}
                <div className="p-6 sm:p-8 rounded-2xl bg-[#0A1020]/80 backdrop-blur-xl border border-white/10 group-hover:border-cyan-400/50 shadow-xl group-hover:shadow-2xl group-hover:shadow-cyan-950/40 transition-all duration-300">
                  {/* Top Row: Year Pill & Active Status */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-400/10 border border-cyan-400/25 text-cyan-300 font-mono text-xs font-bold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.period}</span>
                    </div>

                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span>Active Specialist</span>
                    </div>
                  </div>

                  {/* Role Title & Agency */}
                  <div className="mb-4">
                    <h4 className="font-heading font-bold text-xl sm:text-2xl text-white group-hover:text-cyan-300 transition-colors">
                      {item.role}
                    </h4>
                    <div className="flex items-center gap-2 text-sm text-slate-300 mt-1">
                      <Building2 className="w-4 h-4 text-indigo-400" />
                      <span className="font-semibold text-slate-200">{item.company}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Core Focus Tags */}
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Focus Areas</span>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {item.focus.map((tag, tagIdx) => (
                        <div
                          key={tagIdx}
                          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/[0.04] border border-white/8 hover:border-cyan-400/40 text-xs font-medium text-slate-200 hover:text-white transition-colors"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                          <span>{tag}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================================================== */}
        {/* 4. EXPERTISE (8 ELEGANT BADGES / CARDS) */}
        {/* ================================================== */}
        <div className="mb-20">
          <div className="text-left mb-8">
            <h3 className="font-heading font-bold text-2xl text-white mb-2">
              Core Expertise
            </h3>
            <p className="text-sm text-slate-400">
              Specialized execution capabilities spanning every phase of modern off-page SEO
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {EXPERTISE_CARDS.map((card, idx) => {
              const Icon = iconMap[card.iconName] || FileText;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#0A1020]/75 backdrop-blur-xl border border-white/8 hover:border-cyan-400/40 hover:-translate-y-1 shadow-lg hover:shadow-cyan-950/30 transition-all duration-300 group cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#070B14] border border-white/10 group-hover:border-cyan-400/50 flex items-center justify-center text-cyan-400 group-hover:text-[#00E5FF] group-hover:bg-cyan-500/10 transition-all mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-heading font-bold text-base text-white mb-1.5 group-hover:text-cyan-300 transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================================================== */}
        {/* 5. NICHE EXPERIENCE & GLOBAL MARKETS */}
        {/* ================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {/* Niche Experience Panel */}
          <div className="p-7 sm:p-8 rounded-3xl bg-[#0A1020]/75 backdrop-blur-xl border border-white/10 shadow-xl">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#070B14] border border-indigo-400/30 flex items-center justify-center text-indigo-400">
                <Tag className="w-4 h-4" />
              </div>
              <h3 className="font-heading font-bold text-xl text-white">
                Niche Experience
              </h3>
            </div>
            <p className="text-xs text-slate-400 mb-6">
              Vetted publisher networks and outreach experience across core commercial sectors:
            </p>

            <div className="flex flex-wrap gap-2.5">
              {NICHES_LIST.map((niche, idx) => (
                <div
                  key={idx}
                  className="px-3.5 py-2 rounded-xl bg-[#070B14] border border-white/8 hover:border-indigo-400/40 text-xs font-medium text-slate-200 hover:text-white transition-colors cursor-default"
                >
                  <span className="text-indigo-400 font-mono mr-1.5">•</span>
                  <span>{niche}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Global Markets Panel */}
          <div className="p-7 sm:p-8 rounded-3xl bg-[#0A1020]/75 backdrop-blur-xl border border-white/10 shadow-xl">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#070B14] border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                <Globe className="w-4 h-4" />
              </div>
              <h3 className="font-heading font-bold text-xl text-white">
                Global Markets
              </h3>
            </div>
            <p className="text-xs text-slate-400 mb-6">
              Active outreach across international English and localized global publisher markets:
            </p>

            <div className="flex flex-wrap gap-2.5">
              {GLOBAL_MARKETS_TAGS.map((market, idx) => (
                <div
                  key={idx}
                  className="px-3.5 py-2 rounded-xl bg-[#070B14] border border-white/8 hover:border-cyan-400/40 text-xs font-medium text-slate-200 hover:text-white transition-colors cursor-default"
                >
                  <span className="text-cyan-400 font-mono mr-1.5">#</span>
                  <span>{market}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================================================== */}
        {/* 6. CALL TO ACTION FOOTER */}
        {/* ================================================== */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#0A1020] via-[#0D152A] to-[#0A1020] border border-cyan-500/25 shadow-2xl text-center relative overflow-hidden">
          {/* Subtle glow behind CTA */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-3 relative z-10">
            Need a reliable SEO outreach partner?
          </h3>
          <p className="text-sm text-slate-300 max-w-xl mx-auto mb-8 relative z-10">
            Let's discuss your target domain criteria, niche guidelines, and link-building requirements.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 relative z-10">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#6C63FF] text-[#070B14] font-bold text-xs hover:text-black transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
            >
              <span>Let's Work Together</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={BRAND_CONFIG.fiverrUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer"
            >
              <span>Order via Fiverr</span>
              <ExternalLink className="w-4 h-4 text-cyan-400" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
