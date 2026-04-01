export const motionTiming = {
  quick: 0.22,
  base: 0.34,
  slow: 0.46,
  stagger: 0.08,
} as const;

export function fadeIn(reduceMotion: boolean | null, delay = 0) {
  return {
    initial: reduceMotion ? false : { opacity: 0 },
    animate: { opacity: 1 },
    transition: {
      duration: reduceMotion ? motionTiming.quick : motionTiming.base,
      delay: reduceMotion ? 0 : delay,
      ease: "easeOut" as const,
    },
  };
}

export function fadeUp(reduceMotion: boolean | null, delay = 0, y = 12) {
  return {
    initial: reduceMotion ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduceMotion ? motionTiming.quick : motionTiming.base,
      delay: reduceMotion ? 0 : delay,
      ease: "easeOut" as const,
    },
  };
}

export function fadeSide(
  reduceMotion: boolean | null,
  delay = 0,
  x = 14,
  direction: "left" | "right" = "right"
) {
  const offset = direction === "left" ? -x : x;
  return {
    initial: reduceMotion ? false : { opacity: 0, x: offset },
    animate: { opacity: 1, x: 0 },
    transition: {
      duration: reduceMotion ? motionTiming.quick : motionTiming.base,
      delay: reduceMotion ? 0 : delay,
      ease: "easeOut" as const,
    },
  };
}
