import React, { useEffect, useRef, useState } from 'react';

export interface FlowingEnergyBackgroundProps {
  intensity?: 'subtle' | 'medium' | 'strong';
  speed?: 'slow' | 'medium' | 'fast';
  opacity?: 'faint' | 'subtle' | 'medium';
  pathCount?: number;
  particleCount?: number;
  interactive?: boolean;
  preset?: 'hero' | 'services' | 'portfolio' | 'process' | 'quality' | 'about' | 'contact' | 'default';
  className?: string;
}

interface SmokePuff {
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

interface ArrowStream {
  progress: number;
  speed: number;
  size: number;
  baseColor: string;
  palette: string[];
  pathIndex: number;
  offsetX: number;
  offsetY: number;
  targetOffsetX: number;
  targetOffsetY: number;
}

// Multi-color organic smoke palettes (Cyan, Blue, Violet, Purple, Magenta, Green, Emerald)
const COLOR_PALETTES = [
  // Multi-color spectrum 1: Cyan -> Magenta -> Purple -> Blue -> Emerald Green
  [
    'rgba(0, 229, 255, 0.90)',   // cyan
    'rgba(56, 189, 248, 0.80)',  // sky blue
    'rgba(139, 92, 246, 0.85)',  // violet
    'rgba(217, 70, 239, 0.80)',  // magenta
    'rgba(16, 185, 129, 0.75)',  // emerald green
    'rgba(99, 102, 241, 0.85)',  // indigo
  ],
  // Multi-color spectrum 2: Purple -> Green -> Cyan -> Pink -> Amber
  [
    'rgba(168, 85, 247, 0.90)',  // purple
    'rgba(52, 211, 153, 0.80)',  // neon/emerald green
    'rgba(6, 182, 212, 0.85)',   // cyan
    'rgba(244, 63, 94, 0.75)',   // magenta/rose
    'rgba(59, 130, 246, 0.80)',  // electric blue
    'rgba(245, 158, 11, 0.70)',  // amber accent
  ],
  // Multi-color spectrum 3: Deep Blue -> Mint -> Bright Cyan -> Violet
  [
    'rgba(14, 165, 233, 0.90)',  // bright sky
    'rgba(0, 229, 255, 0.85)',   // cyan
    'rgba(124, 58, 237, 0.80)',  // deep violet
    'rgba(236, 72, 153, 0.75)',  // pink/magenta
    'rgba(110, 231, 183, 0.80)', // mint green
  ],
];

// Reusable natural flowing SVG Spline coordinates across a 1400 x 700 virtual stage
const PRESET_PATH_DEFINITIONS: Record<string, string[]> = {
  hero: [
    'M -80 180 C 240 70, 520 280, 840 140 C 1080 50, 1260 210, 1480 130',
    'M -80 390 C 260 510, 540 270, 880 430 C 1120 530, 1300 320, 1480 400',
    'M 40 560 C 340 370, 680 540, 1000 290 C 1220 160, 1360 270, 1480 210',
  ],
  services: [
    'M -60 160 C 300 80, 600 280, 900 130 C 1120 40, 1300 220, 1460 180',
    'M -60 440 C 280 520, 620 340, 940 480 C 1160 560, 1320 380, 1460 420',
  ],
  portfolio: [
    'M 80 120 C 240 80, 360 90, 480 90 C 640 90, 740 110, 880 130 C 1040 150, 1140 130, 1200 200 C 1240 290, 1080 370, 920 410 C 760 450, 640 440, 500 450 C 350 460, 220 470, 100 500',
  ],
  process: [
    'M -50 140 C 280 90, 580 220, 880 120 C 1120 40, 1320 200, 1480 160',
    'M -50 460 C 260 360, 560 500, 880 380 C 1120 280, 1320 440, 1480 390',
  ],
  quality: [
    'M -60 220 C 320 120, 640 360, 960 180 C 1180 80, 1340 260, 1460 200',
    'M 20 520 C 360 380, 680 560, 1000 340 C 1200 220, 1360 380, 1460 310',
  ],
  about: [
    'M -60 180 C 300 100, 600 320, 920 160 C 1160 60, 1320 240, 1460 190',
    'M -60 420 C 280 500, 600 300, 920 440 C 1160 520, 1320 340, 1460 390',
  ],
  contact: [
    'M -60 140 C 280 60, 580 260, 880 110 C 1120 30, 1320 210, 1460 160',
    'M -60 480 C 280 380, 600 540, 920 400 C 1160 300, 1320 480, 1460 420',
  ],
  default: [
    'M -60 180 C 300 100, 600 300, 900 150 C 1140 60, 1320 240, 1460 180',
    'M -60 420 C 280 500, 600 320, 920 460 C 1160 540, 1320 360, 1460 400',
  ],
};

export const FlowingEnergyBackground: React.FC<FlowingEnergyBackgroundProps> = ({
  intensity = 'medium',
  speed = 'medium',
  opacity = 'subtle',
  pathCount,
  preset = 'default',
  interactive = true,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathHelperContainerRef = useRef<SVGSVGElement>(null);
  const [isInView, setIsInView] = useState(true);

  // Mouse / Pointer Physics State Refs
  const mouseStateRef = useRef({
    isInside: false,
    virtualX: 700,
    virtualY: 350,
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

  // Determine configuration based on props & preset
  const pathsToUse = PRESET_PATH_DEFINITIONS[preset] || PRESET_PATH_DEFINITIONS.default;
  const effectivePathCount = pathCount || pathsToUse.length;
  const activePaths = pathsToUse.slice(0, effectivePathCount);

  // Speed multiplier
  const speedMult = speed === 'fast' ? 1.4 : speed === 'slow' ? 0.7 : 1.0;

  // Opacity & Intensity scale
  const opacityScale =
    opacity === 'faint'
      ? 0.35
      : opacity === 'medium'
      ? 0.75
      : 0.55; // subtle default

  const intensityMult =
    intensity === 'strong' ? 1.35 : intensity === 'subtle' ? 0.75 : 1.0;

  // Pointer Interaction Handler attached to window/container
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !interactive) return;

    // Check for touch / coarse pointer
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;

    const handlePointerMove = (e: MouseEvent) => {
      if (!isInView) return;

      const rect = container.getBoundingClientRect();
      const isInside =
        e.clientX >= rect.left - 80 &&
        e.clientX <= rect.right + 80 &&
        e.clientY >= rect.top - 80 &&
        e.clientY <= rect.bottom + 80;

      const now = performance.now();
      const mState = mouseStateRef.current;
      const dt = Math.max(10, now - mState.lastEventTime);
      mState.lastEventTime = now;

      // Convert screen coords to 1400x700 virtual canvas coordinates
      const relativeX = (e.clientX - rect.left) / rect.width;
      const relativeY = (e.clientY - rect.top) / rect.height;
      mState.virtualX = Math.max(0, Math.min(1400, relativeX * 1400));
      mState.virtualY = Math.max(0, Math.min(700, relativeY * 700));
      mState.isInside = isInside;

      // Calculate instantaneous mouse velocity in virtual pixels per 16ms frame
      const dx = e.clientX - mState.lastScreenX;
      const dy = e.clientY - mState.lastScreenY;
      mState.lastScreenX = e.clientX;
      mState.lastScreenY = e.clientY;

      const instantVx = (dx / dt) * 16.6 * 2.2;
      const instantVy = (dy / dt) * 16.6 * 2.2;

      // Clamp velocity to prevent extreme jerking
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
  }, [isInView, interactive]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Viewport Intersection Observer to pause rendering when off-screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const pathContainer = pathHelperContainerRef.current;
    if (!canvas || !pathContainer) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Read SVG path elements
    const pathElements = Array.from(
      pathContainer.querySelectorAll('path')
    ) as SVGPathElement[];
    if (pathElements.length === 0) return;

    const pathLengths: number[] = pathElements.map((p: SVGPathElement) => {
      try {
        return p.getTotalLength();
      } catch {
        return 1500;
      }
    });

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isReducedMotion = motionQuery.matches;
    const handleMotion = (e: MediaQueryListEvent) => {
      isReducedMotion = e.matches;
    };
    motionQuery.addEventListener('change', handleMotion);

    const VIRTUAL_WIDTH = 1400;
    const VIRTUAL_HEIGHT = 700;

    let animationId: number;
    let particles: SmokePuff[] = [];

    // Create moving Arrow Streams (1 to 2 arrows per active path)
    const arrowStreams: ArrowStream[] = [];
    activePaths.forEach((_, pathIdx) => {
      const palette = COLOR_PALETTES[pathIdx % COLOR_PALETTES.length];
      // Lead Arrow
      arrowStreams.push({
        progress: (pathIdx * 0.33) % 1.0,
        speed: (0.0011 + pathIdx * 0.0002) * speedMult,
        size: preset === 'hero' ? 7.5 : 6.5,
        baseColor: pathIdx % 2 === 0 ? '#00E5FF' : '#6C63FF',
        palette,
        pathIndex: pathIdx,
        offsetX: 0,
        offsetY: 0,
        targetOffsetX: 0,
        targetOffsetY: 0,
      });

      // Secondary Staggered Arrow on larger/hero presets
      if (preset === 'hero' || intensity === 'strong') {
        arrowStreams.push({
          progress: (pathIdx * 0.33 + 0.5) % 1.0,
          speed: (0.00095 + pathIdx * 0.00015) * speedMult,
          size: 6,
          baseColor: '#38BDF8',
          palette: COLOR_PALETTES[(pathIdx + 1) % COLOR_PALETTES.length],
          pathIndex: pathIdx,
          offsetX: 0,
          offsetY: 0,
          targetOffsetX: 0,
          targetOffsetY: 0,
        });
      }
    });

    let lastTime = performance.now();

    // Helper: Emit multi-color fluid smoke puffs attached to arrow
    const emitSmokeFromArrow = (
      x: number,
      y: number,
      angle: number,
      arrow: ArrowStream,
      mouseInfluence: number,
      mouseVx: number,
      mouseVy: number
    ) => {
      const emitCount = mouseInfluence > 0.3 ? 3 : 2;
      const palette = arrow.palette;
      const tailAngle = angle + Math.PI; // back direction
      const backwardSpeed = (0.55 + Math.random() * 0.75) * speedMult;

      for (let i = 0; i < emitCount; i++) {
        const colorIdx1 = Math.floor(Math.random() * palette.length);
        const colorIdx2 = (colorIdx1 + 1 + Math.floor(Math.random() * 3)) % palette.length;

        // Angle spread around the tail
        const spread = (Math.random() - 0.5) * 0.85;
        const pAngle = tailAngle + spread;
        const speed = backwardSpeed * (0.6 + Math.random() * 0.8);

        // Natural exhaust velocity + mouse wake carry
        let vx = Math.cos(pAngle) * speed + (Math.random() - 0.5) * 0.3;
        let vy = Math.sin(pAngle) * speed + (Math.random() - 0.5) * 0.3;

        if (mouseInfluence > 0.1) {
          vx += mouseVx * mouseInfluence * 0.25;
          vy += mouseVy * mouseInfluence * 0.25;
        }

        // Organic particle types
        const rand = Math.random();
        let pType: 'core' | 'smoke' | 'cloud' | 'wisp' = 'smoke';
        let initialRadius = 6 + Math.random() * 6;
        let maxRadius = (mouseInfluence > 0.3 ? 42 : 28) * intensityMult + Math.random() * 16;
        let maxLife = (45 + Math.random() * 30) / speedMult;

        if (rand < 0.28) {
          pType = 'cloud';
          initialRadius = 12 + Math.random() * 8;
          maxRadius = (mouseInfluence > 0.3 ? 56 : 42) * intensityMult + Math.random() * 20;
          maxLife = (55 + Math.random() * 35) / speedMult;
        } else if (rand > 0.82) {
          pType = 'wisp';
          initialRadius = 3 + Math.random() * 3;
          maxRadius = 14 * intensityMult + Math.random() * 8;
          maxLife = (35 + Math.random() * 20) / speedMult;
        }

        particles.push({
          x: x - Math.cos(angle) * (2 + Math.random() * 5),
          y: y - Math.sin(angle) * (2 + Math.random() * 5),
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
          rotSpeed: (Math.random() - 0.5) * 0.035,
          swirlAmp: 0.7 + Math.random() * 1.2,
          swirlFreq: 0.035 + Math.random() * 0.035,
          seed: Math.random() * 100,
          type: pType,
        });
      }

      // Memory and frame rate safety
      const maxParticleLimit = preset === 'hero' ? 240 : 180;
      if (particles.length > maxParticleLimit) {
        particles.splice(0, particles.length - maxParticleLimit);
      }
    };

    const render = (currentTime: number) => {
      if (!isInView) {
        animationId = requestAnimationFrame(render);
        return;
      }

      const dt = Math.min(32, currentTime - lastTime);
      lastTime = currentTime;

      // Handle physical vs virtual canvas resolution
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const targetWidth = Math.floor(rect.width * dpr);
      const targetHeight = Math.floor(rect.height * dpr);

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      ctx.save();
      ctx.scale(canvas.width / VIRTUAL_WIDTH, canvas.height / VIRTUAL_HEIGHT);
      ctx.clearRect(0, 0, VIRTUAL_WIDTH, VIRTUAL_HEIGHT);

      if (isReducedMotion) {
        ctx.restore();
        animationId = requestAnimationFrame(render);
        return;
      }

      // --- SMOOTH MOUSE PHYSICS LERP & DECAY ---
      const mState = mouseStateRef.current;
      const lerpFactor = 0.08; // smooth spring easing
      mState.lerpedVx += (mState.targetVx - mState.lerpedVx) * lerpFactor;
      mState.lerpedVy += (mState.targetVy - mState.lerpedVy) * lerpFactor;
      mState.lerpedSpeed += (mState.speed - mState.lerpedSpeed) * lerpFactor;

      // Exponential decay of target velocity when mouse stops
      mState.targetVx *= 0.90;
      mState.targetVy *= 0.90;
      mState.speed *= 0.90;

      const cursorX = mState.virtualX;
      const cursorY = mState.virtualY;
      const currentSpeed = mState.lerpedSpeed;
      const mouseInfluenceRadius = preset === 'hero' ? 340 : 280;

      // 1. UPDATE AND ADVANCE ARROWS
      const arrowPositions: { x: number; y: number; angle: number; arrow: ArrowStream }[] = [];

      arrowStreams.forEach((arrow) => {
        const pathElem = pathElements[arrow.pathIndex % pathElements.length];
        const pathLength = pathLengths[arrow.pathIndex % pathLengths.length];

        // Advance arrow progress
        let effSpeed = arrow.speed;

        // Path coordinates
        const currentDist = arrow.progress * pathLength;
        const aheadDist = Math.min(pathLength, currentDist + 4);
        const behindDist = Math.max(0, currentDist - 4);

        let pt = { x: 0, y: 0 };
        let ptAhead = { x: 0, y: 0 };
        let ptBehind = { x: 0, y: 0 };

        try {
          pt = pathElem.getPointAtLength(currentDist);
          ptAhead = pathElem.getPointAtLength(aheadDist);
          ptBehind = pathElem.getPointAtLength(behindDist);
        } catch {
          pt = { x: 100 + arrow.progress * 1200, y: 300 };
          ptAhead = { x: pt.x + 2, y: pt.y };
          ptBehind = { x: pt.x - 2, y: pt.y };
        }

        const baseAngle = Math.atan2(ptAhead.y - ptBehind.y, ptAhead.x - ptBehind.x);

        // Interactive Mouse Influence on Arrow
        let arrowMouseInfluence = 0;
        if (mState.isInside) {
          const distToCursor = Math.hypot(pt.x - cursorX, pt.y - cursorY);
          if (distToCursor < mouseInfluenceRadius) {
            const proximity = 1 - distToCursor / mouseInfluenceRadius;
            arrowMouseInfluence = proximity;

            // 1. Velocity Alignment: If mouse is moving in arrow's direction, accelerate!
            const arrowDirX = Math.cos(baseAngle);
            const arrowDirY = Math.sin(baseAngle);
            const dot = arrowDirX * mState.lerpedVx + arrowDirY * mState.lerpedVy;
            if (dot > 0) {
              effSpeed += (dot * 0.00012) * proximity;
            }

            // 2. Lateral Deflection & Wake Displacement: Arrow gently responds to mouse movement
            const wakeFactor = preset === 'hero' ? 2.0 : 1.4;
            arrow.targetOffsetX = mState.lerpedVx * proximity * wakeFactor + (cursorX - pt.x) * proximity * 0.05;
            arrow.targetOffsetY = mState.lerpedVy * proximity * wakeFactor + (cursorY - pt.y) * proximity * 0.05;
          } else {
            arrow.targetOffsetX = 0;
            arrow.targetOffsetY = 0;
          }
        } else {
          arrow.targetOffsetX = 0;
          arrow.targetOffsetY = 0;
        }

        // Spring smooth arrow offset back to natural spline
        arrow.offsetX += (arrow.targetOffsetX - arrow.offsetX) * 0.08;
        arrow.offsetY += (arrow.targetOffsetY - arrow.offsetY) * 0.08;

        // Apply progress step
        arrow.progress = (arrow.progress + effSpeed * (dt / 16.6)) % 1.0;

        // Final Arrow position with interactive displacement
        const finalX = pt.x + arrow.offsetX;
        const finalY = pt.y + arrow.offsetY;

        // Angle tilts slightly into the displacement velocity
        const angle = baseAngle + (arrow.offsetY * 0.008);

        arrowPositions.push({ x: finalX, y: finalY, angle, arrow });

        emitSmokeFromArrow(
          finalX,
          finalY,
          angle,
          arrow,
          arrowMouseInfluence,
          mState.lerpedVx,
          mState.lerpedVy
        );
      });

      // 2. RENDER MULTI-COLOR FLOWING SMOKE WITH INTERACTIVE FLUID DYNAMICS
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

        // --- FLUID LIQUID MOUSE INTERACTION ON SMOKE PARTICLES ---
        if (mState.isInside && currentSpeed > 0.05) {
          const dx = p.x - cursorX;
          const dy = p.y - cursorY;
          const distToCursor = Math.hypot(dx, dy);

          if (distToCursor < mouseInfluenceRadius) {
            const proximity = 1 - distToCursor / mouseInfluenceRadius;
            const factor = proximity * Math.min(2.5, currentSpeed * 0.12) * intensityMult;

            // Push/Pull fluid force along mouse velocity direction
            p.vx += mState.lerpedVx * factor * 0.35;
            p.vy += mState.lerpedVy * factor * 0.35;

            // Perpendicular vortex curl around the passing cursor
            const perpX = -mState.lerpedVy;
            const perpY = mState.lerpedVx;
            p.vx += perpX * factor * 0.18;
            p.vy += perpY * factor * 0.18;

            // Gentle dispersion wake
            if (distToCursor > 10) {
              p.vx += (dx / distToCursor) * factor * 0.22;
              p.vy += (dy / distToCursor) * factor * 0.22;
            }

            // Stimulate rotation & expansion
            p.rotSpeed += (mState.lerpedVx * 0.0008 - mState.lerpedVy * 0.0008) * proximity;
            p.radius = Math.min(p.maxRadius * 1.3, p.radius + factor * 0.5);
          }
        }

        // Ambient subtle drift with mouse movement across the whole field
        p.x += p.vx + Math.cos(p.rotation) * swirl * 0.25 + mState.lerpedVx * 0.04;
        p.y += p.vy + Math.sin(p.rotation) * swirl * 0.25 + mState.lerpedVy * 0.04;

        // Fluid friction to settle back gracefully
        p.vx *= 0.96;
        p.vy *= 0.96;

        p.radius = Math.min(p.maxRadius, p.radius + p.growth * (dt / 16.6));
        p.rotation += p.rotSpeed;

        let alpha = 1;
        if (progress < 0.12) {
          alpha = progress / 0.12;
        } else {
          alpha = Math.max(0, 1 - Math.pow((progress - 0.12) / 0.88, 1.3));
        }

        const isMouseNear = Math.hypot(p.x - cursorX, p.y - cursorY) < mouseInfluenceRadius;
        const finalOpacity = (isMouseNear && mState.isInside ? alpha * 0.85 : alpha * 0.65) * opacityScale;

        const grad = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          Math.max(1, p.radius)
        );

        grad.addColorStop(0, p.colorInner.replace(/[\d.]+\)$/, `${finalOpacity})`));
        grad.addColorStop(0.35, p.colorOuter.replace(/[\d.]+\)$/, `${finalOpacity * 0.7})`));
        grad.addColorStop(0.7, p.colorInner.replace(/[\d.]+\)$/, `${finalOpacity * 0.3})`));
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

