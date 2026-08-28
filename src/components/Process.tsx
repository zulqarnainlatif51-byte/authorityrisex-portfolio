import React, { useState } from 'react';
import {
  Search,
  ListFilter,
  CheckCircle2,
  MailCheck,
  Handshake,
  ExternalLink,
  FileSpreadsheet,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { PROCESS_STEPS } from '../data/content';
import { FlowingEnergyBackground } from './FlowingEnergyBackground';

const iconMap: Record<string, React.ElementType> = {
  Search,
  ListFilter,
  CheckCircle2,
  MailCheck,
  Handshake,
  ExternalLink,
  FileSpreadsheet,
};

export const Process: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section id="process" className="relative py-24 sm:py-32 bg-[#070B14] overflow-hidden">
      {/* Signature Multi-Color Flowing Energy & Moving Arrow Background */}
      <FlowingEnergyBackground preset="process" intensity="medium" speed="medium" opacity="subtle" />

      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A1020] border border-cyan-500/20 text-[#00E5FF] text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Execution Methodology
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-5">
            From Prospect to Placement
          </h2>
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            A battle-tested 7-stage outreach workflow that ensures rigorous quality control, high response rates, and permanent authority placements.
          </p>
        </div>

        {/* Desktop Interactive Flow / Steps Navigation */}
        <div className="hidden lg:block mb-12">
          <div className="grid grid-cols-7 gap-2 p-2 rounded-2xl bg-[#0A1020] border border-white/10 relative">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = iconMap[step.iconName] || Search;
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`flex flex-col items-center text-center p-3.5 rounded-xl transition-all duration-300 cursor-pointer relative ${
                    isActive
                      ? 'bg-gradient-to-b from-[#00E5FF]/20 to-[#6C63FF]/20 border border-cyan-400/50 shadow-lg shadow-cyan-950/40 text-white'
                      : 'hover:bg-white/5 text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  <span className={`font-mono text-xs font-bold mb-1.5 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`}>
                    {step.number}
                  </span>
                  <div className={`p-2 rounded-lg mb-2 ${isActive ? 'bg-cyan-400/20 text-cyan-300' : 'bg-white/5 text-slate-400'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-heading font-semibold text-xs leading-tight">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Step Detailed Card for Desktop */}
          <div className="mt-6 p-8 rounded-3xl bg-[#0A1020]/90 border border-cyan-500/30 shadow-xl shadow-cyan-950/20 relative overflow-hidden">
            <div className="flex items-start justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-cyan-400/10 border border-cyan-400/20 text-cyan-400">
                    STAGE {PROCESS_STEPS[activeStep].number} OF 07
                  </span>
                  <h3 className="font-heading font-bold text-2xl text-white">
                    {PROCESS_STEPS[activeStep].title}
                  </h3>
                </div>
                <p className="text-base text-slate-200 font-medium mb-3">
                  {PROCESS_STEPS[activeStep].description}
                </p>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {PROCESS_STEPS[activeStep].details}
                </p>
              </div>

              <div className="flex flex-col items-end gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveStep((prev) => (prev > 0 ? prev - 1 : PROCESS_STEPS.length - 1))}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 text-xs font-medium cursor-pointer"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStep((prev) => (prev < PROCESS_STEPS.length - 1 ? prev + 1 : 0))}
                    className="p-2 px-3 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-medium cursor-pointer"
                  >
                    Next Stage →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="lg:hidden space-y-4">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = iconMap[step.iconName] || Search;
            return (
              <div
                key={step.number}
                className="relative pl-8 pb-6 border-l-2 border-cyan-400/30 last:border-l-transparent last:pb-0"
              >
                {/* Timeline node */}
                <div className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-[#0A1020] border-2 border-cyan-400 flex items-center justify-center text-cyan-400 text-xs font-bold font-mono shadow-md">
                  {step.number}
                </div>

                <div className="p-5 rounded-2xl bg-[#0A1020] border border-white/10">
                  <div className="flex items-center gap-2.5 mb-2">
                    <Icon className="w-4 h-4 text-cyan-400" />
                    <h3 className="font-heading font-bold text-lg text-white">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 font-medium mb-1.5">
                    {step.description}
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {step.details}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
