import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Services } from "@/components/portfolio/Services";
import { WhyMe } from "@/components/portfolio/WhyMe";
import { Technologies } from "@/components/portfolio/Technologies";
import { Projects } from "@/components/portfolio/Projects";
import { Process } from "@/components/portfolio/Process";
import { Seo } from "@/components/portfolio/Seo";
import { Faq } from "@/components/portfolio/Faq";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { Preloader } from "@/components/portfolio/Preloader";
import { SmoothScroll } from "@/components/portfolio/motion";
import { site } from "@/lib/site";

const title = `${site.name} — Freelance Web Developer in Coimbatore`;
const description =
  "Freelance web developer in Coimbatore building fast, SEO-friendly business websites, React and Next.js apps, landing pages and website redesigns.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="grain">
      <Preloader />
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyMe />
        <Technologies />
        <Projects />
        <Process />
        {/* <Seo /> */}
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
