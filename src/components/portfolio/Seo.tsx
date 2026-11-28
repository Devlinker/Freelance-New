import { motion } from "motion/react";
import { Check } from "lucide-react";
import { seoPoints } from "@/lib/site";
import { Reveal, SectionLabel, SplitWords } from "./motion";

const blocks = [
  { tag: "<header>", cls: "col-span-6 h-10" },
  { tag: "<nav>", cls: "col-span-6 h-7" },
  { tag: "<main>", cls: "col-span-4 row-span-2 h-40" },
  { tag: "<aside>", cls: "col-span-2 row-span-2 h-40" },
  { tag: "<article>", cls: "col-span-3 h-16" },
  { tag: "<section>", cls: "col-span-3 h-16" },
  { tag: "<footer>", cls: "col-span-6 h-9" },
];

export function Seo() {
  return (
    <section className="relative overflow-hidden py-28 md:py-40" aria-labelledby="seo-heading">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionLabel index="07">SEO</SectionLabel>
          <h2 id="seo-heading" className="mt-8 font-display text-[clamp(2.4rem,5.5vw,4.8rem)] font-bold leading-[0.95]">
            <SplitWords text="Websites Built" />
            <br />
            <SplitWords text="for Visibility." wordClassName="text-primary" baseDelay={0.12} />
          </h2>
          <Reveal>
            <p className="mt-8 max-w-lg leading-relaxed text-muted-foreground">
              A beautiful site only works if people can find it. Every build starts with a search-friendly
              foundation, so Google can understand your pages and visitors get a fast, smooth experience.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {seoPoints.map((s, i) => (
              <Reveal as="li" key={s} delay={i * 0.06} y={14} className="flex items-center gap-3 border-b border-border pb-4">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                  <Check className="size-3.5" />
                </span>
                <span className="text-sm md:text-base">{s}</span>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className="relative">
          <div className="ambient-glow absolute inset-[10%] -z-10" aria-hidden />
          <div className="overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-depth" aria-hidden>
            <div className="flex items-center gap-3 border-b border-border px-5 py-3.5">
              <span className="font-mono text-[0.7rem] text-muted-foreground">page structure</span>
              <span className="ml-auto flex items-center gap-2 font-mono text-[0.7rem] text-primary">
                <span className="size-1.5 animate-pulse rounded-full bg-primary" /> crawlable
              </span>
            </div>
            <div className="grid grid-cols-6 gap-2.5 p-5">
              {blocks.map((b, i) => (
                <motion.div
                  key={b.tag}
                  className={`${b.cls} relative flex items-start rounded-md border border-border p-2.5`}
                  animate={{ borderColor: ["var(--color-border)", "var(--color-primary)", "var(--color-border)"], backgroundColor: ["oklch(0 0 0 / 0)", "var(--color-primary-soft)", "oklch(0 0 0 / 0)"] }}
                  transition={{ duration: 1.4, repeat: Infinity, repeatDelay: blocks.length * 0.7 - 1.4, delay: i * 0.7 }}
                >
                  <span className="font-mono text-[0.68rem] text-muted-foreground">{b.tag}</span>
                </motion.div>
              ))}
            </div>
            <div className="border-t border-border p-5">
              <div className="rounded-lg border border-border bg-background/50 p-4">
                <p className="font-mono text-[0.65rem] text-muted-foreground">search preview</p>
                <p className="mt-2 font-display text-base text-primary">Freelance Web Developer in Coimbatore</p>
                <p className="mt-1 text-xs text-muted-foreground">Fast, responsive, SEO-friendly websites for growing businesses…</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
