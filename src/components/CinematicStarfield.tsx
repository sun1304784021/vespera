import { useEffect, useRef } from "react";
import { MOTION, reducedMotionQuery } from "../motion.config";

type Star = {
  x: number;
  y: number;
  z: number;
  radius: number;
  phase: number;
  warmth: number;
};

const randomDepth = () => Math.random() * MOTION.particles.fieldDepth + 1;

export function CinematicStarfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationFrame = 0;
    let previousTime = performance.now();
    let reducedMotion = window.matchMedia(reducedMotionQuery).matches;
    let stars: Star[] = [];
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const makeStar = (z = randomDepth()): Star => ({
      x: (Math.random() - 0.5) * MOTION.particles.fieldSpread,
      y: (Math.random() - 0.5) * MOTION.particles.fieldSpread,
      z,
      radius: MOTION.particles.minRadius + Math.random() * (MOTION.particles.maxRadius - MOTION.particles.minRadius),
      phase: Math.random() * Math.PI * 2,
      warmth: Math.random(),
    });

    const resetStar = (star: Star) => {
      const fresh = makeStar(MOTION.particles.fieldDepth);
      Object.assign(star, fresh);
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, MOTION.particles.dprCap);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? MOTION.particles.mobileCount : MOTION.particles.desktopCount;
      stars = Array.from({ length: count }, () => makeStar());
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerTarget.x = (event.clientX / Math.max(width, 1) - 0.5) * 2;
      pointerTarget.y = (event.clientY / Math.max(height, 1) - 0.5) * 2;
    };

    const onPointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    const draw = (now: number) => {
      const elapsed = Math.min(now - previousTime, MOTION.particles.maxFrameDeltaMs);
      previousTime = now;
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";

      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * MOTION.particles.pointerDamping;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * MOTION.particles.pointerDamping;

      const driftX = Math.sin(now * MOTION.particles.idleDriftX) * MOTION.particles.idleDriftAmplitudeX;
      const driftY = Math.cos(now * MOTION.particles.idleDriftY) * MOTION.particles.idleDriftAmplitudeY;
      const originX = width / 2 + pointerCurrent.x * MOTION.particles.pointerStrength + driftX;
      const originY = height / 2 + pointerCurrent.y * MOTION.particles.pointerStrength + driftY;

      for (const star of stars) {
        if (!reducedMotion) star.z -= MOTION.particles.speed * (elapsed / 16.667);
        if (star.z <= 1) resetStar(star);

        const scale = MOTION.particles.focalLength / star.z;
        const previousScale = MOTION.particles.focalLength / (star.z + MOTION.particles.streakLength);
        const x = star.x * scale + originX;
        const y = star.y * scale + originY;
        const previousX = star.x * previousScale + originX;
        const previousY = star.y * previousScale + originY;

        if (x < -30 || x > width + 30 || y < -30 || y > height + 30) {
          resetStar(star);
          continue;
        }

        const depthAlpha = Math.min(
          1,
          (1 - star.z / MOTION.particles.fieldDepth) * MOTION.particles.depthAlphaScale + MOTION.particles.depthAlphaFloor,
        );
        const twinkle = MOTION.particles.twinkleBase + Math.sin(now * MOTION.particles.twinkleSpeed + star.phase) * MOTION.particles.twinkleAmplitude;
        const alpha = depthAlpha * twinkle * MOTION.particles.opacity;
        const lineWidth = Math.max(0.45, star.radius * scale * MOTION.particles.strokeScale);
        const color = star.warmth > 0.76 ? `rgba(207,225,255,${alpha})` : `rgba(255,255,255,${alpha})`;

        context.beginPath();
        context.moveTo(previousX, previousY);
        context.lineTo(x, y);
        context.strokeStyle = color;
        context.lineWidth = lineWidth;
        context.lineCap = "round";
        context.stroke();

        if (star.z < MOTION.particles.fieldDepth * MOTION.particles.nearDepthThreshold) {
          context.beginPath();
          context.arc(x, y, Math.max(0.35, lineWidth * MOTION.particles.pointRadiusScale), 0, Math.PI * 2);
          context.fillStyle = color;
          context.fill();
        }
      }

      context.globalCompositeOperation = "source-over";
      if (!reducedMotion) animationFrame = requestAnimationFrame(draw);
    };

    const mediaQuery = window.matchMedia(reducedMotionQuery);
    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      cancelAnimationFrame(animationFrame);
      draw(performance.now());
    };

    resize();
    draw(performance.now());
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    mediaQuery.addEventListener("change", onMotionPreferenceChange);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      mediaQuery.removeEventListener("change", onMotionPreferenceChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[2] h-full w-full" aria-hidden="true" />;
}
