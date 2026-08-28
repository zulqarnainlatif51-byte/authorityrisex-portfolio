import React, { useState, useEffect, useRef } from 'react';
import {
  FileText,
  Link2,
  Mail,
  Cpu,
  Megaphone,
  Compass,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/content';
import { ServiceItem } from '../types';
import { ServiceDetailModal } from './ServiceDetailModal';
import { FlowingEnergyBackground } from './FlowingEnergyBackground';
import { ServiceConnectionLines } from './ServiceConnectionLines';

interface ServicesProps {
  onSelectServiceForContact: (serviceTitle: string) => void;
}

const iconMap: Record<string, React.ElementType> = {
  FileText,
  Link2,
  Mail,
  Cpu,
  Megaphone,
  Compass,
};

export const Services: React.FC<ServicesProps> = ({ onSelectServiceForContact }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Staggered reveal upon entering viewport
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
      id="services"
      className="relative py-24 sm:py-32 bg-[#070B14] overflow-hidden"
    >
      {/* Signature Multi-Color Flowing Energy & Moving Arrow Background (Subtle) */}
      <FlowingEnergyBackground
        preset="services"
        intensity="subtle"
        speed="slow"
        opacity="faint"
      />

      {/* Atmospheric Ambient Glows */}
      <div className="absolute top-1/3 left-0 -translate-y-1/2 w-96 h-96 bg-[#00E5FF]/5 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#6C63FF]/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Viewport Entrance Animation */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          {/* Eyebrow badge */}
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A1020]/90 border border-cyan-500/30 text-[#00E5FF] text-xs font-semibold tracking-wider uppercase mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Specialist SEO Services
          </div>

          {/* Heading */}
          <h2
            className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-5 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Outreach Services Designed for Authority
          </h2>

          {/* Subtitle */}
          <p
            className={`text-base sm:text-lg text-slate-400 leading-relaxed transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            From publisher qualification to permanent editorial placements, every campaign is executed with manual precision, strict quality metrics, and zero automated link networks.
          </p>
        </div>

        {/* Interactive Services Grid with Connecting Visual Flow */}
        <div className="relative">
          {/* Subtle connecting flowing path between service cards */}
          <ServiceConnectionLines />

          {/* 6 Services Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 relative z-10">
            {SERVICES_DATA.map((service, index) => {
              const Icon = iconMap[service.iconName] || FileText;
              
              // Delay classes for staggered entrance
              const delayClasses = [
                'delay-[150ms]',
                'delay-[250ms]',
                'delay-[350ms]',
                'delay-[450ms]',
                'delay-[550ms]',
                'delay-[650ms]',
              ];
              const delayClass = delayClasses[index] || 'delay-[300ms]';

              return (
                <div
                  key={service.id}
                  id={`service-card-${service.id}`}
                  onClick={() => setSelectedService(service)}
                  className={`group relative p-7 sm:p-8 rounded-2xl bg-[#0A1020]/75 backdrop-blur-xl border border-white/10 hover:border-cyan-400/50 shadow-lg hover:shadow-2xl hover:shadow-cyan-950/40 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between cursor-pointer overflow-hidden ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  } ${delayClass}`}
                >
                  {/* Multi-color ambient sheen sweep across the card on hover */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-x-full top-0 h-full w-[200%] bg-gradient-to-r from-transparent via-cyan-400/[0.07] to-transparent -translate-x-full group-hover:translate-x-1/2 transition-transform duration-1000 ease-out pointer-events-none"
                  ></div>

                  {/* Subtle top-corner radial highlight */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-12 -right-12 w-28 h-28 bg-gradient-to-br from-cyan-500/15 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none"
                  ></div>

                  <div>
                    {/* Top Row: Icon and Service Number */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-13 h-13 rounded-xl bg-[#070B14] border border-white/10 group-hover:border-cyan-400/50 flex items-center justify-center text-cyan-400 group-hover:text-[#00E5FF] group-hover:bg-cyan-500/10 group-hover:shadow-[0_0_20px_rgba(0,229,255,0.25)] transition-all duration-300 group-hover:scale-105">
                        <Icon className="w-6 h-6" />
                      </div>
                      
                      <div className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/5 group-hover:border-cyan-400/30 transition-colors">
                        <span className="font-mono font-bold text-xs text-slate-400 group-hover:text-cyan-300 transition-colors">
                          {service.number}
                        </span>
                      </div>
                    </div>

                    {/* Service Name */}
                    <h3 className="font-heading font-bold text-xl sm:text-2xl text-white mb-3 group-hover:text-cyan-300 transition-colors">
                      {service.title}
                    </h3>

                    {/* Short Description */}
                    <p className="text-sm text-slate-400 leading-relaxed mb-6 group-hover:text-slate-300 transition-colors">
                      {service.shortDescription}
                    </p>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedService(service);
                      }}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 group-hover:text-white transition-colors cursor-pointer py-1"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
                    </button>

                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-mono">
                      <ShieldCheck className="w-3.5 h-3.5 text-cyan-500/60" />
                      <span>Vetted</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onSelectServiceForContact={onSelectServiceForContact}
      />
    </section>
  );
};

