import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { assets, site } from "@/lib/site";
import { Magnetic, SplitWords, easeOutExpo, scrollToId, useRichMotion } from "./motion";

const particles = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  delay: `${(i % 7) * 1.3}s`,
  size: i % 3 === 0 ? 3 : 2,
}));

export function Hero() {
  const rich = useRichMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const objX = useTransform(sx, (v) => v * 40);
  const objY = useTransform(sy, (v) => v * 40);
  const objRotate = useTransform(sx, (v) => v * 8);
  const gridX = useTransform(sx, (v) => v * -14);
  const gridY = useTransform(sy, (v) => v * -14);

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24"
      onPointerMove={(e) => {
        if (!rich) return;
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      {/* Background layers */}
      <motion.div aria-hidden className="grid-lines absolute -inset-16 -z-10" style={{ x: gridX, y: gridY }} />
      <div aria-hidden className="ambient-glow absolute right-[-10%] top-[10%] -z-10 size-[60vmax] opacity-70" />
      <div aria-hidden className="absolute inset-0 -z-10">
        {particles.map((p, i) => (
          <span
            key={i}
            className="absolute animate-drift rounded-full bg-primary"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size, animationDelay: p.delay }}
          />
        ))}
      </div>

      <div className="container-x flex flex-col items-center gap-12 lg:flex-row">
        <div className="relative z-10 w-full min-w-0 lg:w-[50%]">
          <motion.div
            className="eyebrow mb-8 flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: easeOutExpo, delay: 0.3 }}
          >
            <motion.span
              className="h-px w-12 origin-left bg-primary"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, ease: easeOutExpo, delay: 0.5 }}
            />
            {site.name} — {site.title}
          </motion.div>

          <h1 className="font-display text-[clamp(2.9rem,8.4vw,5.5rem)] font-bold leading-[0.92]">
            <span className="block">
              <SplitWords text="Freelance Web" onLoad baseDelay={0.15} />
            </span>
            <span className="block">
              <SplitWords text="Developer" onLoad baseDelay={0.27} />
            </span>
            <span className="block">
              <SplitWords text="in" onLoad baseDelay={0.35} wordClassName="font-light text-muted-foreground" />
              <SplitWords text="Coimbatore." onLoad baseDelay={0.4} wordClassName="text-primary" />
            </span>
          </h1>

          <motion.p
            className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: easeOutExpo, delay: 0.5 }}
          >
            I design and build fast, modern websites and digital experiences that help businesses look credible
            and win more customers.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: easeOutExpo, delay: 0.6 }}
          >
            <Magnetic>
              <Button variant="hero" size="xl" onClick={() => scrollToId("contact")}>
                Start Your Project <ArrowUpRight />
              </Button>
            </Magnetic>
            <Magnetic>
              <Button variant="line" size="xl" onClick={() => scrollToId("work")}>
                Explore My Work
              </Button>
            </Magnetic>
          </motion.div>
        </div>

        <div className="relative w-full min-w-0 lg:w-[50%]">
          <motion.div
            className="relative mx-auto w-[89%] max-w-[720px] lg:w-full"
            initial={{ opacity: 0, scale: 0.85, filter: "blur(12px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.6, ease: easeOutExpo, delay: 0.2 }}
          >
            <div className="h-full w-full">
              <img
                src={assets.heroObject}
                alt="Abstract"
                className="h-full w-full object-contain "
                fetchPriority="high"
              />
            </div>
            <div className="absolute -bottom-2 left-1/2 h-6 w-1/2 -translate-x-1/2 rounded-[50%] bg-primary/10 blur-xl" aria-hidden />
          </motion.div>
        </div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToId("about")}
        className="eyebrow absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 hover:text-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        aria-label="Scroll to About section"
      >
        <span className="relative h-10 w-6 rounded-full border border-border-strong">
          <span className="absolute left-1/2 top-2 size-1.5 -translate-x-1/2 animate-scroll-dot rounded-full bg-primary" />
        </span>
        <span className="hidden md:flex items-center gap-1">Scroll <ArrowDown className="size-3" /></span>
      </motion.button>
    </section>
  );
}
