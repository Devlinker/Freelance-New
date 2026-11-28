import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { assets, site, skills, stats } from "@/lib/site";
import { Reveal, SectionLabel, SplitWords, easeOutExpo } from "./motion";

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const bigX = useTransform(scrollYProgress, [0, 1], ["6%", "-10%"]);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden py-28 md:py-40">
      <div className="container-x">
        <SectionLabel index="01">About</SectionLabel>

        <motion.h2
          className="mt-10 font-display text-[clamp(3.2rem,11vw,10rem)] font-bold uppercase leading-[0.85]"
          style={{ x: bigX }}
        >
          <span className="block">A little</span>
          <span className="block text-outline">about me</span>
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
                alt="A developer's desk at night with code on an ultrawide monitor"
                className="absolute inset-0 h-[124%] w-full -translate-y-[12%] object-cover"
                style={{ y: imgY }}
                loading="lazy"
                width={1400}
                height={933}
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-background/90 to-transparent p-5">
                <span className="eyebrow">Based in</span>
                <span className="font-display text-sm font-semibold">{site.location.split(",")[0]}, IN</span>
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col justify-between gap-14 lg:col-span-6 lg:col-start-7">
            <div>
              <p className="font-display text-2xl font-medium leading-snug md:text-[2.1rem] md:leading-[1.25]">
                <SplitWords text={`I'm ${site.name}, a freelance web developer helping businesses and founders turn ideas into websites that feel premium and perform.`} />
              </p>
              <Reveal delay={0.2}>
                <p className="mt-8 max-w-xl leading-relaxed text-muted-foreground">
                  I work across design and development — from planning the structure to writing clean, maintainable
                  code and launching on fast infrastructure. Every project gets the same care: responsive layouts,
                  quick load times, search-friendly foundations and direct communication from start to finish.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-3 border-y border-border">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.1} className="border-l border-border py-7 pl-4 first:border-l-0 first:pl-0 md:pl-6">
                  <div className="font-display text-4xl font-bold md:text-6xl">
                    {s.value.replace("+", "")}
                    <span className="text-primary">+</span>
                  </div>
                  <div className="mt-2 text-xs leading-snug text-muted-foreground md:text-sm">{s.label}</div>
                </Reveal>
              ))}
            </div>

            <div>
              <p className="eyebrow mb-4">Toolkit</p>
              <ul className="flex flex-wrap gap-2">
                {skills.map((s, i) => (
                  <Reveal as="li" key={s} delay={i * 0.04} y={12}>
                    <span className="inline-block rounded-full border border-border px-3.5 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground">
                      {s}
                    </span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
