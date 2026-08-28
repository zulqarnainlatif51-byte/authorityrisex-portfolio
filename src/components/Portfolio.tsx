import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_DATA, BRAND_CONFIG } from '../data/content';
import { CaseStudy } from '../types';
import { PortfolioCard } from './PortfolioCard';
import { CaseStudyModal } from './CaseStudyModal';
import { CampaignFlowVisualizer } from './CampaignFlowVisualizer';
import { FlowingEnergyBackground } from './FlowingEnergyBackground';

interface PortfolioProps {
  onInquire: (title: string) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onInquire }) => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative py-24 sm:py-32 bg-[#0A1020]/90 border-t border-white/5 overflow-hidden"
    >
      {/* Signature Multi-Color Flowing Energy & Moving Arrow Background */}
      <FlowingEnergyBackground preset="portfolio" intensity="medium" speed="slow" opacity="subtle" />

      {/* Ambient background soft glow layers */}
      <div className="absolute top-1/6 left-1/12 w-[600px] h-[600px] bg-[#00E5FF]/5 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/12 w-[600px] h-[600px] bg-[#6C63FF]/5 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Staggered Fade Up & Line Draw */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          {/* Eyebrow Badge */}
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#070B14] border border-cyan-500/20 text-[#00E5FF] text-xs font-semibold tracking-wider uppercase mb-4 shadow-sm transition-all duration-700 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>End-to-End Outreach Architecture</span>
          </div>

          {/* Heading */}
          <h2
            className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-4 transition-all duration-700 delay-100 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            SEO Outreach Campaign Flow & Selected Work
          </h2>

          {/* Thin Glowing Line Drawing Itself */}
          <div className="flex justify-center mb-5">
            <div
              className={`h-[2px] w-36 sm:w-56 bg-gradient-to-r from-transparent via-cyan-400 to-transparent transition-all duration-1000 delay-200 ease-out origin-center ${
                isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
              }`}
            />
          </div>

          {/* Subtitle */}
          <p
            className={`text-base sm:text-lg text-slate-400 leading-relaxed transition-all duration-700 delay-300 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Experience how every campaign flows from deep market research through manual publisher discovery, multi-point vetting, and direct editor negotiation into permanent search authority.
          </p>
        </div>

        {/* SIGNATURE VISUAL CENTERPIECE: Connected 7-Stage Flowing Energy Path Canvas */}
        <CampaignFlowVisualizer />

        {/* Transitional Flow Conduit Heading toward Selected Campaigns */}
        <div className="relative mb-10 flex items-center justify-between gap-4 flex-wrap pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 animate-pulse"></div>
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
              Selected Campaign Portfolio
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            4 Core Strategic Verticals
          </span>
        </div>

        {/* 4 Interactive Case Study Cards Grid with Staggered Entrance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16">
          {PORTFOLIO_DATA.map((item, index) => (
            <div
              key={item.id}
              className={`transition-all duration-700 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: `${350 + index * 120}ms`,
              }}
            >
              <PortfolioCard
                item={item}
                index={index}
                onSelect={(selected) => setSelectedCaseStudy(selected)}
              />
            </div>
          ))}
        </div>

        {/* Flowing Energy Line leading seamlessly toward the CTA */}
        <div className="flex justify-center mb-8">
          <div className="h-10 w-[2px] bg-gradient-to-b from-cyan-400 via-purple-500 to-cyan-400 animate-pulse"></div>
        </div>

        {/* Strong High-Conversion CTA Banner */}
        <div
          className={`p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0A1020] via-[#070B14] to-[#0A1020] border border-cyan-500/20 shadow-2xl relative overflow-hidden transition-all duration-700 delay-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-cyan-500/10 via-purple-500/5 to-transparent rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2 block flex items-center justify-center md:justify-start gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                Ready to Build Stronger Search Authority?
              </span>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-2">
                Want a campaign like this?
              </h3>
              <p className="text-sm text-slate-300 max-w-xl">
                Let's discuss your niche, target domain metrics, and authority goals to build a tailored outreach strategy.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-end gap-3.5 shrink-0">
              <a
                href={BRAND_CONFIG.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="portfolio-fiverr-btn"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0A1020] hover:bg-[#111A33] text-slate-200 hover:text-white border border-white/15 hover:border-cyan-400/50 font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 shadow-lg"
              >
                <span>Hire Me on Fiverr</span>
                <ArrowUpRight className="w-4 h-4 text-cyan-400" />
              </a>

              <a
                href="#contact"
                id="portfolio-contact-btn"
                onClick={(e) => {
                  e.preventDefault();
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#6C63FF] text-[#070B14] hover:text-black font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-cyan-500/20"
              >
                <span>Inquire Directly</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Case Study Deep-Dive Modal */}
      <CaseStudyModal
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onInquire={onInquire}
      />
    </section>
  );
};
