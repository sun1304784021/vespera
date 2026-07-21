/**
 * Central motion controls. Adjust values here to retune every animated system:
 * video crossfades, Framer Motion entrances, mobile navigation, and the 3D
 * particle field.
 */
export const MOTION = {
  video: {
    fadeMs: 500,
    fadeOutLeadSeconds: 0.55,
    restartDelayMs: 100,
  },
  entrance: {
    blurPx: 10,
    y: 20,
    duration: 0.72,
    ease: [0.16, 1, 0.3, 1] as const,
    delays: {
      badge: 0.4,
      subheading: 0.8,
      ctas: 1.1,
      stats: 1.3,
      partners: 1.4,
    },
  },
  blurText: {
    blurPx: 10,
    midpointBlurPx: 5,
    startY: 50,
    midpointY: -5,
    duration: 0.7,
    staggerMs: 100,
    threshold: 0.1,
    ease: [0.16, 1, 0.3, 1] as const,
  },
  section: {
    viewportAmount: 0.16,
    headingDuration: 0.85,
    cardsDelay: 0.16,
    cardStagger: 0.12,
    cardHoverY: -6,
  },
  menu: {
    duration: 0.28,
    y: -8,
  },
  interaction: {
    hoverScale: 1.025,
    tapScale: 0.975,
    statHoverY: -4,
    secondaryLinkX: 3,
    duration: 0.2,
  },
  particles: {
    desktopCount: 190,
    mobileCount: 90,
    dprCap: 2,
    fieldDepth: 1250,
    fieldSpread: 1280,
    focalLength: 430,
    speed: 0.72,
    streakLength: 10,
    minRadius: 0.34,
    maxRadius: 1.75,
    twinkleSpeed: 0.0015,
    pointerStrength: 26,
    pointerDamping: 0.055,
    idleDriftX: 0.00013,
    idleDriftY: 0.00009,
    idleDriftAmplitudeX: 10,
    idleDriftAmplitudeY: 7,
    maxFrameDeltaMs: 34,
    opacity: 0.72,
    depthAlphaScale: 1.25,
    depthAlphaFloor: 0.08,
    twinkleBase: 0.72,
    twinkleAmplitude: 0.28,
    strokeScale: 1.55,
    nearDepthThreshold: 0.35,
    pointRadiusScale: 0.42,
  },
} as const;

export const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
