import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/lib/site";
import { Reveal, SectionLabel, SplitWords } from "./motion";

export function Faq() {
  return (
    <section id="faq" className="border-t border-border bg-surface py-12 md:py-40">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionLabel index="07">FAQ</SectionLabel>
          <h2 className="mt-8 font-display text-[clamp(2.4rem,5vw,5.5rem)] font-bold leading-[0.95]">
            <SplitWords text="Questions," />
            <br />
            <SplitWords text="answered." wordClassName="text-muted-foreground font-light" baseDelay={0.1} />
          </h2>
        </div>
        <Reveal className="lg:col-span-8">
          <Accordion type="single" collapsible defaultValue="faq-0" className="border-t border-border">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`} className="border-border">
                <AccordionTrigger className="group gap-6 py-7 font-display text-lg font-medium hover:no-underline md:text-2xl [&>svg]:size-5 [&[data-state=open]]:text-primary">
                  <span className="flex items-baseline gap-5">
                    <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    {f.q}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-8 pl-10 text-base leading-relaxed text-muted-foreground md:max-w-2xl">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
