import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, Atom, Building2, Code2, Layers, RefreshCw, Rocket } from "lucide-react";
import { services } from "@/lib/site";
import { Reveal, SectionLabel, SplitWords, scrollToId, useRichMotion } from "./motion";
import { cn } from "@/lib/utils";

const icons = [Building2, Atom, Layers, Code2, Rocket, RefreshCw];

export function Services() {
  const [active, setActive] = useState<number | null>(null);
  const rich = useRichMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22 });
  const sy = useSpring(y, { stiffness: 180, damping: 22 });

  return (
    <section id="services" className="relative bg-surface py-12 md:py-40">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel index="02">Services</SectionLabel>
            <h2 className="mt-8 max-w-3xl font-display text-[clamp(2.4rem,5.5vw,5.5rem)] font-bold leading-[0.95]">
              <SplitWords text="What I can build" /> <SplitWords text="for you." wordClassName="text-primary" baseDelay={0.2} />
            </h2>
          </div>
          <Reveal>
            <p className="max-w-sm text-muted-foreground">
              From a first business website to a full web application — focused, well-built and ready to grow.
            </p>
          </Reveal>
        </div>

        <ul
          className="relative mt-16 border-t border-border md:mt-24"
          onPointerMove={(e) => {
            if (!rich) return;
            x.set(e.clientX + 24);
            y.set(e.clientY - 120);
          }}
          onPointerLeave={() => setActive(null)}
        >
          {services.map((s, i) => {
            const Icon = icons[i] ?? Code2;
            const isActive = active === i;
            return (
              <Reveal as="li" key={s.title} delay={i * 0.05} y={20}>
                <button
                  type="button"
                  onClick={() => scrollToId("contact")}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={cn(
                    "group relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-border py-7 text-left transition-colors duration-500 md:grid-cols-[5rem_3rem_1fr_1fr_auto] md:gap-8 md:py-10",
                    active !== null && !isActive && "opacity-40",
                  )}
                  aria-label={`${s.title} — start a project`}
                >
                  <span className="absolute inset-0 -z-0 origin-bottom scale-y-0 bg-primary-soft transition-transform duration-500 group-hover:scale-y-100" aria-hidden />
                  <span className="relative font-mono text-xs text-muted-foreground md:text-sm">{String(i + 1).padStart(2, "0")}</span>
                  <span className="relative hidden size-11 place-items-center rounded-full border border-border text-muted-foreground transition-colors duration-500 group-hover:border-primary group-hover:text-primary md:grid">
                    <Icon className="size-[18px]" />
                  </span>
                  <span className="relative font-display text-xl font-semibold transition-transform duration-500 group-hover:translate-x-2 md:text-[2rem] md:leading-tight">
                    {s.title}
                    <span className="mt-2 block font-sans text-sm font-normal text-muted-foreground md:hidden">{s.description}</span>
                  </span>
                  <span className="relative hidden max-w-sm text-sm leading-relaxed text-muted-foreground md:block">{s.description}</span>
                  <span className="relative grid size-11 place-items-center overflow-hidden rounded-full border border-border transition-colors duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground md:size-14">
                    <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" />
                  </span>
                </button>
              </Reveal>
            );
          })}
        </ul>
      </div>

      {rich && (
        <motion.div className="pointer-events-none fixed left-0 top-0 z-40 h-56 w-80" style={{ x: sx, y: sy }} aria-hidden>
          <AnimatePresence>
            {active !== null && (
              <motion.div
                key={active}
                className="absolute inset-0 overflow-hidden rounded-xl border border-border-strong shadow-depth"
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
              >
                <img src={services[active]?.image} alt="" className="h-full w-full object-cover object-top" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
