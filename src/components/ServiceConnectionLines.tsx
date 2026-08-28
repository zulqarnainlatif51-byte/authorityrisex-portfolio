import React from 'react';

/**
 * Subtle animated connecting flow line between service cards
 * Displays smooth S-curve paths with traveling luminous pulses and micro-particles.
 */
export const ServiceConnectionLines: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="hidden lg:block absolute inset-0 pointer-events-none z-0 overflow-hidden"
    >
      <svg
        className="w-full h-full opacity-40"
        viewBox="0 0 1200 800"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Cyan to Violet Gradient for Path 1 */}
          <linearGradient id="flowGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.1" />
            <stop offset="30%" stopColor="#00E5FF" stopOpacity="0.55" />
            <stop offset="70%" stopColor="#6C63FF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#D946EF" stopOpacity="0.1" />
          </linearGradient>

          {/* Violet to Cyan Gradient for Path 2 (Return/Loop) */}
          <linearGradient id="flowGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D946EF" stopOpacity="0.1" />
            <stop offset="40%" stopColor="#6C63FF" stopOpacity="0.5" />
            <stop offset="80%" stopColor="#00E5FF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.1" />
          </linearGradient>

          {/* Glow Filters */}
          <filter id="glowSubtle" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Base connection path: Row 1 (Card 1 -> 2 -> 3) through S-curve to Row 2 (Card 4 -> 5 -> 6) */}
        {/* Row 1 Path */}
        <path
          d="M 200 240 C 350 210, 450 210, 600 240 C 750 270, 850 270, 1000 240"
          stroke="url(#flowGrad1)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
          className="animate-[pulse_4s_ease-in-out_infinite]"
        />

        {/* Transition Path between Row 1 and Row 2 */}
        <path
          d="M 1000 240 C 1120 320, 1120 480, 1000 560"
          stroke="url(#flowGrad1)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
          strokeOpacity="0.6"
        />

        {/* Row 2 Path */}
        <path
          d="M 1000 560 C 850 590, 750 590, 600 560 C 450 530, 350 530, 200 560"
          stroke="url(#flowGrad2)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
          className="animate-[pulse_4s_ease-in-out_infinite_1s]"
        />

        {/* Cross-linking subtle authority flow */}
        <path
          d="M 200 240 C 200 400, 200 400, 200 560"
          stroke="url(#flowGrad2)"
          strokeWidth="1"
          strokeDasharray="3 7"
          strokeOpacity="0.3"
        />
        <path
          d="M 600 240 C 600 400, 600 400, 600 560"
          stroke="url(#flowGrad1)"
          strokeWidth="1"
          strokeDasharray="3 7"
          strokeOpacity="0.35"
        />
      </svg>
    </div>
  );
};
