/**
 * Centralized motion tokens for Rahul.dev.
 * Shared easing curves, durations, spring physics, and viewport triggers
 * ensure one cohesive, Apple/Vercel-inspired motion language sitewide.
 */

export const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;
export const EASE_STANDARD = [0.4, 0, 0.2, 1] as const;

export const DURATION = {
  micro: 0.18,
  fast: 0.32,
  medium: 0.55,
  slow: 0.78,
} as const;

export const SPRING_TACTILE = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 26,
  mass: 0.55,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some' as const,
};
