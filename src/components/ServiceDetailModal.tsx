import React from 'react';
import { X, CheckCircle2, ArrowRight, ShieldCheck, Sparkles, ExternalLink, Workflow, Target, Layers } from 'lucide-react';
import { ServiceItem } from '../types';
import { BRAND_CONFIG } from '../data/content';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectServiceForContact: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onSelectServiceForContact,
}) => {
  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#0A1020] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-cyan-950/50 overflow-hidden my-auto max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        id="service-detail-modal"
      >
        {/* Glow behind modal */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#00E5FF]/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#6C63FF]/15 rounded-full blur-3xl pointer-events-none"></div>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-lg bg-cyan-400/10 border border-cyan-400/20 text-cyan-400">
            SERVICE {service.number}
          </span>
          <span className="text-xs text-slate-400 font-medium">AuthorityRiseX Specialist Protocol</span>
        </div>

        <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-2">
          {service.title}
        </h3>

        <p className="text-slate-300 text-sm leading-relaxed mb-6">
          {service.fullDescription}
        </p>

        <div className="space-y-4 mb-6">
          {/* Section 1: What I Do */}
          <div className="p-4 rounded-2xl bg-[#070B14] border border-white/8">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#00E5FF]" />
              What I Do
            </h4>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {service.whatIDo}
            </p>
          </div>

          {/* Section 2: How I Work */}
          <div className="p-4 rounded-2xl bg-[#070B14] border border-white/8">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6C63FF] mb-3 flex items-center gap-2">
              <Workflow className="w-4 h-4 text-[#6C63FF]" />
              How I Work
            </h4>
            <ul className="space-y-2">
              {service.howIWork.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                  <span className="font-mono text-[11px] text-cyan-400 font-bold px-1.5 py-0.5 rounded bg-cyan-400/10 shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 3: Deliverables */}
          <div className="p-4 rounded-2xl bg-[#070B14] border border-white/8">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Deliverables & Quality Standards
            </h4>
            <ul className="space-y-2">
              {service.deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 4: Ideal For & Quality Standard */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-slate-400" />
                Ideal For
              </h4>
              <p className="text-xs text-slate-300 leading-normal">{service.idealFor}</p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300 mb-1.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Vetting Standard
              </h4>
              <p className="text-xs text-slate-300 leading-normal">{service.metrics}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
          <button
            type="button"
            onClick={() => {
              onSelectServiceForContact(service.title);
              onClose();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#6C63FF] text-[#070B14] font-semibold text-xs hover:text-black transition-all cursor-pointer shadow-lg shadow-cyan-500/20"
          >
            <span>Inquire About {service.title}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <a
            href={BRAND_CONFIG.fiverrUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>Order via Fiverr</span>
            <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
          </a>
        </div>
      </div>
    </div>
  );
};
