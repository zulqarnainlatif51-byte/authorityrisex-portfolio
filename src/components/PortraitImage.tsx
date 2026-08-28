import React, { useState, useEffect, useRef } from 'react';
import { Camera, ShieldCheck, Upload, User, Sparkles, RefreshCw, CheckCircle2 } from 'lucide-react';
import { BRAND_CONFIG } from '../data/content';

interface PortraitImageProps {
  className?: string;
  size?: 'hero' | 'about' | 'compact';
  showBadge?: boolean;
}

export const PortraitImage: React.FC<PortraitImageProps> = ({
  className = '',
  size = 'hero',
  showBadge = true,
}) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Candidate file paths that the user might have uploaded or placed in public/assets
  const candidatePaths = [
    '/zulqarnain-latif.jpg',
    '/zulqarnain-latif.png',
    '/zulqarnain.jpg',
    '/zulqarnain.png',
    '/portrait.jpg',
    '/portrait.png',
    '/profile.jpg',
    '/profile.png',
    '/assets/zulqarnain.jpg',
    '/assets/portrait.jpg',
    '/assets/profile.jpg',
  ];

  useEffect(() => {
    // Check if custom uploaded photo is stored in localStorage
    const storedPhoto = localStorage.getItem('authorityrisex_profile_photo');
    if (storedPhoto) {
      setImageSrc(storedPhoto);
      setLoadError(false);
      return;
    }

    // Otherwise try candidate paths
    let currentIdx = 0;
    const testImage = (path: string) => {
      const img = new Image();
      img.src = path;
      img.onload = () => {
        setImageSrc(path);
        setLoadError(false);
      };
      img.onerror = () => {
        currentIdx++;
        if (currentIdx < candidatePaths.length) {
          testImage(candidatePaths[currentIdx]);
        } else {
          setLoadError(true);
        }
      };
    };

    testImage(candidatePaths[0]);
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setImageSrc(result);
          setLoadError(false);
          try {
            localStorage.setItem('authorityrisex_profile_photo', result);
          } catch (err) {
            console.warn('Storage quota exceeded for photo, kept in memory session');
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setImageSrc(result);
          setLoadError(false);
          try {
            localStorage.setItem('authorityrisex_profile_photo', result);
          } catch (err) {
            console.warn('Storage quota exceeded for photo');
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const dimensions = {
    hero: 'w-72 h-88 sm:w-84 sm:h-104 md:w-96 md:h-116',
    about: 'w-56 h-72 sm:w-64 sm:h-80',
    compact: 'w-24 h-24 sm:w-28 sm:h-28',
  }[size];

  return (
    <div
      className={`relative group ${dimensions} ${className}`}
      id={`portrait-${size}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      {/* Outer Studio Rim Lighting & Dual Radial Aura */}
      <div className="absolute -inset-2 bg-gradient-to-tr from-[#00E5FF]/35 via-[#6C63FF]/30 to-[#D946EF]/25 rounded-[2rem] blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

      {/* Outer Thin Glass Ring */}
      <div className="absolute -inset-1 rounded-[1.75rem] border border-cyan-400/30 group-hover:border-cyan-400/60 transition-colors duration-500 pointer-events-none"></div>

      {/* Main Studio Frame Container */}
      <div className="relative w-full h-full rounded-3xl overflow-hidden bg-gradient-to-b from-[#0F172A] via-[#0A1020] to-[#070B14] border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center justify-center">
        
        {/* Optical Glass Sheen Sweep on Hover */}
        <div
          aria-hidden="true"
          className="absolute -inset-x-full top-0 h-full w-[200%] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent -translate-x-full group-hover:translate-x-1/2 transition-transform duration-1000 ease-out pointer-events-none z-20"
        ></div>

        {imageSrc && !loadError ? (
          /* Enhanced High-Definition Portrait Display */
          <div className="relative w-full h-full">
            <img
              src={imageSrc}
              alt="Zulqarnain Latif - SEO Outreach Specialist"
              loading={size === 'hero' ? 'eager' : 'lazy'}
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 filter contrast-[1.06] brightness-[1.02] saturate-[1.05]"
              referrerPolicy="no-referrer"
              onError={() => setLoadError(true)}
            />

            {/* Subtle Vignette & Studio Depth Shadows */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-black/20 pointer-events-none"></div>
            <div className="absolute inset-0 ring-1 ring-inset ring-white/15 rounded-3xl pointer-events-none"></div>
          </div>
        ) : (
          /* High-End Executive Specialist Monogram & Studio Avatar Frame */
          <div className="relative w-full h-full flex flex-col items-center justify-between p-6 bg-[#0B132B]/95 text-center select-none">
            {/* Ambient Background Grid & Radial Cyan Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(#00E5FF_1px,transparent_1px)] [background-size:16px_16px] opacity-20"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-tr from-cyan-500/20 via-indigo-500/20 to-transparent rounded-full blur-2xl pointer-events-none"></div>

            {/* Top Status Indicator */}
            <div className="relative z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold backdrop-blur-md shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Available for New Campaigns</span>
            </div>

            {/* Center Studio Monogram */}
            <div className="relative z-10 flex flex-col items-center justify-center my-auto">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-[#00E5FF]/25 via-[#6C63FF]/25 to-[#0A1020] border-2 border-cyan-400/40 group-hover:border-cyan-400/80 flex items-center justify-center shadow-xl shadow-cyan-950/60 mb-3.5 group-hover:scale-105 transition-all duration-300">
                <span className="font-heading font-black text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-indigo-300 tracking-wider">
                  ZL
                </span>
                <div className="absolute -bottom-2 -right-2 p-1.5 rounded-xl bg-[#070B14] border border-cyan-400/50 text-cyan-400 shadow-md">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </div>
              <h3 className="font-heading font-bold text-lg sm:text-xl text-white tracking-wide">
                {BRAND_CONFIG.specialistName}
              </h3>
              <p className="text-xs text-cyan-300 font-semibold tracking-wide mt-0.5">
                SEO Outreach Specialist
              </p>
            </div>

            {/* Bottom Quick-Action Prompt */}
            <div className="relative z-10 w-full">
              <button
                type="button"
                onClick={triggerUpload}
                className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 hover:border-cyan-400/50 text-xs font-semibold text-white transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-cyan-950/50"
                title="Select or drag-and-drop your photograph here"
              >
                <Upload className="w-3.5 h-3.5 text-cyan-400" />
                <span>Upload Personal Picture</span>
              </button>
            </div>
          </div>
        )}

        {/* Hidden file input for photo upload */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          accept="image/*"
          className="hidden"
          aria-label="Upload profile photograph"
        />

        {/* Floating Quick Action Overlay Buttons (when image is loaded) */}
        {imageSrc && !loadError && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-30">
            <button
              type="button"
              onClick={triggerUpload}
              className="p-2 rounded-xl bg-black/70 hover:bg-black/90 backdrop-blur-md border border-white/25 text-white/90 hover:text-white transition-all cursor-pointer text-xs flex items-center gap-1.5 shadow-lg"
              title="Change / Update personal picture"
            >
              <Camera className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline font-medium text-[11px]">Enhance / Change</span>
            </button>
          </div>
        )}

        {/* Bottom Specialist Name Badge */}
        {showBadge && (
          <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-[#0A1020]/92 backdrop-blur-xl border border-white/15 shadow-xl">
            <div>
              <div className="text-xs font-bold text-white tracking-wide font-heading flex items-center gap-1.5">
                <span>{BRAND_CONFIG.specialistName}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              </div>
              <div className="text-[10px] text-cyan-300 font-medium tracking-wide">
                SEO Outreach Specialist
              </div>
            </div>
            <div className="flex items-center gap-1 text-[10px] px-2.5 py-1 rounded-lg bg-cyan-400/10 text-cyan-300 border border-cyan-400/25 font-semibold font-mono">
              <ShieldCheck className="w-3 h-3 text-cyan-400" />
              3+ Yrs Exp
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

