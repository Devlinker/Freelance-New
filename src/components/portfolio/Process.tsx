import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { process } from "@/lib/site";
import { SectionLabel, SplitWords } from "./motion";

function Step({ i, title, text, progress }: { i: number; title: string; text: string; progress: MotionValue<number> }) {
  const start = i / process.length;
  const on = useTransform(progress, [start, start + 0.12], [0, 1]);
  const textOpacity = useTransform(on, [0, 1], [0.35, 1]);
  return (
    <li className="relative pl-14 lg:pl-0 lg:pt-16">
      <div className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-border-strong bg-background lg:-top-5">
        <motion.span className="absolute inset-0 rounded-full bg-primary" style={{ opacity: on, scale: on }} />
        <span className="relative font-mono text-[0.7rem]">{String(i + 1).padStart(2, "0")}</span>
      </div>
      <motion.div style={{ opacity: textOpacity }}>
        <h3 className="font-display text-2xl font-semibold md:text-3xl">{title}</h3>
        <p className="mt-3 max-w-[15rem] text-sm leading-relaxed text-muted-foreground">{text}</p>
      </motion.div>
    </li>
  );
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });

  return (
    <section id="process" className="relative border-t border-border bg-surface py-28 md:py-40">
      <div className="container-x">
        <SectionLabel index="06">Process</SectionLabel>
        <h2 className="mt-8 max-w-4xl font-display text-[clamp(2.4rem,5.5vw,5.5rem)] font-bold leading-[0.95]">
          <SplitWords text="My development" /> <SplitWords text="process." wordClassName="text-primary" baseDelay={0.12} />
        </h2>

        <div ref={ref} className="relative mt-20">
          {/* desktop horizontal track */}
          <div className="absolute left-0 right-0 top-0 hidden h-px bg-border-strong lg:block" aria-hidden>
            <motion.div className="h-full origin-left bg-primary" style={{ scaleX: scrollYProgress }} />
          </div>
          {/* mobile vertical track */}
          <div className="absolute bottom-0 left-5 top-0 w-px bg-border-strong lg:hidden" aria-hidden>
            <motion.div className="w-full origin-top bg-primary" style={{ scaleY: scrollYProgress, height: "100%" }} />
          </div>
          <ol className="grid gap-12 lg:grid-cols-5 lg:gap-8">
            {process.map((s, i) => (
              <Step key={s.title} i={i} title={s.title} text={s.text} progress={scrollYProgress} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
