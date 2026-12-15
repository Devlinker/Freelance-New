import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects, type Project } from "@/lib/site";
import { Magnetic, SectionLabel, SplitWords, easeOutExpo, useRichMotion } from "./motion";
import { cn } from "@/lib/utils";

function ProjectInfo({ p, className }: { p: Project; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <motion.div
        className="pointer-events-none select-none font-display text-[clamp(5rem,12vw,11rem)] font-bold leading-none text-outline"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: easeOutExpo }}
        aria-hidden
      >
        {p.number}
      </motion.div>
      <p className="eyebrow mt-2 text-primary">{p.category}</p>
      <h3 className="mt-3 font-display text-4xl font-bold leading-[0.95] md:text-6xl">
        <SplitWords text={p.title} />
      </h3>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: easeOutExpo, delay: 0.2 }}
      >
        <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">{p.description}</p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
          {p.tags.map((t) => (
            <li key={t} className="rounded-full border border-border px-3 py-1 font-mono text-[0.7rem] text-muted-foreground">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Magnetic>
            <Button variant="hero" size="lg" asChild>
              <a href={p.liveUrl} target="_blank" rel="noreferrer">
                Live Demo <ArrowUpRight />
              </a>
            </Button>
          </Magnetic>
          {/* {p.githubUrl && (
            <Magnetic>
              <Button variant="line" size="lg" asChild>
                <a href={p.githubUrl} target="_blank" rel="noreferrer">
                  <Github /> GitHub
                </a>
              </Button>
            </Magnetic>
          )} */}
        </div>
      </motion.div>
    </div>
  );
}

/** Mouse-tilt surface with a "View" cursor that follows the pointer. */
function TiltSurface({ children, href, label, className }: { children: ReactNode; href: string; label: string; className?: string }) {
  const rich = useRichMotion();
  const [hover, setHover] = useState(false);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 16 });
  const sry = useSpring(ry, { stiffness: 120, damping: 16 });
  const scx = useSpring(cx, { stiffness: 400, damping: 30 });
  const scy = useSpring(cy, { stiffness: 400, damping: 30 });

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className={cn("relative block cursor-none [transform-style:preserve-3d]", !rich && "cursor-pointer", className)}
      style={rich ? { rotateX: srx, rotateY: sry } : {}}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => {
        setHover(false);
        rx.set(0);
        ry.set(0);
      }}
      onPointerMove={(e) => {
        if (!rich) return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry.set(px * 10);
        rx.set(py * -10);
        cx.set(e.clientX - r.left);
        cy.set(e.clientY - r.top);
      }}
    >
      {children}
      {rich && (
        <motion.span
          className="pointer-events-none absolute left-0 top-0 z-20 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary font-display text-sm font-semibold text-primary-foreground"
          style={{ x: scx, y: scy, translateX: "-50%", translateY: "-50%" }}
          animate={{ scale: hover ? 1 : 0, opacity: hover ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          aria-hidden
        >
          View live
        </motion.span>
      )}
    </motion.a>
  );
}

function useDepth(progress: MotionValue<number>, side: 1 | -1, rich: boolean) {
  const rotateX = useTransform(progress, [0, 0.4, 0.6, 1], [22, 0, 0, -14]);
  const rotateY = useTransform(progress, [0, 0.4, 0.6, 1], [side * 16, 0, 0, side * -8]);
  const scale = useTransform(progress, [0, 0.4, 0.6, 1], [0.82, 1, 1, 0.9]);
  const opacity = useTransform(progress, [0, 0.3, 0.75, 1], [0.2, 1, 1, 0.35]);
  const y = useTransform(progress, [0, 1], [80, -80]);
  return rich ? { rotateX, rotateY, scale, opacity, y } : {};
}

function SplitProject({ p, reverse }: { p: Project; reverse?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const rich = useRichMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const depth = useDepth(scrollYProgress, reverse ? -1 : 1, rich);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <article ref={ref} className="relative py-16 md:py-28" aria-labelledby={`project-${p.number}`}>
      <div className={cn("container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-16")}>
        <div className={cn("[perspective:1400px] lg:col-span-7", reverse && "lg:order-2")}>
          <motion.div style={depth}>
            <TiltSurface href={p.liveUrl} label={`Open ${p.title} live site`}>
              <motion.div
                className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-depth"
                initial={{ clipPath: "inset(0 0 100% 0 round 16px)" }}
                whileInView={{ clipPath: "inset(0 0 0% 0 round 16px)" }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 1.4, ease: easeOutExpo }}
              >
                <motion.img
                  src={p.image}
                  alt={`${p.title} website preview`}
                  className="absolute inset-0 h-[112%] w-full -translate-y-[6%] object-cover object-top"
                  style={rich ? { y: imgY } : {}}
                  loading="lazy"
                />
              </motion.div>
            </TiltSurface>
          </motion.div>
        </div>
        <div id={`project-${p.number}`} className={cn("lg:col-span-5", reverse && "lg:order-1")}>
          <ProjectInfo p={p} />
        </div>
      </div>
    </article>
  );
}

