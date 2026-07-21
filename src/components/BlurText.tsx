import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MOTION } from "../motion.config";

type BlurTextProps = {
  text: string;
  className?: string;
};

export function BlurText({ text, className }: BlurTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [visible, setVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: MOTION.blurText.threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <p ref={ref} className={className} style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", rowGap: "0.1em" }}>
      {text.split(" ").map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={shouldReduceMotion ? false : { filter: `blur(${MOTION.blurText.blurPx}px)`, opacity: 0, y: MOTION.blurText.startY }}
          animate={
            visible
              ? shouldReduceMotion
                ? { opacity: 1 }
                : {
                    filter: [`blur(${MOTION.blurText.blurPx}px)`, `blur(${MOTION.blurText.midpointBlurPx}px)`, "blur(0px)"],
                    opacity: [0, 0.5, 1],
                    y: [MOTION.blurText.startY, MOTION.blurText.midpointY, 0],
                  }
              : undefined
          }
          transition={{
            duration: MOTION.blurText.duration,
            times: [0, 0.5, 1],
            ease: MOTION.blurText.ease,
            delay: (index * MOTION.blurText.staggerMs) / 1000,
          }}
          style={{ display: "inline-block", marginRight: "0.28em" }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}
