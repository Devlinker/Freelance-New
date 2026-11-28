import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { Gauge, MessagesSquare, Search, Smartphone, Sparkles, Wrench } from "lucide-react";
import { strengths } from "@/lib/site";
import { SectionLabel, SplitWords, easeOutExpo, useRichMotion } from "./motion";
import { cn } from "@/lib/utils";

const icons = [Smartphone, Gauge, Search, Sparkles, Wrench, MessagesSquare];

export function WhyMe() {
  const ref = useRef<HTMLElement>(null);
  const rich = useRichMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-40, 80]);
  const rotateRev = useTransform(scrollYProgress, [0, 1], [30, -60]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tiltX = useSpring(useTransform(my, (v) => v * -14), { stiffness: 80, damping: 18 });
  const tiltY = useSpring(useTransform(mx, (v) => v * 14), { stiffness: 80, damping: 18 });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-28 md:py-40"
      onPointerMove={(e) => {
        if (!rich) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionLabel index="03">Why work with me</SectionLabel>
          <h2 className="mt-8 font-display text-[clamp(2.4rem,5.5vw,4.8rem)] font-bold leading-[0.95]">
            <SplitWords text="Built properly," />
            <br />
            <SplitWords text="from every angle." wordClassName="text-muted-foreground font-light" baseDelay={0.15} />
          </h2>

          <ol className="mt-16 space-y-2">
            {strengths.map((s, i) => {
              const Icon = icons[i] ?? Sparkles;
              return (
                <motion.li
                  key={s.title}
                  className={cn("group flex items-start gap-5 border-b border-border py-6", i % 2 === 1 && "md:ml-24", i % 3 === 2 && "md:ml-12")}
                  initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 1, ease: easeOutExpo, delay: i * 0.05 }}
                >
                  <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-full bg-primary-soft text-primary transition-transform duration-700 group-hover:rotate-[360deg]">
                    <Icon className="size-[18px]" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold md:text-3xl">{s.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground md:text-base">{s.text}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        <div className="relative hidden lg:col-span-5 lg:block">
          <div className="sticky top-28 grid h-[70vh] place-items-center [perspective:1000px]">
            <motion.div className="relative size-[min(30rem,36vw)]" style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}>
              <motion.svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" style={{ rotate }} aria-hidden>
                <circle cx="200" cy="200" r="190" fill="none" stroke="var(--color-border-strong)" strokeDasharray="2 8" />
                <circle cx="200" cy="200" r="140" fill="none" stroke="var(--color-border)" />
                <circle cx="200" cy="10" r="5" fill="var(--color-primary)" />
              </motion.svg>
              <motion.svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" style={{ rotate: rotateRev }} aria-hidden>
                <circle cx="200" cy="200" r="95" fill="none" stroke="var(--color-primary)" strokeOpacity="0.5" strokeDasharray="60 240" strokeWidth="1.5" />
                <circle cx="340" cy="200" r="3" fill="var(--color-foreground)" />
              </motion.svg>
              {icons.map((Icon, i) => {
                const a = (i / icons.length) * Math.PI * 2 - Math.PI / 2;
                return (
                  <span
                    key={i}
                    className="absolute grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-border-strong bg-surface text-muted-foreground"
                    style={{ left: `${50 + Math.cos(a) * 35}%`, top: `${50 + Math.sin(a) * 35}%`, transform: "translate(-50%,-50%) translateZ(40px)" }}
                  >
                    <Icon className="size-5" />
                  </span>
                );
              })}
              <div className="absolute left-1/2 top-1/2 grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground glow-primary" style={{ transform: "translate(-50%,-50%) translateZ(80px)" }}>
                <span className="font-display text-xl font-bold">You</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
