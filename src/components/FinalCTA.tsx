import React from 'react';
import { ArrowUpRight, FolderKanban, Sparkles } from 'lucide-react';
import { BRAND_CONFIG } from '../data/content';
import { FlowingEnergyBackground } from './FlowingEnergyBackground';

export const FinalCTA: React.FC = () => {
  return (
    <section className="relative py-24 sm:py-32 bg-[#0A1020] border-t border-white/10 overflow-hidden">
      {/* Signature Multi-Color Flowing Energy & Moving Arrow Background */}
      <FlowingEnergyBackground preset="default" intensity="medium" speed="slow" opacity="subtle" />

      {/* Background glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#00E5FF]/15 to-[#6C63FF]/15 rounded-full blur-[140px]"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#070B14] border border-cyan-500/20 text-[#00E5FF] text-xs font-semibold tracking-wider uppercase mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          Start Your Next Campaign
        </div>

        <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-6">
          Ready to Build Stronger Search Authority?
        </h2>

        <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10">
          Let’s discuss your link-building goals and find the right outreach strategy for your website.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={BRAND_CONFIG.fiverrUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="final-cta-fiverr"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#6C63FF] text-[#070B14] font-semibold text-sm hover:text-black shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 hover:-translate-y-0.5"
          >
            <span>Hire Me on Fiverr</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href="#portfolio"
            id="final-cta-portfolio"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#070B14] hover:bg-[#111A33] text-slate-200 hover:text-white border border-white/15 hover:border-cyan-400/40 font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
          >
            <FolderKanban className="w-4 h-4 text-cyan-400" />
            <span>View Portfolio</span>
          </a>
        </div>
      </div>
    </section>
  );
};
