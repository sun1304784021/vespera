import { useEffect, useRef, type CSSProperties } from "react";
import { MOTION } from "../motion.config";

type FadingVideoProps = {
  src: string;
  className?: string;
  style?: CSSProperties;
};

export function FadingVideo({ src, className, style }: FadingVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rafRef = useRef<number | null>(null);
  const restartTimerRef = useRef<number | null>(null);
  const fadingOutRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const fadeTo = (target: number, duration: number) => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

      const startOpacity = Number.parseFloat(video.style.opacity || "0");
      const startTime = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = progress * progress * (3 - 2 * progress);
        video.style.opacity = String(startOpacity + (target - startOpacity) * eased);
        if (progress < 1) rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
    };

    const onLoadedData = () => {
      video.style.opacity = "0";
      void video.play().catch(() => undefined);
      fadeTo(1, MOTION.video.fadeMs);
    };

    const onTimeUpdate = () => {
      const remaining = video.duration - video.currentTime;
      if (
        !fadingOutRef.current &&
        Number.isFinite(remaining) &&
        remaining > 0 &&
        remaining <= MOTION.video.fadeOutLeadSeconds
      ) {
        fadingOutRef.current = true;
        fadeTo(0, MOTION.video.fadeMs);
      }
    };

    const onEnded = () => {
      video.style.opacity = "0";
      restartTimerRef.current = window.setTimeout(() => {
        video.currentTime = 0;
        fadingOutRef.current = false;
        void video.play().catch(() => undefined);
        fadeTo(1, MOTION.video.fadeMs);
      }, MOTION.video.restartDelayMs);
    };

    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("ended", onEnded);

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) onLoadedData();

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (restartTimerRef.current !== null) window.clearTimeout(restartTimerRef.current);
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("ended", onEnded);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      className={className}
      style={{ ...style, opacity: 0 }}
      autoPlay
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
