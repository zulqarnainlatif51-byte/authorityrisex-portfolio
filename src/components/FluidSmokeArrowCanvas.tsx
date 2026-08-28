import React, { useEffect, useRef } from 'react';

interface FluidSmokeArrowCanvasProps {
  hoveredStageIndex: number | null;
  activeStageIndex: number;
  className?: string;
}

interface SmokeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  growth: number;
  colorInner: string;
  colorOuter: string;
  rotation: number;
  rotSpeed: number;
  swirlAmp: number;
  swirlFreq: number;
  seed: number;
  type: 'core' | 'smoke' | 'cloud' | 'wisp';
}

interface ArrowEntity {
  progress: number;
  speed: number;
  baseColor: string;
  palette: string[];
  lastEmitDist: number;
  size: number;
  offsetX: number;
  offsetY: number;
  targetOffsetX: number;
  targetOffsetY: number;
}

const COLOR_PALETTES = [
  // Palette 1: Cyan -> Magenta -> Purple -> Blue -> Green
  [
    'rgba(0, 229, 255, 0.90)',   // cyan
    'rgba(56, 189, 248, 0.80)',  // sky blue
    'rgba(139, 92, 246, 0.85)',  // violet
    'rgba(217, 70, 239, 0.80)',  // magenta
    'rgba(16, 185, 129, 0.75)',  // emerald green
    'rgba(99, 102, 241, 0.85)',  // indigo
  ],
  // Palette 2: Electric Violet -> Green -> Cyan -> Pink
  [
    'rgba(168, 85, 247, 0.90)',  // purple
    'rgba(52, 211, 153, 0.80)',  // neon green
    'rgba(6, 182, 212, 0.85)',   // cyan
    'rgba(244, 63, 94, 0.75)',   // rose/pink
    'rgba(59, 130, 246, 0.80)',  // blue
    'rgba(234, 179, 8, 0.70)',   // amber/gold wisp
  ],
  // Palette 3: Deep Blue -> Cyan -> Purple -> Mint
  [
    'rgba(14, 165, 233, 0.90)',  // blue
    'rgba(0, 229, 255, 0.85)',   // bright cyan
    'rgba(124, 58, 237, 0.80)',  // deep purple
    'rgba(244, 114, 182, 0.75)', // pink
    'rgba(110, 231, 183, 0.80)', // mint green
  ],
];

