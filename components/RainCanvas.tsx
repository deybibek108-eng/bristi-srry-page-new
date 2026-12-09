'use client';

import { useEffect, useRef } from 'react';

interface RainCanvasProps {
  isForgiven: boolean;
}

interface Drop {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
  width: number;
  wind: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  opacity: number;
}

export default function RainCanvas({ isForgiven }: RainCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const forgivenRef = useRef(isForgiven);

  useEffect(() => {
    forgivenRef.current = isForgiven;
  }, [isForgiven]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.matchMedia('(max-width: 767px)').matches;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rainOpacityMultiplier = forgivenRef.current ? 0 : 1;

    // A full 2x canvas is disproportionately expensive on phones. The rain is
    // decorative, so 1x is a better tradeoff for small screens.
    const dpr = isSmallScreen ? 1 : Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const dropCount = isSmallScreen ? 38 : 175;
    const drops: Drop[] = Array.from({ length: dropCount }, () => {
      const depth = Math.random();
      return {
        x: Math.random() * (width + 120) - 60,
        y: Math.random() * height,
        length: 14 + depth * 22,
        speed: 7 + depth * 11,
        opacity: 0.22 + depth * 0.45,
        width: 0.9 + depth * 1.15,
        wind: -1.1 - depth * 0.9,
      };
    });

    const ripples: Ripple[] = [];
    let lastFrameTime = 0;

    const drawStaticRain = () => {
      ctx.clearRect(0, 0, width, height);
      if (forgivenRef.current) return;
      for (const drop of drops) {
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x + drop.wind * 1.4, drop.y + drop.length);
        ctx.strokeStyle = `rgba(219, 238, 255, ${drop.opacity * 0.7})`;
        ctx.lineWidth = drop.width;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
    };

    // On phones, a static rain texture is enough and avoids a permanent
    // requestAnimationFrame loop. It is redrawn when the forgiveness state
    // changes through the effect dependency below.
    if (reducedMotion || isSmallScreen) {
      drawStaticRain();
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    const render = (timestamp: number) => {
      // Cap decorative animation to 30fps on phones to reduce CPU/GPU usage.
      if (isSmallScreen && timestamp - lastFrameTime < 33) {
        animationFrameId = window.requestAnimationFrame(render);
        return;
      }
      lastFrameTime = timestamp;
      const targetMultiplier = forgivenRef.current ? 0 : 1;
      rainOpacityMultiplier += (targetMultiplier - rainOpacityMultiplier) * 0.04;

      ctx.clearRect(0, 0, width, height);

      if (rainOpacityMultiplier > 0.01) {
        for (const drop of drops) {
          drop.x += drop.wind;
          drop.y += drop.speed;

          if (drop.y > height + 20) {
            if (!isSmallScreen && ripples.length < 28 && Math.random() < 0.22 && !forgivenRef.current) {
              ripples.push({
                x: drop.x,
                y: height - 10 - Math.random() * 28,
                radius: 1.5,
                maxRadius: 10 + Math.random() * 14,
                opacity: 0.35,
              });
            }
            drop.y = -drop.length - Math.random() * 60;
            drop.x = Math.random() * (width + 140) - 40;
          }

          if (drop.x < -80) {
            drop.x = width + 40;
          }

          ctx.beginPath();
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(drop.x + drop.wind * 1.35, drop.y + drop.length);
          ctx.strokeStyle = `rgba(214, 236, 255, ${drop.opacity * rainOpacityMultiplier})`;
          ctx.lineWidth = drop.width;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        for (let i = ripples.length - 1; i >= 0; i--) {
          const r = ripples[i];
          r.radius += 0.45;
          r.opacity *= 0.94;

          ctx.beginPath();
          ctx.ellipse(r.x, r.y, r.radius, r.radius * 0.28, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(191, 227, 255, ${r.opacity * rainOpacityMultiplier})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          if (r.radius >= r.maxRadius || r.opacity < 0.02) {
            ripples.splice(i, 1);
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [isForgiven]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
