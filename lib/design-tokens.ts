/**
 * Interview Prep design system tokens.
 * Use these for spacing, typography, and radii in components.
 */

export const space = {
  0: "0",
  1: "0.25rem",   // 4
  2: "0.5rem",   // 8
  3: "0.75rem",   // 12
  4: "1rem",      // 16
  5: "1.25rem",   // 20
  6: "1.5rem",    // 24
  8: "2rem",      // 32
  10: "2.5rem",   // 40
  12: "3rem",     // 48
  16: "4rem",     // 64
  20: "5rem",     // 80
} as const;

export const radius = {
  sm: "0.375rem",   // 6px
  md: "0.5rem",     // 8px
  lg: "0.75rem",    // 12px
  xl: "1rem",       // 16px
  "2xl": "1.25rem", // 20px
  full: "9999px",
} as const;

export const fontSize = {
  xs: ["0.75rem", { lineHeight: "1.25" }],
  sm: ["0.875rem", { lineHeight: "1.4" }],
  base: ["1rem", { lineHeight: "1.6" }],
  lg: ["1.125rem", { lineHeight: "1.5" }],
  xl: ["1.25rem", { lineHeight: "1.4" }],
  "2xl": ["1.5rem", { lineHeight: "1.3" }],
  "3xl": ["1.875rem", { lineHeight: "1.2" }],
  "4xl": ["2.25rem", { lineHeight: "1.15" }],
  "5xl": ["3rem", { lineHeight: "1.1" }],
} as const;

export const fontWeight = {
  normal: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
} as const;
