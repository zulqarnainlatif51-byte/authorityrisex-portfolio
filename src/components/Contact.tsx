import React, { useState, useEffect, useRef } from 'react';
import {
  Mail,
  Send,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Copy,
  Sparkles,
  ShieldCheck,
  Globe,
  Layers,
  Linkedin,
  MessageSquare,
  Info,
  Check,
} from 'lucide-react';
import { BRAND_CONFIG } from '../data/content';
import { ContactFormData } from '../types';
import { FlowingEnergyBackground } from './FlowingEnergyBackground';

// Easily configurable Fiverr Profile URL
export const FIVERR_URL = BRAND_CONFIG.fiverrUrl || 'https://www.fiverr.com/';

interface ContactProps {
  selectedServicePreload?: string;
}

export const Contact: React.FC<ContactProps> = ({ selectedServicePreload }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    website: '',
    service: selectedServicePreload || 'Guest Posting',
    targetMarket: 'USA',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedServicePreload) {
      setFormData((prev) => ({ ...prev, service: selectedServicePreload }));
    }
  }, [selectedServicePreload]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth' });
      const firstInput = formRef.current.querySelector('input');
      if (firstInput) {
        setTimeout(() => firstInput.focus(), 500);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    // Direct fallback email creation with structured parameters
    const subject = encodeURIComponent(`Outreach Campaign Inquiry: ${formData.service} from ${formData.name}`);
    const body = encodeURIComponent(
      `Hi Zulqarnain,\n\nName: ${formData.name}\nEmail: ${formData.email}\nWebsite URL: ${formData.website || 'Not specified'}\nService Needed: ${formData.service}\nTarget Market: ${formData.targetMarket}\n\nProject Requirements & Notes:\n${formData.message}\n\nSent via Portfolio Contact Form`
    );

    // Attempt to open user's default email client
    window.location.href = `mailto:${BRAND_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const copyInquiryDetails = () => {
    const text = `SEO Outreach Inquiry for Zulqarnain Latif:\n- Name: ${formData.name}\n- Email: ${formData.email}\n- Website: ${formData.website || 'N/A'}\n- Service Needed: ${formData.service}\n- Target Market: ${formData.targetMarket}\n- Requirements:\n${formData.message}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-24 sm:py-32 bg-[#070B14] overflow-hidden"
    >
      {/* Signature Multi-Color Flowing Energy & Moving Arrow Background */}
      <FlowingEnergyBackground
        preset="contact"
        intensity="subtle"
        speed="slow"
        opacity="faint"
      />

      {/* Subtle Atmospheric Radial Glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#00E5FF]/5 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#6C63FF]/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ================================================== */}
        {/* 1. SECTION TITLE & SUBTITLE */}
        {/* ================================================== */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A1020]/90 border border-cyan-500/30 text-[#00E5FF] text-xs font-semibold tracking-wider uppercase mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Get in Touch
          </div>

          <h2
            className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-5 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Let's Build Your Next Outreach Campaign
          </h2>

          <p
            className={`text-base sm:text-lg text-slate-400 leading-relaxed transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Have a guest posting, link insertion or publisher outreach requirement? Let's discuss your niche, target market and campaign goals.
          </p>
        </div>

        {/* ================================================== */}
        {/* 2. MAIN "READY TO START?" PROMINENT CTA BANNER */}
        {/* ================================================== */}
        <div className="mb-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0A1020] via-[#0D152A] to-[#0A1020] border border-cyan-500/30 shadow-2xl relative overflow-hidden">
          {/* Subtle multi-color gradient ambient line at the top */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00E5FF] to-[#6C63FF]"></div>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
            <div className="text-left max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                Direct Specialist Collaboration
              </div>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-2">
                Ready to Start?
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Tell me what you're looking for and I'll help you find the right outreach opportunities.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 w-full lg:w-auto">
              {/* Primary Button: Hire Me on Fiverr */}
              <a
                href={FIVERR_URL}
                target="_blank"
                rel="noopener noreferrer"
                id="hire-me-fiverr-primary-btn"
                className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#6C63FF] text-[#070B14] font-bold text-xs hover:text-black transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 cursor-pointer shrink-0"
              >
                <span>Hire Me on Fiverr</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Secondary Button: Send a Message */}
              <button
                type="button"
                onClick={scrollToForm}
                id="send-message-secondary-btn"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-cyan-400/40 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer shrink-0"
              >
                <span>Send a Message</span>
                <MessageSquare className="w-4 h-4 text-cyan-400" />
              </button>
            </div>
          </div>
        </div>

        {/* ================================================== */}
        {/* 3. TWO-COLUMN LAYOUT: CONTACT DETAILS + CONTACT FORM */}
        {/* ================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start mb-16">
          {/* Left Column: Direct Contact Information & Channels */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <div className="p-7 sm:p-8 rounded-3xl bg-[#0A1020]/80 backdrop-blur-xl border border-white/10 shadow-xl">
              <h3 className="font-heading font-bold text-xl text-white mb-2">
                Direct Contact Channels
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                Feel free to connect directly via email, professional network, or secure escrow on Fiverr:
              </p>

              <div className="space-y-4">
                {/* Email Item */}
                <div className="p-4 rounded-2xl bg-[#070B14] border border-white/8 hover:border-cyan-400/30 transition-colors group">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="text-[11px] text-slate-400 block font-medium uppercase tracking-wider">
                        Direct Specialist Email
                      </span>
                      <a
                        href={`mailto:${BRAND_CONFIG.email}`}
                        className="font-mono text-xs sm:text-sm font-semibold text-white hover:text-cyan-300 transition-colors truncate block"
                      >
                        {BRAND_CONFIG.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* LinkedIn Item */}
                <div className="p-4 rounded-2xl bg-[#070B14] border border-white/8 hover:border-indigo-400/30 transition-colors group">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-indigo-400/10 border border-indigo-400/20 flex items-center justify-center text-indigo-400 group-hover:scale-105 transition-transform">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="text-[11px] text-slate-400 block font-medium uppercase tracking-wider">
                        Professional Network
                      </span>
                      <a
                        href={BRAND_CONFIG.linkedinPlaceholder}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs sm:text-sm font-semibold text-white hover:text-indigo-300 transition-colors truncate flex items-center gap-1"
                      >
                        <span>LinkedIn Profile</span>
                        <ExternalLink className="w-3 h-3 text-slate-400" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Fiverr Escrow Profile */}
                <div className="p-4 rounded-2xl bg-[#070B14] border border-white/8 hover:border-emerald-400/30 transition-colors group">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="text-[11px] text-slate-400 block font-medium uppercase tracking-wider">
                        Fiverr Escrow & Orders
                      </span>
                      <a
                        href={FIVERR_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs sm:text-sm font-semibold text-white hover:text-emerald-300 transition-colors truncate flex items-center gap-1"
                      >
                        <span>Order via Fiverr</span>
                        <ExternalLink className="w-3 h-3 text-slate-400" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Outreach Guarantee Info Box */}
            <div className="p-6 rounded-3xl bg-[#0A1020]/60 border border-white/8 backdrop-blur-xl">
              <div className="flex items-center gap-2 mb-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Our Quality Guarantee</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                All outreach is conducted manually with strict quality criteria: genuine organic traffic, contextual in-content dofollow placements, and zero automated spam networks.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div ref={formRef} className="lg:col-span-7">
            <div className="p-7 sm:p-10 rounded-3xl bg-[#0A1020]/85 backdrop-blur-2xl border border-white/15 shadow-2xl relative">
              {submitted ? (
                /* Clear, Transparent Form Status Display (No Fake Backend Simulation) */
                <div className="py-6 text-left space-y-6">
                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-300">
                    <CheckCircle2 className="w-6 h-6 shrink-0 text-cyan-400" />
                    <div>
                      <h4 className="font-heading font-bold text-base text-white">
                        Inquiry Prepared for Zulqarnain Latif
                      </h4>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Your message details have been formatted. A draft has been prepared in your email client.
                      </p>
                    </div>
                  </div>

                  {/* Summary Box */}
                  <div className="p-5 rounded-2xl bg-[#070B14] border border-white/10 space-y-2.5 text-xs text-slate-300 font-mono">
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-slate-500">Name:</span>
                      <span className="text-white font-semibold">{formData.name}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-slate-500">Email:</span>
                      <span className="text-white font-semibold">{formData.email}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-slate-500">Service:</span>
                      <span className="text-cyan-300">{formData.service}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-slate-500">Target Market:</span>
                      <span className="text-indigo-300">{formData.targetMarket}</span>
                    </div>
                    {formData.website && (
                      <div className="flex justify-between border-b border-white/5 pb-2">
                        <span className="text-slate-500">Website:</span>
                        <span className="text-white">{formData.website}</span>
                      </div>
                    )}
                    <div className="pt-1">
                      <span className="text-slate-500 block mb-1">Requirements:</span>
                      <p className="text-slate-300 font-sans italic bg-black/40 p-2.5 rounded-lg">
                        "{formData.message}"
                      </p>
                    </div>
                  </div>

                  {/* Integration Notice Note */}
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/8 text-[11px] text-slate-400 flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Integration Note:</strong> This frontend form is structured to connect directly to email endpoints such as Formspree or EmailJS upon deployment. You can copy the prepared summary below or reach out directly on Fiverr.
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={copyInquiryDetails}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-cyan-400" />}
                      <span>{copied ? 'Copied to Clipboard!' : 'Copy Inquiry Summary'}</span>
                    </button>

                    <a
                      href={FIVERR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#6C63FF] text-[#070B14] font-bold text-xs hover:text-black transition-colors cursor-pointer"
                    >
                      <span>Message on Fiverr</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-transparent border border-white/10 hover:border-white/20 text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer ml-auto"
                    >
                      <span>Reset Form</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Clean Contact Form */
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2"
                      >
                        Full Name <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Morgan"
                        className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 text-sm text-white placeholder-slate-500 transition-colors"
                      />
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2"
                      >
                        Email Address <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 text-sm text-white placeholder-slate-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Website URL */}
                  <div>
                    <label
                      htmlFor="contact-website"
                      className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2"
                    >
                      Website URL <span className="text-slate-500 text-[11px]">(Optional)</span>
                    </label>
                    <input
                      type="url"
                      id="contact-website"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      placeholder="https://yourbrand.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 text-sm text-white placeholder-slate-500 transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Service Needed Dropdown */}
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2"
                      >
                        Service Needed <span className="text-cyan-400">*</span>
                      </label>
                      <select
                        id="contact-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 text-sm text-white transition-colors cursor-pointer"
                      >
                        <option value="Guest Posting" className="bg-[#070B14] text-white">
                          Guest Posting
                        </option>
                        <option value="Link Insertions" className="bg-[#070B14] text-white">
                          Link Insertions
                        </option>
                        <option value="Blogger Outreach" className="bg-[#070B14] text-white">
                          Blogger Outreach
                        </option>
                        <option value="SaaS Link Building" className="bg-[#070B14] text-white">
                          SaaS Link Building
                        </option>
                        <option value="Publisher Outreach" className="bg-[#070B14] text-white">
                          Publisher Outreach
                        </option>
                        <option value="Other" className="bg-[#070B14] text-white">
                          Other
                        </option>
                      </select>
                    </div>

                    {/* Target Market Dropdown */}
                    <div>
                      <label
                        htmlFor="contact-market"
                        className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2"
                      >
                        Target Market <span className="text-cyan-400">*</span>
                      </label>
                      <select
                        id="contact-market"
                        value={formData.targetMarket}
                        onChange={(e) => setFormData({ ...formData, targetMarket: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 text-sm text-white transition-colors cursor-pointer"
                      >
                        <option value="USA" className="bg-[#070B14] text-white">
                          USA
                        </option>
                        <option value="UK" className="bg-[#070B14] text-white">
                          UK
                        </option>
                        <option value="Canada" className="bg-[#070B14] text-white">
                          Canada
                        </option>
                        <option value="Australia" className="bg-[#070B14] text-white">
                          Australia
                        </option>
                        <option value="UAE" className="bg-[#070B14] text-white">
                          UAE
                        </option>
                        <option value="Europe" className="bg-[#070B14] text-white">
                          Europe
                        </option>
                        <option value="Global" className="bg-[#070B14] text-white">
                          Global
                        </option>
                        <option value="Other" className="bg-[#070B14] text-white">
                          Other
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2"
                    >
                      Message <span className="text-cyan-400">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your niche, target pages, preferred market and link-building requirements."
                      className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 text-sm text-white placeholder-slate-500 transition-colors resize-none"
                    ></textarea>
                  </div>

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    id="contact-submit-btn"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#6C63FF] text-[#070B14] font-bold text-sm hover:text-black shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <span>Send Inquiry</span>
                    <Send className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] text-slate-500 text-center font-medium">
                    Strict privacy guaranteed. We never disclose client domains, campaigns, or strategic assets.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* ================================================== */}
        {/* 4. TRUST STRIP (EXACT PRESERVED METRICS) */}
        {/* ================================================== */}
        <div className="mb-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <div className="p-5 rounded-2xl bg-[#0A1020]/75 border border-white/8 backdrop-blur-xl text-center">
            <div className="font-heading font-bold text-2xl sm:text-3xl text-white">
              3+ Years Experience
            </div>
            <div className="text-xs text-cyan-400 font-medium mt-1">
              Hands-on Specialist Expertise
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#0A1020]/75 border border-white/8 backdrop-blur-xl text-center">
            <div className="font-heading font-bold text-2xl sm:text-3xl text-white">
              1,000+ Campaigns
            </div>
            <div className="text-xs text-indigo-400 font-medium mt-1">
              Managed Successfully
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#0A1020]/75 border border-white/8 backdrop-blur-xl text-center">
            <div className="font-heading font-bold text-2xl sm:text-3xl text-white">
              2,000+ Placements
            </div>
            <div className="text-xs text-emerald-400 font-medium mt-1">
              Permanent Live Links
            </div>
          </div>
        </div>

        {/* ================================================== */}
        {/* 5. FINAL CONVERSION MESSAGE & CTA */}
        {/* ================================================== */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#0A1020] via-[#0D152A] to-[#0A1020] border border-cyan-500/25 shadow-2xl text-center relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-white tracking-tight mb-3">
              Let's turn your outreach requirements into a focused link-building campaign.
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mb-6">
              Get in touch directly or start an order with full milestone protection.
            </p>

            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="final-fiverr-conversion-btn"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#6C63FF] text-[#070B14] font-bold text-xs hover:text-black transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] cursor-pointer"
            >
              <span>Hire Me on Fiverr</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
