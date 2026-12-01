import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { assets, site, skills, stats } from "@/lib/site";
import { Magnetic, Reveal, SectionLabel, SplitWords, easeOutExpo, scrollToId } from "./motion";

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const bigX = useTransform(scrollYProgress, [0, 1], ["6%", "-10%"]);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden py-28 md:py-40">
      <div
        aria-hidden
        className="ambient-glow pointer-events-none absolute -right-[15%] top-[10%] -z-10 size-[46vmax] opacity-40"
      />

      <div className="container-x">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionLabel index="01">About Us</SectionLabel>
          <span className="eyebrow hidden items-center gap-2 sm:inline-flex">
            <span className="size-1.5 rounded-full bg-primary" />
            2 Specialists · Web Dev · SEO · Meta Ads
          </span>
        </div>

        <motion.h2
          className="mt-10 font-display text-[clamp(3.2rem,11vw,5.5rem)] font-bold uppercase leading-[0.85]"
          style={{ x: bigX }}
        >
          <span className="block">Two minds</span>
          <span className="block text-outline">One studio</span>
        </motion.h2>

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <motion.div
              className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border"
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              whileInView={{ clipPath: "inset(0% 0 0 0)" }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1.4, ease: easeOutExpo }}
            >
              <motion.img
                src={assets.workspace}
                alt="Dev Linker studio workspace with dual monitors showing code and interface layouts"
                className="absolute inset-0 h-[124%] w-full -translate-y-[12%] object-cover"
                style={{ y: imgY }}
                loading="lazy"
                width={1400}
                height={933}
              />

              <div className="absolute left-5 top-5 inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-background/80 px-3.5 py-1.5 backdrop-blur-md">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-pulse-ring rounded-full bg-primary" />
                  <span className="relative size-2 rounded-full bg-primary" />
                </span>
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-foreground">
                  Dev + Growth Duo
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 grid grid-cols-2 gap-4 border-t border-border bg-background/80 p-5 backdrop-blur-md">
                <div>
                  <span className="eyebrow block">Based in</span>
                  <span className="mt-1 block font-display text-sm font-semibold">
                    {site.location.split(",")[0]}, IN
                  </span>
                </div>
                <div className="text-right">
                  <span className="eyebrow block">Disciplines</span>
                  <span className="mt-1 block font-display text-sm font-semibold text-primary">
                    Web · SEO · Meta Ads
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col justify-between gap-12 lg:col-span-6 lg:col-start-7">
            <div>
              <p className="font-display text-2xl font-medium leading-snug md:text-[2.1rem] md:leading-[1.25]">
                <SplitWords
                  text={`We're ${site.name} — a website developer and an SEO & Meta Ads strategist helping businesses build sites that rank and convert.`}
                />
              </p>
              <Reveal delay={0.2}>
                <p className="mt-8 max-w-xl leading-relaxed text-muted-foreground">
                  Most businesses hire one person to build a website and then struggle to get traffic or enquiries.
                  We teamed up so engineering, search analysis, and paid Meta Ads work together from day one —
                  giving you fast pages, strong Google visibility, and ad funnels built to generate real customers.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-3 border-y border-border">
              {stats.map((s, i) => (
                <Reveal
                  key={s.label}
                  delay={i * 0.1}
                  className="border-l border-border py-7 pl-4 first:border-l-0 first:pl-0 md:pl-6"
                >
                  <div className="font-display text-4xl font-bold md:text-6xl">
                    {s.value.replace("+", "")}
                    <span className="text-primary">+</span>
                  </div>
                  <div className="mt-2 text-xs leading-snug text-muted-foreground md:text-sm">{s.label}</div>
                </Reveal>
              ))}
            </div>

            <div className="space-y-6">
              <div>
                <p className="eyebrow mb-4">Combined Toolkit</p>
                <ul className="flex flex-wrap gap-2">
                  {skills.map((s, i) => (
                    <Reveal as="li" key={s} delay={i * 0.03} y={12}>
                      <span className="inline-block rounded-full border border-border px-3.5 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground">
                        {s}
                      </span>
                    </Reveal>
                  ))}
                </ul>
              </div>

              <Reveal delay={0.15}>
                <Magnetic>
                  <Button type="button" variant="line" size="lg" onClick={() => scrollToId("contact")}>
                    Start a Project With Our Team <ArrowUpRight />
                  </Button>
                </Magnetic>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
