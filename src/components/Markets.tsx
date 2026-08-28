import React from 'react';
import { Globe, Sparkles, MapPin } from 'lucide-react';
import { MARKETS_DATA } from '../data/content';
import { FlowingEnergyBackground } from './FlowingEnergyBackground';

export const Markets: React.FC = () => {
  return (
    <section id="markets" className="relative py-20 sm:py-28 bg-[#0A1020]/70 border-y border-white/5 overflow-hidden">
      {/* Signature Multi-Color Flowing Energy & Moving Arrow Background */}
      <FlowingEnergyBackground preset="about" intensity="subtle" speed="slow" opacity="faint" />

      {/* Background radial accent */}
      <div className="absolute inset-0 bg-[radial-gradient(#00E5FF_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#070B14] border border-cyan-500/20 text-[#00E5FF] text-xs font-semibold tracking-wider uppercase mb-4">
            <Globe className="w-3.5 h-3.5" />
            Global Reach
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white tracking-tight mb-4">
            Global Outreach Experience
          </h2>
          <p className="text-base sm:text-lg text-slate-300 font-medium">
            International publisher outreach across multiple industries and markets.
          </p>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Experience pitching and placing links on localized and global English publications worldwide.
          </p>
        </div>

        {/* Markets Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {MARKETS_DATA.map((market, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#070B14]/80 border border-white/8 hover:border-cyan-400/30 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-cyan-400">
                    {market.code}
                  </span>
                  <MapPin className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                </div>
                <h3 className="font-heading font-bold text-base text-white group-hover:text-cyan-300 transition-colors">
                  {market.country}
                </h3>
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 text-[11px] text-slate-400">
                <span className="text-slate-500 block">Typical Niches:</span>
                <span className="text-slate-300 font-medium">{market.popularNiches}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
