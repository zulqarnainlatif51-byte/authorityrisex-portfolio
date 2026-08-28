import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  ShieldCheck,
  Target,
  Layers,
  ArrowRight,
  ExternalLink,
  Search,
  Sliders,
  Send,
  Award,
  Globe,
  TrendingUp,
  FileCheck2,
  Sparkles,
  Edit3,
  Check,
} from 'lucide-react';
import { CaseStudy, CaseStudyMetrics } from '../types';
import { BRAND_CONFIG } from '../data/content';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onInquire: (title: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  caseStudy,
  onClose,
  onInquire,
}) => {
  const [activeTab, setActiveTab] = useState<'workflow' | 'metrics' | 'criteria'>('workflow');
  const [isEditingMetrics, setIsEditingMetrics] = useState(false);
  const [customMetrics, setCustomMetrics] = useState<CaseStudyMetrics | null>(null);

  if (!caseStudy) return null;

  const currentMetrics = customMetrics || caseStudy.metrics;

  const handleMetricChange = (field: keyof CaseStudyMetrics, value: string) => {
    setCustomMetrics((prev) => ({
      ...(prev || caseStudy.metrics),
      [field]: value,
    }));
  };

  const workflowSteps = [
    {
      stage: '01. Challenge',
      icon: Target,
      content: caseStudy.workflow.challenge,
      color: 'text-amber-400',
      border: 'border-amber-500/20',
      bg: 'bg-amber-500/5',
    },
    {
      stage: '02. Strategy',
      icon: Layers,
      content: caseStudy.workflow.strategy,
      color: 'text-cyan-400',
      border: 'border-cyan-500/20',
      bg: 'bg-cyan-500/5',
    },
    {
      stage: '03. Prospecting',
      icon: Search,
      content: caseStudy.workflow.prospecting,
      color: 'text-blue-400',
      border: 'border-blue-500/20',
      bg: 'bg-blue-500/5',
    },
    {
      stage: '04. Quality Analysis',
      icon: Sliders,
      content: caseStudy.workflow.qualityAnalysis,
      color: 'text-purple-400',
      border: 'border-purple-500/20',
      bg: 'bg-purple-500/5',
    },
    {
      stage: '05. Outreach',
      icon: Send,
      content: caseStudy.workflow.outreach,
      color: 'text-emerald-400',
      border: 'border-emerald-500/20',
      bg: 'bg-emerald-500/5',
    },
    {
      stage: '06. Negotiation',
      icon: ShieldCheck,
      content: caseStudy.workflow.negotiation,
      color: 'text-indigo-400',
      border: 'border-indigo-500/20',
      bg: 'bg-indigo-500/5',
    },
    {
      stage: '07. Placement',
      icon: FileCheck2,
      content: caseStudy.workflow.placement,
      color: 'text-teal-400',
      border: 'border-teal-500/20',
      bg: 'bg-teal-500/5',
    },
    {
      stage: '08. Results',
      icon: Award,
      content: caseStudy.workflow.results,
      color: 'text-cyan-300',
      border: 'border-cyan-400/30',
      bg: 'bg-cyan-500/10',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md transition-all duration-300"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#0A1020] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-cyan-950/50 overflow-hidden my-auto max-h-[90vh] overflow-y-auto flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
        id="case-study-detail-modal"
      >
        {/* Top decorative glow */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#6C63FF]/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#00E5FF]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div>
          {/* Header Bar */}
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10 mb-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-lg bg-cyan-400/10 border border-cyan-400/20 text-cyan-400">
                CASE STUDY {caseStudy.number}
              </span>
              <span className="text-xs text-slate-300 font-medium px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                {caseStudy.category}
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.02] border border-white/5">
                <Globe className="w-3 h-3 text-cyan-400" />
                {caseStudy.targetMarket}
              </span>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Title & Overview */}
          <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-3">
            {caseStudy.title}
          </h3>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            {caseStudy.overview}
          </p>

          {/* Service Pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {caseStudy.services.map((srv, idx) => (
              <span
                key={idx}
                className="text-xs px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-medium"
              >
                {srv}
              </span>
            ))}
          </div>

          {/* Navigation Tabs inside Modal */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-[#070B14] border border-white/10 mb-6">
            <button
              type="button"
              onClick={() => setActiveTab('workflow')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'workflow'
                  ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-white border border-cyan-500/30 shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              8-Stage Workflow Breakdown
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('metrics')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'metrics'
                  ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-white border border-cyan-500/30 shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Campaign Parameters & Metrics
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('criteria')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'criteria'
                  ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-white border border-cyan-500/30 shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Publisher Vetting Standards
            </button>
          </div>

          {/* TAB 1: 8-Stage Workflow Breakdown */}
          {activeTab === 'workflow' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
              {workflowSteps.map((step, idx) => {
                const IconComponent = step.icon;
                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-2xl ${step.bg} border ${step.border} flex flex-col justify-between`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <IconComponent className={`w-4 h-4 ${step.color}`} />
                      <span className={`text-xs font-semibold uppercase tracking-wider ${step.color}`}>
                        {step.stage}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{step.content}</p>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: Campaign Parameters & Editable Metrics */}
          {activeTab === 'metrics' && (
            <div className="mb-8 space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-300">
                <span className="flex items-center gap-2 font-medium">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  Target Campaign Metric Framework (Editable Simulation)
                </span>
                <button
                  type="button"
                  onClick={() => setIsEditingMetrics(!isEditingMetrics)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-400/20 hover:bg-cyan-400/30 text-cyan-200 text-[11px] font-semibold transition-colors cursor-pointer"
                >
                  {isEditingMetrics ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Save View
                    </>
                  ) : (
                    <>
                      <Edit3 className="w-3.5 h-3.5" />
                      Customize Values
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Metric: DR */}
                <div className="p-4 rounded-2xl bg-[#070B14] border border-white/10">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold tracking-wider block mb-1">
                    Domain Rating (DR)
                  </span>
                  {isEditingMetrics ? (
                    <input
                      type="text"
                      value={currentMetrics.drRange}
                      onChange={(e) => handleMetricChange('drRange', e.target.value)}
                      className="w-full text-sm bg-white/5 border border-cyan-400/40 rounded-lg px-2.5 py-1 text-white focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    />
                  ) : (
                    <span className="text-base font-bold text-white font-heading">
                      {currentMetrics.drRange}
                    </span>
                  )}
                </div>

                {/* Metric: Organic Traffic */}
                <div className="p-4 rounded-2xl bg-[#070B14] border border-white/10">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold tracking-wider block mb-1">
                    Organic Search Traffic
                  </span>
                  {isEditingMetrics ? (
                    <input
                      type="text"
                      value={currentMetrics.organicTraffic}
                      onChange={(e) => handleMetricChange('organicTraffic', e.target.value)}
                      className="w-full text-sm bg-white/5 border border-cyan-400/40 rounded-lg px-2.5 py-1 text-white focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    />
                  ) : (
                    <span className="text-base font-bold text-cyan-300 font-heading">
                      {currentMetrics.organicTraffic}
                    </span>
                  )}
                </div>

                {/* Metric: Placements */}
                <div className="p-4 rounded-2xl bg-[#070B14] border border-white/10">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold tracking-wider block mb-1">
                    Placements Type
                  </span>
                  {isEditingMetrics ? (
                    <input
                      type="text"
                      value={currentMetrics.placementsCount}
                      onChange={(e) => handleMetricChange('placementsCount', e.target.value)}
                      className="w-full text-sm bg-white/5 border border-cyan-400/40 rounded-lg px-2.5 py-1 text-white focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    />
                  ) : (
                    <span className="text-base font-bold text-white font-heading">
                      {currentMetrics.placementsCount}
                    </span>
                  )}
                </div>

                {/* Metric: Target Country */}
                <div className="p-4 rounded-2xl bg-[#070B14] border border-white/10">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold tracking-wider block mb-1">
                    Target Country / Geos
                  </span>
                  {isEditingMetrics ? (
                    <input
                      type="text"
                      value={currentMetrics.targetCountry}
                      onChange={(e) => handleMetricChange('targetCountry', e.target.value)}
                      className="w-full text-sm bg-white/5 border border-cyan-400/40 rounded-lg px-2.5 py-1 text-white focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    />
                  ) : (
                    <span className="text-base font-bold text-purple-300 font-heading">
                      {currentMetrics.targetCountry}
                    </span>
                  )}
                </div>

                {/* Metric: Niche */}
                <div className="p-4 rounded-2xl bg-[#070B14] border border-white/10 sm:col-span-2">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold tracking-wider block mb-1">
                    Niche Focus
                  </span>
                  {isEditingMetrics ? (
                    <input
                      type="text"
                      value={currentMetrics.niche}
                      onChange={(e) => handleMetricChange('niche', e.target.value)}
                      className="w-full text-sm bg-white/5 border border-cyan-400/40 rounded-lg px-2.5 py-1 text-white focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    />
                  ) : (
                    <span className="text-base font-bold text-slate-200 font-heading">
                      {currentMetrics.niche}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed italic bg-white/[0.02] p-3 rounded-xl border border-white/5">
                Note: Placements are executed on live publishers tailored to the client's custom domain requirements. All campaigns include transparent live spreadsheet delivery with live URL confirmation.
              </p>
            </div>
          )}

          {/* TAB 3: Publisher Vetting Standards */}
          {activeTab === 'criteria' && (
            <div className="space-y-4 mb-8">
              <div className="p-5 rounded-2xl bg-[#070B14] border border-white/10">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-3 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  Strict Publisher Criteria
                </h4>
                <ul className="space-y-2.5">
                  {caseStudy.vettingCriteria.map((crit, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{crit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-[#070B14] border border-white/10">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-purple-400 mb-3 flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4" />
                  Campaign Deliverables
                </h4>
                <ul className="space-y-2.5">
                  {caseStudy.deliverables.map((deliv, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Modal Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
          <button
            type="button"
            onClick={() => {
              onInquire(caseStudy.title);
              onClose();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#6C63FF] text-[#070B14] font-semibold text-xs hover:opacity-95 transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
          >
            <span>Request Similar Campaign</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <a
            href={BRAND_CONFIG.fiverrUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1DBF73]/15 hover:bg-[#1DBF73]/25 border border-[#1DBF73]/40 text-[#1DBF73] font-semibold text-xs transition-all"
          >
            <span>Order on Fiverr</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
