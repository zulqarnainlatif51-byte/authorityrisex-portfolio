import React, { useState, useEffect, useRef } from 'react';
import { Briefcase, Calendar, CheckCircle2, ArrowDown, Sparkles, Building2 } from 'lucide-react';
import { TIMELINE_DATA } from '../data/content';

export const AboutTimeline: React.FC = () => {
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative mt-8">
      {/* Timeline Header Badge */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-[#0A1020] border border-cyan-500/30 flex items-center justify-center text-cyan-400">
          <Briefcase className="w-4 h-4" />
        </div>
        <div>
          <h3 className="font-heading font-bold text-lg text-white">
            Professional Experience Timeline
          </h3>
          <p className="text-xs text-slate-400">
            Proven track record in high-standard outreach & publisher management
          </p>
        </div>
      </div>

      {/* Interactive Vertical Timeline Container */}
      <div className="relative pl-6 sm:pl-10">
        {/* Animated Luminous Vertical Line */}
        <div
          aria-hidden="true"
          className="absolute left-2 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#00E5FF] via-[#6C63FF] to-[#D946EF]/30"
        >
          {/* Traveling luminous energy pulse along the vertical track */}
          <div
            className={`absolute -left-[3px] w-2 h-16 bg-gradient-to-b from-transparent via-[#00E5FF] to-transparent rounded-full blur-[1px] ${
              inView ? 'animate-[flowDown_3.5s_ease-in-out_infinite]' : ''
            }`}
          ></div>

          {/* Traveling Arrow Indicator */}
          <div
            className={`absolute -left-[7px] w-4 h-4 rounded-full bg-[#070B14] border border-cyan-400 flex items-center justify-center text-cyan-300 shadow-[0_0_12px_rgba(0,229,255,0.8)] ${
              inView ? 'animate-[arrowGlide_4s_ease-in-out_infinite]' : ''
            }`}
          >
            <ArrowDown className="w-2.5 h-2.5" />
          </div>
        </div>

        {/* Milestone Node */}
        {TIMELINE_DATA.map((item, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline Node Point (Left Indicator) */}
            <div
              className={`absolute -left-[30px] sm:-left-[46px] top-6 w-5 h-5 rounded-full bg-[#070B14] border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_16px_rgba(0,229,255,0.6)] group-hover:scale-125 transition-all duration-300 z-10`}
            >
              <div className="w-2 h-2 rounded-full bg-cyan-300 animate-ping opacity-75"></div>
            </div>

            {/* Glass Milestone Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#0A1020]/80 backdrop-blur-xl border border-white/10 group-hover:border-cyan-400/50 shadow-xl group-hover:shadow-2xl group-hover:shadow-cyan-950/40 transition-all duration-300">
              {/* Top Row: Year Pill & Active Tag */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-400/10 border border-cyan-400/25 text-cyan-300 font-mono text-xs font-bold">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{item.period}</span>
                </div>

                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Active Role</span>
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
              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                {item.description}
              </p>

              {/* Core Focus Tags */}
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Core Focus & Responsibilities</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.focus.map((tag, tagIdx) => (
                    <div
                      key={tagIdx}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/8 hover:border-cyan-400/30 text-xs text-slate-200 hover:text-white transition-colors"
                    >
                      <CheckCircle2 className="w-3 h-3 text-cyan-400" />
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
  );
};
