import { ArrowUp } from "lucide-react";
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { nav, site } from "@/lib/site";
import { whatsappUrl } from "@/lib/contact";
import { Magnetic, scrollToId } from "./motion";

export function Footer() {
  const socials = [
    { label: "GitHub", href: site.github, Icon: FaGithub },
    { label: "LinkedIn", href: site.linkedin, Icon: FaLinkedin },
    { label: "Instagram", href: site.instagram, Icon: FaInstagram },
    { label: "Facebook", href: site.facebook, Icon: FaFacebook },
    { label: "WhatsApp", href: whatsappUrl(site.whatsapp, "Hi, I'm interested in your services. Please share more details.!"), Icon: FaWhatsapp },
  ];

  return (
    <footer className="relative border-t border-border bg-surface pt-12">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-bold">
              {site.name}
              <span className="text-primary">.</span>
            </p>
            <p className="mt-2 text-muted-foreground">
              {site.title} · {site.location.split(",")[0]}
            </p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="eyebrow mb-5">Navigate</p>
            <ul className="space-y-3">
              {nav.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId(n.id);
                    }}
                    className="link-underline text-sm"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="eyebrow mb-5">Connect</p>
            <ul className="space-y-3">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 text-sm">
                    <Icon
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
                    />
                    <span className="link-underline">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex md:col-span-1 md:justify-end">
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollToId("top")}
                className="grid size-14 place-items-center rounded-full border border-border-strong transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                aria-label="Back to top"
              >
                <ArrowUp className="size-5" />
              </button>
            </Magnetic>
          </div>
        </div>

        <p className="mt-20 select-none font-display text-[clamp(4rem,19vw,18rem)] font-bold leading-[0.78] text-outline" aria-hidden>
          {site.name.toLowerCase()}
        </p>
        <div className="flex flex-col justify-between gap-2 border-t border-border py-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Designed & developed in Coimbatore.</p>
        </div>
      </div>
    </footer>
  );
}
