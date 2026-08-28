import React from 'react';
import { ShieldCheck, Target, Sparkles, Award, Globe2 } from 'lucide-react';
import { BRAND_CONFIG } from '../data/content';

export const TrustStats: React.FC = () => {
  const stats = [
    {
      value: BRAND_CONFIG.stats.experienceYears,
      label: 'Years Experience',
      sublabel: 'Dedicated SEO Outreach',
      icon: Award,
    },
    {
      value: BRAND_CONFIG.stats.campaignsCount,
      label: 'Campaigns Managed',
      sublabel: 'Across Diverse Verticals',
      icon: Target,
    },
    {
      value: BRAND_CONFIG.stats.placementsCount,
      label: 'Placements Secured',
      sublabel: 'Live Indexed URLs',
      icon: ShieldCheck,
    },
    {
      value: BRAND_CONFIG.stats.markets,
      label: 'Client Markets',
      sublabel: 'US, UK, CA, AU & EU',
      icon: Globe2,
    },
  ];

  return (
    <section id="trust-stats" className="relative py-12 bg-[#0A1020]/60 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center sm:items-start p-5 rounded-2xl bg-[#070B14]/70 border border-white/8 hover:border-cyan-400/30 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-cyan-400 group-hover:text-[#00E5FF] group-hover:bg-cyan-500/10 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                    {item.value}
                  </span>
                </div>
                <div className="text-sm font-semibold text-slate-200 mt-1">
                  {item.label}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  {item.sublabel}
                </div>
              </div>
            );
          })}
        </div>

        {/* Short Statement */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-center gap-2.5 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Core Philosophy
          </div>
          <p className="text-sm text-slate-300 font-medium">
            Focused on relevant, quality-driven outreach rather than random backlink volume.
          </p>
        </div>
      </div>
    </section>
  );
};
