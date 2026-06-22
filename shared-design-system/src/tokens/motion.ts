export const motion = {
  duration: {
    instant:  0,
    fast:     150,
    normal:   300,
    slow:     500,
    slower:   800,
    slowest:  1200,
  },
  easing: {
    linear:    "linear",
    easeIn:    "cubic-bezier(0.4, 0, 1, 1)",
    easeOut:   "cubic-bezier(0, 0, 0.2, 1)",
    easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    spring:    "cubic-bezier(0.34, 1.56, 0.64, 1)",
    bounce:    "cubic-bezier(0.34, 1.8, 0.64, 1)",
  },
  // Framer Motion presets
  spring: {
    gentle:  { type: "spring", stiffness: 200, damping: 30 },
    bouncy:  { type: "spring", stiffness: 400, damping: 15 },
    stiff:   { type: "spring", stiffness: 600, damping: 40 },
    wobbly:  { type: "spring", stiffness: 180, damping: 12 },
  },
  // Page transition variants
  page: {
    initial:  { opacity: 0, y: 20, scale: 0.98 },
    animate:  { opacity: 1, y: 0,  scale: 1 },
    exit:     { opacity: 0, y: -10, scale: 0.98 },
  },
  // Slide variants
  slide: {
    fromRight: {
      initial: { opacity: 0, x: 60 },
      animate: { opacity: 1, x: 0  },
      exit:    { opacity: 0, x: -40 },
    },
    fromBottom: {
      initial: { opacity: 0, y: 60  },
      animate: { opacity: 1, y: 0   },
      exit:    { opacity: 0, y: 40  },
    },
  },
  // Fade variant
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit:    { opacity: 0 },
  },
} as const;
