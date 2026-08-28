import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, ChevronRight, Globe, Layers, Sparkles } from 'lucide-react';
import { CaseStudy } from '../types';
import { AbstractNodeVisual } from './AbstractNodeVisual';

interface PortfolioCardProps {
  item: CaseStudy;
  index: number;
  onSelect: (item: CaseStudy) => void;
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({ item, onSelect }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [canTrackMouse, setCanTrackMouse] = useState(false);

  useEffect(() => {
    // Detect mouse capability (fine pointer) & check prefers-reduced-motion
    if (typeof window !== 'undefined') {
      const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setCanTrackMouse(hasFinePointer && !prefersReducedMotion);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTrackMouse || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      id={`portfolio-${item.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      onClick={() => onSelect(item)}
      className="group relative rounded-3xl p-6 sm:p-8 bg-[#070B14]/90 backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 shadow-xl hover:shadow-2xl hover:shadow-cyan-950/40 transition-all duration-300 -translate-y-0 hover:-translate-y-2 flex flex-col justify-between cursor-pointer overflow-hidden"
    >
      {/* Background Soft Glow Layer that activates on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/[0.04] via-transparent to-purple-500/[0.04] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

      {/* Subtle Radial Mouse Spotlight (Fine pointers only) */}
      {canTrackMouse && isHovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 229, 255, 0.08), transparent 75%)`,
          }}
        />
      )}

      {/* Subtle Top Ambient Corner Halo */}
      <div className="absolute -top-16 -right-16 w-36 h-36 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all duration-500 pointer-events-none"></div>

      <div className="relative z-10">
        {/* Top Meta: Category, Number & Target Market */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 group-hover:border-cyan-400/40 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
            {item.category}
          </span>
          <span className="font-mono text-xs text-slate-500 font-semibold tracking-wider group-hover:text-cyan-400 transition-colors duration-300">
            CASE {item.number}
          </span>
        </div>

        {/* Abstract SEO / Link-Building Node Visual Area */}
        <div className="mb-6">
          <AbstractNodeVisual theme={item.visualTheme} />
        </div>

        {/* Project Title */}
        <h3 className="font-heading font-bold text-xl sm:text-2xl text-white mb-2 group-hover:text-cyan-300 transition-colors duration-300">
          {item.title}
        </h3>

        {/* Short Description */}
        <p className="text-sm text-slate-400 leading-relaxed mb-5 line-clamp-2">
          {item.shortDescription}
        </p>

        {/* Target Market Pill */}
        <div className="flex items-center gap-2 mb-5 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/5 text-xs text-slate-300">
          <Globe className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="text-slate-400 text-[11px]">Market:</span>
          <span className="font-medium text-slate-200 truncate">{item.targetMarket}</span>
        </div>

        {/* Service Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {item.services.map((serviceName, idx) => (
            <span
              key={idx}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/8 text-slate-300 font-medium group-hover:border-white/15 transition-colors"
            >
              {serviceName}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer: View Case Study Button & Hover Content Reveal */}
      <div className="relative z-10 pt-4 border-t border-white/8 flex items-center justify-between">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(item);
          }}
          className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 group-hover:text-white transition-colors cursor-pointer"
        >
          <span>View Case Study</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
        </button>

        {/* Secondary Hover Line Reveal: Explore Campaign → */}
        <div className="flex items-center gap-1.5 text-xs font-medium text-purple-300 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
          <span className="text-[11px] tracking-wide">Explore Campaign</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </div>
  );
};