      // 3. RENDER REFINED CRISP ARROWS AT FRONT OF SMOKE
      ctx.globalCompositeOperation = 'source-over';

      arrowPositions.forEach(({ x, y, angle, arrow }) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);

        // Core bright energy aura
        const coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, 18);
        coreGrad.addColorStop(0, `rgba(255, 255, 255, ${0.95 * opacityScale})`);
        coreGrad.addColorStop(0.35, arrow.baseColor);
        coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fill();

        // Arrowhead Shape (Tip facing forward along +X)
        const size = arrow.size;
        ctx.beginPath();
        ctx.moveTo(size * 1.5, 0);
        ctx.lineTo(-size * 1.2, -size * 0.85);
        ctx.lineTo(-size * 0.6, 0);
        ctx.lineTo(-size * 1.2, size * 0.85);
        ctx.closePath();

        const arrowGrad = ctx.createLinearGradient(-size, 0, size * 1.5, 0);
        arrowGrad.addColorStop(0, arrow.baseColor);
        arrowGrad.addColorStop(0.7, '#FFFFFF');
        arrowGrad.addColorStop(1, '#FFFFFF');

        ctx.fillStyle = arrowGrad;
        ctx.shadowColor = arrow.baseColor;
        ctx.shadowBlur = 10;
        ctx.fill();

        ctx.lineWidth = 1.2;
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.95 * opacityScale})`;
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
  }, [isInView, speedMult, opacityScale, intensityMult, effectivePathCount, preset]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none z-0 ${className}`}
      aria-hidden="true"
    >
      {/* Hidden Reference SVG Paths for sampling geometry and subtle underlay line */}
      <svg
        ref={pathHelperContainerRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1400 700"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`globalEnergyGrad_${preset}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.45" />
            <stop offset="40%" stopColor="#38BDF8" stopOpacity="0.30" />
            <stop offset="70%" stopColor="#6C63FF" stopOpacity="0.40" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.50" />
          </linearGradient>
        </defs>

        {activePaths.map((d, idx) => (
          <g key={idx}>
            {/* Faint guide path under the smoke */}
            <path
              d={d}
              stroke={`url(#globalEnergyGrad_${preset})`}
              strokeWidth="1.5"
              strokeDasharray="6 14"
              strokeLinecap="round"
              opacity={opacityScale * 0.5}
            />
          </g>
        ))}
      </svg>

      {/* High-Performance Fluid Smoke + Arrow Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
};
