import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import devLinkerLogo from "@/assets/DevLinkerLogo.webp";
import { scrollToId, easeOutExpo } from "./motion";
import { cn } from "@/lib/utils";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: easeOutExpo, delay: 0.2 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled ? "border-b border-border bg-background/70 backdrop-blur-xl" : "border-b border-transparent",
        )}
      >
        <div className="container-x flex h-[72px] items-center justify-between">
          <a href="#top" onClick={go("top")} className="group flex items-center" aria-label="Dev Linker — home">
            <img
              src={devLinkerLogo}
              alt="Dev Linker"
              className="h-24 w-auto object-contain transition-opacity group-hover:opacity-90"
            />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} className="link-underline text-sm text-muted-foreground transition-colors hover:text-foreground">
                {n.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            onClick={go("contact")}
            className="hidden items-center gap-2 rounded-full border border-border-strong px-4 py-2 text-sm transition-colors hover:border-primary hover:text-primary md:inline-flex"
          >
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-primary" />
              <span className="relative size-2 rounded-full bg-primary" />
            </span>
            Available for projects
          </a>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-border-strong md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-background px-5 pb-10 pt-28 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {nav.map((n, i) => (
                <motion.a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={go(n.id)}
                  className="flex items-baseline justify-between border-b border-border py-4 font-display text-4xl font-semibold"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: easeOutExpo }}
                >
                  {n.label}
                  <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                </motion.a>
              ))}
            </nav>
            <div className="space-y-1 text-sm text-muted-foreground">
              <p>{site.email}</p>
              <p>{site.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