function ImmersiveProject({ p }: { p: Project }) {
  const ref = useRef<HTMLElement>(null);
  const rich = useRichMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const inset = useTransform(scrollYProgress, [0, 0.45], [14, 0]);
  const radius = useTransform(scrollYProgress, [0, 0.45], [28, 0]);
  const clip = useTransform([inset, radius], ([i, r]) => `inset(${i}% ${Number(i) * 1.3}% round ${r}px)`);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.35, 0.55], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.35, 0.6], [60, 0]);

  if (!rich) {
    return (
      <article ref={ref} className="py-16" aria-label={p.title}>
        <div className="container-x">
          <a href={p.liveUrl} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-2xl border border-border-strong shadow-depth">
            <img src={p.image} alt={`${p.title} web app preview`} className="aspect-[16/11] w-full object-cover object-top" loading="lazy" />
          </a>
          <ProjectInfo p={p} className="mt-8" />
        </div>
      </article>
    );
  }

  return (
    <article ref={ref} className="relative h-[260vh]" aria-label={p.title}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
          <motion.img src={p.image} alt={`${p.title} web app preview`} className="h-full w-full object-cover object-top" style={{ scale: imgScale }} loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/10" />
        </motion.div>
        <motion.div className="container-x relative flex h-full items-center" style={{ opacity: textOpacity, y: textY }}>
          <ProjectInfo p={p} className="max-w-xl" />
        </motion.div>
      </div>
    </article>
  );
}

function BrowserProject({ p }: { p: Project }) {
  const ref = useRef<HTMLElement>(null);
  const rich = useRichMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const screenY = useTransform(scrollYProgress, [0.15, 0.85], ["0%", "-55%"]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [140, -140]);
  const backY = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const depth = useDepth(scrollYProgress, -1, rich);

  return (
    <article ref={ref} className="relative py-16 md:py-32" aria-labelledby={`project-${p.number}`}>
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div id={`project-${p.number}`} className="lg:col-span-4">
          <ProjectInfo p={p} />
        </div>
        <div className="relative [perspective:1600px] lg:col-span-8">
          {/* back layer */}
          <motion.div
            aria-hidden
            className="absolute -right-4 -top-10 hidden h-[70%] w-[55%] overflow-hidden rounded-xl border border-border opacity-40 md:block"
            style={rich ? { y: backY } : {}}
          >
            <img src={p.image} alt="" className="h-full w-full object-cover object-[50%_70%] blur-[1px]" loading="lazy" />
          </motion.div>

          <motion.div style={depth} className="relative">
            <TiltSurface href={p.liveUrl} label={`Open ${p.title} live site`}>
              <div className="overflow-hidden rounded-xl border border-border-strong bg-surface shadow-depth">
                <div className="flex items-center gap-2 border-b border-border bg-surface-raised px-4 py-3">
                  <span className="size-2.5 rounded-full bg-border-strong" />
                  <span className="size-2.5 rounded-full bg-border-strong" />
                  <span className="size-2.5 rounded-full bg-primary" />
                  <span className="ml-4 flex-1 truncate rounded-md bg-background/60 px-3 py-1 font-mono text-[0.7rem] text-muted-foreground">
                    {p.title.toLowerCase().replace(/\s+/g, "")}.com
                  </span>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <motion.img
                    src={p.image}
                    alt={`${p.title} full-page website screenshot`}
                    className="absolute left-0 top-0 w-full"
                    style={rich ? { y: screenY } : {}}
                    loading="lazy"
                  />
                </div>
              </div>
            </TiltSurface>
          </motion.div>

          {/* front phone layer */}
          <motion.div
            aria-hidden
            className="absolute -bottom-10 -left-6 w-[28%] min-w-28 overflow-hidden rounded-[1.4rem] border-4 border-surface-raised bg-surface shadow-depth md:-left-12"
            style={rich ? { y: phoneY } : {}}
          >
            <img src={p.image} alt="" className="aspect-[9/17] w-full object-cover object-left-top" loading="lazy" />
          </motion.div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [p1, p2, p3, p4] = projects;
  return (
    <section id="work" className="relative py-12 md:py-40">
      <div className="container-x">
        <SectionLabel index="05">Selected work</SectionLabel>
        <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-display text-[clamp(3rem,9vw,5.5rem)] font-bold leading-[0.88]">
            <SplitWords text="Projects" />
            <br />
            <SplitWords text="that perform." wordClassName="text-outline-primary" baseDelay={0.15} />
          </h2>
          <p className="max-w-xs text-muted-foreground">
            A few recent builds — each one designed around a real business goal.
            <span className="mt-2 block font-mono text-xs">({String(projects.length).padStart(2, "0")} case studies)</span>
          </p>
        </div>
      </div>
      <div className="mt-12 md:mt-20">
        {p1 && <SplitProject p={p1} />}
        {p2 && <SplitProject p={p2} reverse />}
        {p3 && <ImmersiveProject p={p3} />}
        {p4 && <BrowserProject p={p4} />}
      </div>
    </section>
  );
}
