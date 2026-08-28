import React from 'react';
import { Target, ShieldCheck, Send, Eye, Globe, Clock, Sparkles } from 'lucide-react';
import { WHY_CHOOSE_DATA } from '../data/content';
import { FlowingEnergyBackground } from './FlowingEnergyBackground';

const iconMap: Record<string, React.ElementType> = {
  Target,
  ShieldCheck,
  Send,
  Eye,
  Globe,
  Clock,
};

export const WhyChoose: React.FC = () => {
  return (
    <section id="why-choose" className="relative py-24 sm:py-32 bg-[#0A1020]/80 border-y border-white/5 overflow-hidden">
      {/* Signature Multi-Color Flowing Energy & Moving Arrow Background */}
      <FlowingEnergyBackground preset="quality" intensity="subtle" speed="slow" opacity="faint" />

      {/* Background glow */}
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-indigo-500/5 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#070B14] border border-cyan-500/20 text-[#00E5FF] text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            The AuthorityRiseX Standard
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-5">
            Why Clients Choose AuthorityRiseX
          </h2>
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            Built on strict quality standards, transparent delivery, and genuine human publisher relationships rather than automated spam networks.
          </p>
        </div>

        {/* 6 Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {WHY_CHOOSE_DATA.map((benefit, index) => {
            const Icon = iconMap[benefit.iconName] || Target;
            return (
              <div
                key={index}
                className="p-7 rounded-2xl bg-[#070B14]/80 border border-white/8 hover:border-cyan-400/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 group-hover:border-cyan-400/40 flex items-center justify-center text-cyan-400 group-hover:text-[#00E5FF] group-hover:bg-cyan-500/10 transition-colors mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-lg text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
