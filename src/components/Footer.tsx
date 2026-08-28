import React from 'react';
import { ArrowUpRight, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import { BRAND_CONFIG } from '../data/content';
import { FlowingEnergyBackground } from './FlowingEnergyBackground';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#050810]/95 backdrop-blur-xl border-t border-white/10 pt-16 pb-12 text-slate-400 overflow-hidden">
      {/* Subtle Background Glow & Flowing Energy */}
      <FlowingEnergyBackground
        preset="contact"
        intensity="subtle"
        speed="slow"
        opacity="faint"
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent pointer-events-none"></div>
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/5">
          {/* Brand Column */}
          <div className="md:col-span-4 flex flex-col">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#00E5FF] to-[#6C63FF] p-[1px]">
                <div className="w-full h-full bg-[#070B14] rounded-[7px] flex items-center justify-center">
                  <span className="font-heading font-bold text-xs text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#6C63FF]">
                    AR
                  </span>
                </div>
              </div>
              <span className="font-heading font-bold text-lg text-white tracking-tight">
                AuthorityRise<span className="text-[#00E5FF]">X</span>
              </span>
            </div>

            <div className="text-xs font-semibold text-cyan-400 tracking-wide uppercase mb-3">
              SEO Outreach Specialist | Guest Posting | Link Building
            </div>

            <p className="text-xs sm:text-sm text-slate-400 font-normal leading-relaxed max-w-sm">
              Helping businesses and SEO teams build stronger search authority through strategic outreach and quality publisher placements.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 sm:col-span-4">
            <h4 className="font-heading font-semibold text-xs uppercase tracking-wider text-slate-200 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#home" className="hover:text-cyan-300 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-cyan-300 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-cyan-300 transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-cyan-300 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-cyan-300 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3 sm:col-span-4">
            <h4 className="font-heading font-semibold text-xs uppercase tracking-wider text-slate-200 mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#services" className="hover:text-cyan-300 transition-colors">
                  Guest Posting
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-cyan-300 transition-colors">
                  Link Insertions
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-cyan-300 transition-colors">
                  Blogger Outreach
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-cyan-300 transition-colors">
                  SaaS Link Building
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3 sm:col-span-4">
            <h4 className="font-heading font-semibold text-xs uppercase tracking-wider text-slate-200 mb-4">
              Connect
            </h4>
            <div className="space-y-2.5">
              <a
                href={BRAND_CONFIG.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#0A1020]/80 border border-white/10 hover:border-cyan-400/40 text-xs text-slate-200 transition-all group"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span className="font-medium">Fiverr</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={BRAND_CONFIG.linkedinPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#0A1020]/80 border border-white/10 hover:border-indigo-400/40 text-xs text-slate-200 transition-all group"
              >
                <span className="font-medium">LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-indigo-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={`mailto:${BRAND_CONFIG.email}`}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#0A1020]/80 border border-white/10 hover:border-cyan-400/40 text-xs text-slate-200 transition-all group"
              >
                <div className="flex items-center gap-2 truncate">
                  <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="font-mono text-[11px] truncate">{BRAND_CONFIG.email}</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 AuthorityRiseX. All rights reserved.</p>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>SEO Outreach Specialist — Zulqarnain Latif</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