export const FluidSmokeArrowCanvas: React.FC<FluidSmokeArrowCanvasProps> = ({
  hoveredStageIndex,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathHelperRef = useRef<SVGPathElement>(null);

  // Mouse / Pointer Physics State
  const mouseStateRef = useRef({
    isInside: false,
    virtualX: 600,
    virtualY: 310,
    targetVx: 0,
    targetVy: 0,
    lerpedVx: 0,
    lerpedVy: 0,
    speed: 0,
    lerpedSpeed: 0,
    lastEventTime: 0,
    lastScreenX: 0,
    lastScreenY: 0,
  });

  // Pointer Interaction Handler
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const isInside =
        e.clientX >= rect.left - 60 &&
        e.clientX <= rect.right + 60 &&
        e.clientY >= rect.top - 60 &&
        e.clientY <= rect.bottom + 60;

      const now = performance.now();
      const mState = mouseStateRef.current;
      const dt = Math.max(10, now - mState.lastEventTime);
      mState.lastEventTime = now;

      // Map to 1200 x 620 virtual canvas
      const relativeX = (e.clientX - rect.left) / rect.width;
      const relativeY = (e.clientY - rect.top) / rect.height;
      mState.virtualX = Math.max(0, Math.min(1200, relativeX * 1200));
      mState.virtualY = Math.max(0, Math.min(620, relativeY * 620));
      mState.isInside = isInside;

      const dx = e.clientX - mState.lastScreenX;
      const dy = e.clientY - mState.lastScreenY;
      mState.lastScreenX = e.clientX;
      mState.lastScreenY = e.clientY;

      const instantVx = (dx / dt) * 16.6 * 2.0;
      const instantVy = (dy / dt) * 16.6 * 2.0;

      const maxV = 35;
      mState.targetVx = Math.max(-maxV, Math.min(maxV, instantVx));
      mState.targetVy = Math.max(-maxV, Math.min(maxV, instantVy));
      mState.speed = Math.hypot(mState.targetVx, mState.targetVy);
    };

    const handlePointerLeave = () => {
      mouseStateRef.current.isInside = false;
      mouseStateRef.current.targetVx = 0;
      mouseStateRef.current.targetVy = 0;
      mouseStateRef.current.speed = 0;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pathElem = pathHelperRef.current;
    if (!pathElem) return;

    let pathLength = 0;
    try {
      pathLength = pathElem.getTotalLength();
    } catch {
      pathLength = 1500;
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isReducedMotion = motionQuery.matches;
    const handleMotion = (e: MediaQueryListEvent) => {
      isReducedMotion = e.matches;
    };
    motionQuery.addEventListener('change', handleMotion);

    // Responsive Canvas Resizing with internal resolution of 1200 x 620
    const VIRTUAL_WIDTH = 1200;
    const VIRTUAL_HEIGHT = 620;

    let animationId: number;
    let particles: SmokeParticle[] = [];

    // 3 Staggered Arrows traveling along the path
    const arrows: ArrowEntity[] = [
      {
        progress: 0.05,
        speed: 0.0014,
        baseColor: '#00E5FF',
        palette: COLOR_PALETTES[0],
        lastEmitDist: 0,
        size: 8,
        offsetX: 0,
        offsetY: 0,
        targetOffsetX: 0,
        targetOffsetY: 0,
      },
      {
        progress: 0.38,
        speed: 0.00135,
        baseColor: '#6C63FF',
        palette: COLOR_PALETTES[1],
        lastEmitDist: 0,
        size: 7.5,
        offsetX: 0,
        offsetY: 0,
        targetOffsetX: 0,
        targetOffsetY: 0,
      },
      {
        progress: 0.72,
        speed: 0.00145,
        baseColor: '#38BDF8',
        palette: COLOR_PALETTES[2],
        lastEmitDist: 0,
        size: 7,
        offsetX: 0,
        offsetY: 0,
        targetOffsetX: 0,
        targetOffsetY: 0,
      },
    ];

    let lastTime = performance.now();

    const emitSmokeFromArrow = (
      x: number,
      y: number,
      angle: number,
      arrow: ArrowEntity,
      isHoverBoosted: boolean,
      mouseInfluence: number,
      mouseVx: number,
      mouseVy: number
    ) => {
      const emitCount = isHoverBoosted || mouseInfluence > 0.3 ? 3 : 2;
      const palette = arrow.palette;

      // Calculate backwards tangent vector (tail direction)
      const tailAngle = angle + Math.PI;
      const backwardSpeed = 0.6 + Math.random() * 0.9;

      for (let i = 0; i < emitCount; i++) {
        // Pick dynamic organically blended colors
        const colorIdx1 = Math.floor(Math.random() * palette.length);
        const colorIdx2 = (colorIdx1 + 1 + Math.floor(Math.random() * 3)) % palette.length;

        // Spread angle around tail
        const spread = (Math.random() - 0.5) * 0.9;
        const pAngle = tailAngle + spread;
        const speed = backwardSpeed * (0.5 + Math.random() * 0.9);

        // Random lateral turbulence + mouse momentum carry
        let vx = Math.cos(pAngle) * speed + (Math.random() - 0.5) * 0.4;
        let vy = Math.sin(pAngle) * speed + (Math.random() - 0.5) * 0.4;

        if (mouseInfluence > 0.1) {
          vx += mouseVx * mouseInfluence * 0.25;
          vy += mouseVy * mouseInfluence * 0.25;
        }

        // Particle type distribution: mostly fluid smoke, plus soft clouds and wisps
        const randType = Math.random();
        let pType: 'core' | 'smoke' | 'cloud' | 'wisp' = 'smoke';
        let initialRadius = 7 + Math.random() * 6;
        let maxRadius = (isHoverBoosted || mouseInfluence > 0.3 ? 46 : 32) + Math.random() * 20;
        let maxLife = 50 + Math.random() * 35;

        if (randType < 0.25) {
          pType = 'cloud';
          initialRadius = 14 + Math.random() * 8;
          maxRadius = (isHoverBoosted || mouseInfluence > 0.3 ? 60 : 46) + Math.random() * 24;
          maxLife = 65 + Math.random() * 40;
        } else if (randType > 0.85) {
          pType = 'wisp';
          initialRadius = 3 + Math.random() * 3;
          maxRadius = 16 + Math.random() * 10;
          maxLife = 40 + Math.random() * 25;
        }

        particles.push({
          x: x - Math.cos(angle) * (2 + Math.random() * 6),
          y: y - Math.sin(angle) * (2 + Math.random() * 6),
          vx,
          vy,
          radius: initialRadius,
          maxRadius,
          life: maxLife,
          maxLife,
          growth: (maxRadius - initialRadius) / maxLife,
          colorInner: palette[colorIdx1],
          colorOuter: palette[colorIdx2],
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.04,
          swirlAmp: 0.8 + Math.random() * 1.4,
          swirlFreq: 0.04 + Math.random() * 0.04,
          seed: Math.random() * 100,
          type: pType,
        });
      }

      if (particles.length > 250) {
        particles.splice(0, particles.length - 250);
      }
    };

    const render = (currentTime: number) => {
      const dt = Math.min(32, currentTime - lastTime);
      lastTime = currentTime;

      // Handle canvas resolution
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const targetWidth = Math.floor(rect.width * dpr);
      const targetHeight = Math.floor(rect.height * dpr);

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      ctx.save();
      ctx.scale((canvas.width / VIRTUAL_WIDTH), (canvas.height / VIRTUAL_HEIGHT));
      ctx.clearRect(0, 0, VIRTUAL_WIDTH, VIRTUAL_HEIGHT);

      if (isReducedMotion) {
        ctx.restore();
        animationId = requestAnimationFrame(render);
        return;
      }

      const isHovered = hoveredStageIndex !== null;

      // Mouse Physics Lerping
      const mState = mouseStateRef.current;
      const lerpFactor = 0.08;
      mState.lerpedVx += (mState.targetVx - mState.lerpedVx) * lerpFactor;
      mState.lerpedVy += (mState.targetVy - mState.lerpedVy) * lerpFactor;
      mState.lerpedSpeed += (mState.speed - mState.lerpedSpeed) * lerpFactor;

      mState.targetVx *= 0.90;
      mState.targetVy *= 0.90;
      mState.speed *= 0.90;

      const cursorX = mState.virtualX;
      const cursorY = mState.virtualY;
      const currentSpeed = mState.lerpedSpeed;
      const mouseRadius = 300;

      // 1. UPDATE AND ADVANCE ARROWS ALONG SVG PATH WITH INTERACTION
      const arrowPositions: { x: number; y: number; angle: number; arrow: ArrowEntity }[] = [];

      arrows.forEach((arrow) => {
        let effectiveSpeed = isHovered ? arrow.speed * 0.75 : arrow.speed;

        const currentDist = arrow.progress * pathLength;
        const aheadDist = Math.min(pathLength, currentDist + 3);
        const behindDist = Math.max(0, currentDist - 3);

        let pt = { x: 0, y: 0 };
        let ptAhead = { x: 0, y: 0 };
        let ptBehind = { x: 0, y: 0 };

        try {
          pt = pathElem.getPointAtLength(currentDist);
          ptAhead = pathElem.getPointAtLength(aheadDist);
          ptBehind = pathElem.getPointAtLength(behindDist);
        } catch {
          pt = { x: 100 + arrow.progress * 1000, y: 300 };
          ptAhead = { x: pt.x + 2, y: pt.y };
          ptBehind = { x: pt.x - 2, y: pt.y };
        }

        const baseAngle = Math.atan2(ptAhead.y - ptBehind.y, ptAhead.x - ptBehind.x);

        let arrowInfluence = 0;
        if (mState.isInside) {
          const distToCursor = Math.hypot(pt.x - cursorX, pt.y - cursorY);
          if (distToCursor < mouseRadius) {
            const proximity = 1 - distToCursor / mouseRadius;
            arrowInfluence = proximity;

            // Velocity alignment acceleration
            const dirX = Math.cos(baseAngle);
            const dirY = Math.sin(baseAngle);
            const dot = dirX * mState.lerpedVx + dirY * mState.lerpedVy;
            if (dot > 0) {
              effectiveSpeed += dot * 0.00015 * proximity;
            }

            arrow.targetOffsetX = mState.lerpedVx * proximity * 1.8 + (cursorX - pt.x) * proximity * 0.05;
            arrow.targetOffsetY = mState.lerpedVy * proximity * 1.8 + (cursorY - pt.y) * proximity * 0.05;
          } else {
            arrow.targetOffsetX = 0;
            arrow.targetOffsetY = 0;
          }
        } else {
          arrow.targetOffsetX = 0;
          arrow.targetOffsetY = 0;
        }

        arrow.offsetX += (arrow.targetOffsetX - arrow.offsetX) * 0.08;
        arrow.offsetY += (arrow.targetOffsetY - arrow.offsetY) * 0.08;

        arrow.progress = (arrow.progress + effectiveSpeed * (dt / 16.6)) % 1.0;

        const finalX = pt.x + arrow.offsetX;
        const finalY = pt.y + arrow.offsetY;
        const angle = baseAngle + arrow.offsetY * 0.008;

        arrowPositions.push({ x: finalX, y: finalY, angle, arrow });

        emitSmokeFromArrow(
          finalX,
          finalY,
          angle,
          arrow,
          isHovered,
          arrowInfluence,
          mState.lerpedVx,
          mState.lerpedVy
        );
      });

      // 2. RENDER MULTI-COLOR FLOWING SMOKE & CLOUD PUFFS WITH FLUID MOUSE WAKE
      ctx.globalCompositeOperation = 'screen';

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dt / 16.6;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const progress = 1 - p.life / p.maxLife;
        const swirl = Math.sin(currentTime * p.swirlFreq * 0.05 + p.seed) * p.swirlAmp;

        // Fluid mouse force
        if (mState.isInside && currentSpeed > 0.05) {
          const dx = p.x - cursorX;
          const dy = p.y - cursorY;
          const distToCursor = Math.hypot(dx, dy);

          if (distToCursor < mouseRadius) {
            const proximity = 1 - distToCursor / mouseRadius;
            const factor = proximity * Math.min(2.5, currentSpeed * 0.12);

            p.vx += mState.lerpedVx * factor * 0.35;
            p.vy += mState.lerpedVy * factor * 0.35;

            const perpX = -mState.lerpedVy;
            const perpY = mState.lerpedVx;
            p.vx += perpX * factor * 0.18;
            p.vy += perpY * factor * 0.18;

            if (distToCursor > 10) {
              p.vx += (dx / distToCursor) * factor * 0.2;
              p.vy += (dy / distToCursor) * factor * 0.2;
            }

            p.rotSpeed += (mState.lerpedVx * 0.0008 - mState.lerpedVy * 0.0008) * proximity;
            p.radius = Math.min(p.maxRadius * 1.35, p.radius + factor * 0.5);
          }
        }

        p.x += p.vx + Math.cos(p.rotation) * swirl * 0.28 + mState.lerpedVx * 0.03;
        p.y += p.vy + Math.sin(p.rotation) * swirl * 0.28 + mState.lerpedVy * 0.03;

        p.vx *= 0.96;
        p.vy *= 0.96;

        p.radius = Math.min(p.maxRadius, p.radius + p.growth * (dt / 16.6));
        p.rotation += p.rotSpeed;

        let alpha = 1;
        if (progress < 0.15) {
          alpha = progress / 0.15;
        } else {
          alpha = Math.max(0, 1 - Math.pow((progress - 0.15) / 0.85, 1.4));
        }

        const isNear = Math.hypot(p.x - cursorX, p.y - cursorY) < mouseRadius;
        const currentOpacity = (isHovered || (isNear && mState.isInside)) ? alpha * 0.85 : alpha * 0.65;

        const grad = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          Math.max(1, p.radius)
        );

        grad.addColorStop(0, p.colorInner.replace(/[\d.]+\)$/, `${currentOpacity})`));
        grad.addColorStop(0.35, p.colorOuter.replace(/[\d.]+\)$/, `${currentOpacity * 0.7})`));
        grad.addColorStop(0.7, p.colorInner.replace(/[\d.]+\)$/, `${currentOpacity * 0.3})`));
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          Math.max(1, p.radius),
          Math.max(1, p.radius * (0.8 + Math.sin(p.seed + progress * 4) * 0.2)),
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.restore();
      }

      // 3. RENDER REFINED CRISP ARROWS & LUMINOUS ARROWHEADS
      ctx.globalCompositeOperation = 'source-over';

      arrowPositions.forEach(({ x, y, angle, arrow }) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);

        // Core bright energy aura right under arrow
        const coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, 18);
        coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        coreGrad.addColorStop(0.3, arrow.baseColor);
        coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fill();

        // Refined Sleek Arrowhead Shape: Pointing forward (+X)
        const size = arrow.size;
        ctx.beginPath();
        ctx.moveTo(size * 1.5, 0);                 // Tip
        ctx.lineTo(-size * 1.2, -size * 0.85);     // Top barb
        ctx.lineTo(-size * 0.6, 0);                // Inner notch
        ctx.lineTo(-size * 1.2, size * 0.85);      // Bottom barb
        ctx.closePath();

        // Arrow Gradient Fill
        const arrowGrad = ctx.createLinearGradient(-size, 0, size * 1.5, 0);
        arrowGrad.addColorStop(0, arrow.baseColor);
        arrowGrad.addColorStop(0.7, '#FFFFFF');
        arrowGrad.addColorStop(1, '#FFFFFF');

        ctx.fillStyle = arrowGrad;
        ctx.shadowColor = arrow.baseColor;
        ctx.shadowBlur = isHovered ? 14 : 8;
        ctx.fill();

        ctx.lineWidth = 1.2;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.stroke();

        ctx.restore();
      });

      ctx.restore();
      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      motionQuery.removeEventListener('change', handleMotion);
      cancelAnimationFrame(animationId);
    };
  }, [hoveredStageIndex]);

  // Exact matching SVG Cubic Bezier Spline
  const svgCurvePath =
    'M 100 120 C 230 100, 310 90, 420 90 C 560 90, 640 105, 760 120 C 900 135, 1020 120, 1080 190 C 1140 260, 1000 350, 860 390 C 720 430, 620 430, 500 440 C 370 450, 240 450, 150 490';

  return (
    <>
      <svg className="sr-only" aria-hidden="true">
        <path ref={pathHelperRef} d={svgCurvePath} />
      </svg>

      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full pointer-events-none z-10 ${className}`}
      />
    </>
  );
};
