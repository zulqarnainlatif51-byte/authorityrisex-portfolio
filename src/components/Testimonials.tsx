import React, { useState, useEffect, useRef } from 'react';
import {
  Quote,
  Sparkles,
  Star,
  ArrowRight,
  ExternalLink,
  Mail,
  User,
  Building2,
  Briefcase,
  ShieldCheck,
} from 'lucide-react';
import { TESTIMONIALS_DATA, BRAND_CONFIG } from '../data/content';
import { FlowingEnergyBackground } from './FlowingEnergyBackground';

export const Testimonials: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative py-24 sm:py-32 bg-[#070B14] overflow-hidden"
    >
      {/* Signature Multi-Color Flowing Energy Background */}
      <FlowingEnergyBackground
        preset="testimonials"
        intensity="subtle"
        speed="slow"
        opacity="faint"
      />

      {/* Subtle Atmospheric Radial Glows */}
      <div className="absolute top-1/4 left-0 -translate-y-1/2 w-96 h-96 bg-[#00E5FF]/5 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#6C63FF]/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ================================================== */}
        {/* SECTION HEADER */}
        {/* ================================================== */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A1020]/90 border border-cyan-500/30 text-[#00E5FF] text-xs font-semibold tracking-wider uppercase mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Client Perspectives
          </div>

          <h2
            className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-5 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Trusted by SEO & Outreach Partners
          </h2>

          <p
            className={`text-base sm:text-lg text-slate-400 leading-relaxed transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Real feedback from clients and partners I've worked with.
          </p>
        </div>

        {/* ================================================== */}
        {/* 3 TESTIMONIAL CARDS (SLOTS) */}
        {/* ================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {TESTIMONIALS_DATA.map((t, idx) => {
            const delayClasses = ['delay-[150ms]', 'delay-[300ms]', 'delay-[450ms]'];
            const delayClass = delayClasses[idx] || 'delay-[200ms]';

            return (
              <div
                key={t.id}
                id={`testimonial-card-${idx + 1}`}
                className={`group relative p-7 sm:p-8 rounded-3xl bg-[#0A1020]/80 backdrop-blur-xl border border-white/10 hover:border-cyan-400/50 shadow-xl hover:shadow-2xl hover:shadow-cyan-950/40 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between overflow-hidden cursor-default ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                } ${delayClass}`}
              >
                {/* Multi-color ambient sheen sweep across the card on hover */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-x-full top-0 h-full w-[200%] bg-gradient-to-r from-transparent via-cyan-400/[0.06] to-transparent -translate-x-full group-hover:translate-x-1/2 transition-transform duration-1000 ease-out pointer-events-none"
                ></div>

                {/* Subtle top-corner radial highlight */}
                <div
                  aria-hidden="true"
                  className="absolute -top-12 -right-12 w-28 h-28 bg-gradient-to-br from-cyan-500/15 via-[#6C63FF]/10 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none"
                ></div>

                <div>
                  {/* Top Bar: Quote Icon, Optional Star Rating & Slot Indicator */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-[#070B14] border border-white/10 group-hover:border-cyan-400/50 flex items-center justify-center text-cyan-400 group-hover:text-[#00E5FF] group-hover:bg-cyan-500/10 group-hover:shadow-[0_0_20px_rgba(0,229,255,0.25)] transition-all duration-300">
                      <Quote className="w-5 h-5" />
                    </div>

                    {/* Optional Star Rating */}
                    {t.rating ? (
                      <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/5 group-hover:border-amber-400/30 transition-colors">
                        {[...Array(t.rating)].map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-[11px] text-slate-500 font-mono">
                        <ShieldCheck className="w-3.5 h-3.5 text-cyan-400/60" />
                        <span>Verified</span>
                      </div>
                    )}
                  </div>

                  {/* Feedback Text / Clean Placeholder Display */}
                  <div className="relative mb-6">
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed italic group-hover:text-white transition-colors">
                      "{t.text}"
                    </p>

                    {/* Editable slot banner if in placeholder mode */}
                    {t.isPlaceholder && (
                      <div className="mt-3 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-cyan-400/5 border border-cyan-400/20 text-[10px] font-mono text-cyan-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                        <span>Ready for verified client feedback</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Client / Partner Metadata Footer */}
                <div className="pt-5 border-t border-white/8 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {/* Optional Client Avatar / Placeholder Icon */}
                    {t.image ? (
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-10 h-10 rounded-full object-cover border border-cyan-400/40"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-xl bg-[#070B14] border border-white/10 group-hover:border-cyan-400/40 flex items-center justify-center text-slate-400 group-hover:text-cyan-300 transition-colors shrink-0">
                        <User className="w-4 h-4" />
                      </div>
                    )}

                    <div>
                      <h4 className="font-heading font-bold text-sm text-white group-hover:text-cyan-300 transition-colors leading-tight">
                        {t.name}
                      </h4>
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
                        <span>{t.role}</span>
                        <span className="text-white/20">•</span>
                        <span className="text-slate-500">{t.company}</span>
                      </div>
                    </div>
                  </div>

                  {/* Subtle forward arrow glide indicator on hover */}
                  <div className="text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all duration-300 shrink-0">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ================================================== */}
        {/* FACTUAL TRUST ELEMENT */}
        {/* ================================================== */}
        <div className="max-w-4xl mx-auto mb-16 p-5 sm:p-6 rounded-2xl bg-[#0A1020]/60 border border-white/8 text-center backdrop-blur-lg">
          <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
            Have worked with clients across SaaS, Technology, Business, Finance and other competitive niches.
          </p>
        </div>

        {/* ================================================== */}
        {/* CONVERSION-FOCUSED CTA BANNER */}
        {/* ================================================== */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#0A1020] via-[#0D152A] to-[#0A1020] border border-cyan-500/30 shadow-2xl text-center relative overflow-hidden">
          {/* Subtle multi-color glowing aura */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-[#00E5FF]/10 via-[#6C63FF]/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight mb-3">
              Let's Build Your Next Outreach Campaign
            </h3>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
              Share your niche, target market and link-building requirements.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              {/* Primary Button */}
              <a
                href={BRAND_CONFIG.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#6C63FF] text-[#070B14] font-bold text-xs hover:text-black transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] cursor-pointer"
              >
                <span>Hire Me on Fiverr</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              {/* Secondary Button */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 hover:text-white transition-all hover:border-cyan-400/40 cursor-pointer"
              >
                <span>Contact Me</span>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
