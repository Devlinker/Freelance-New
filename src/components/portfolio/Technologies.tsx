import { technologies } from "@/lib/site";
import { SectionLabel } from "./motion";
import { cn } from "@/lib/utils";

function Row({ items, reverse }: { items: typeof technologies; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="marquee-paused flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <ul className={cn("flex w-max shrink-0 gap-4 py-2 pr-4", reverse ? "animate-marquee-reverse" : "animate-marquee")}>
        {loop.map((t, i) => (
          <li
            key={`${t.name}-${i}`}
            aria-hidden={i >= items.length}
            className="group flex items-center gap-4 rounded-full border border-border px-6 py-4 transition-[transform,border-color] duration-500 hover:scale-105 hover:border-primary md:px-8 md:py-5"
          >
            <img
              src={t.logo}
              alt=""
              width={32}
              height={32}
              loading="lazy"
              className={cn("size-7 grayscale transition duration-500 group-hover:grayscale-0 md:size-8", t.invert && "invert")}
            />
            <span className="whitespace-nowrap font-display text-lg font-medium md:text-2xl">{t.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Technologies() {
  const half = Math.ceil(technologies.length / 2);
  return (
    <section aria-labelledby="tech-heading" className="border-y border-border bg-surface py-12 md:py-28">
      <div className="container-x mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SectionLabel index="04">Technologies</SectionLabel>
        <h2 id="tech-heading" className="font-display text-2xl font-semibold text-muted-foreground md:text-3xl">
          The stack behind <span className="text-foreground">every build.</span>
        </h2>
      </div>
      <div className="space-y-4">
        <Row items={technologies.slice(0, half)} />
        <Row items={technologies.slice(half)} reverse />
      </div>
    </section>
  );
}
