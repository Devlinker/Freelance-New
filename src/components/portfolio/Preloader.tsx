import { useEffect, useMemo, useState, type ComponentType } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { LottieProps } from "lottie-react";
import loadingAnimation from "@/assets/Animation/loading.json";
import { site } from "@/lib/site";
import { easeOutExpo } from "./motion";

export const PRELOADER_DURATION_MS = 2000;

type RgbaTuple = [number, number, number, number];

const THEME_COLOR_MAP: { match: [number, number, number]; replace: RgbaTuple }[] = [
  // Original gray ("LOADING" & shadow) -> theme primary #FF7A00
  { match: [0.2667, 0.2667, 0.2667], replace: [1, 0.4784, 0, 1] },
  // Original blue shading -> warm orange shading #E66E00
  { match: [0.051, 0.4627, 0.9451], replace: [0.9, 0.43, 0, 1] },
  // Original sky-blue hand fill -> crisp warm foreground #F7F5F0
  { match: [0.2902, 0.5647, 0.8863], replace: [0.97, 0.96, 0.94, 1] },
  // Original purple stroke -> deep amber-charcoal outline for dark surface
  { match: [0.4196, 0, 0.4549], replace: [0.16, 0.08, 0.02, 1] },
];

function remapColor(color: unknown): unknown {
  if (!Array.isArray(color) || color.length < 3) {
    return color;
  }
  const [r, g, b] = color;
  if (typeof r !== "number" || typeof g !== "number" || typeof b !== "number") {
    return color;
  }
  for (const entry of THEME_COLOR_MAP) {
    const [mr, mg, mb] = entry.match;
    if (Math.abs(r - mr) < 0.03 && Math.abs(g - mg) < 0.03 && Math.abs(b - mb) < 0.03) {
      return entry.replace;
    }
  }
  return color;
}

function applyThemeColors<T>(node: T): T {
  if (Array.isArray(node)) {
    return node.map((item) => applyThemeColors(item)) as T;
  }
  if (!node || typeof node !== "object") {
    return node;
  }
  const obj = node as Record<string, unknown>;
  const copy: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(obj)) {
    copy[key] = applyThemeColors(val);
  }
  if ((copy["ty"] === "fl" || copy["ty"] === "st") && copy["c"] && typeof copy["c"] === "object") {
    const cObj = { ...(copy["c"] as Record<string, unknown>) };
    cObj["k"] = remapColor(cObj["k"]);
    copy["c"] = cObj;
  }
  return copy as T;
}

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [LottiePlayer, setLottiePlayer] = useState<ComponentType<LottieProps> | null>(null);
  const themedAnimation = useMemo(() => applyThemeColors(loadingAnimation), []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(prefersReduced);

    let cancelled = false;
    void import("lottie-react").then((mod) => {
      if (!cancelled) {
        setLottiePlayer(() => mod.Lottie);
      }
    });

    const duration = prefersReduced ? 600 : PRELOADER_DURATION_MS;
    const timer = window.setTimeout(() => setVisible(false), duration);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          role="status"
          aria-live="polite"
          aria-label={`Loading ${site.name}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.65, ease: easeOutExpo }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-background px-4 sm:px-6"
        >
          {/* Soft atmospheric theme backdrop */}
          <div
            aria-hidden="true"
            className="ambient-glow pointer-events-none absolute left-1/2 top-1/2 size-[80vmin] max-h-[40rem] max-w-[40rem] -translate-x-1/2 -translate-y-1/2 opacity-65"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_24%,var(--color-background)_88%)]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="relative grid aspect-square w-full max-w-[550px] place-items-center"
          >
            {LottiePlayer ? (
              <LottiePlayer
                src={themedAnimation}
                loop={!reducedMotion}
                autoplay
                className="h-full w-full drop-shadow-[0_24px_48px_oklch(0.72_0.19_50/24%)]"
              />
            ) : (
              <span className="sr-only">Loading</span>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
