import coffee from "@/assets/project-coffee.webp";
import dental from "@/assets/project-dental.webp";
import dashboard from "@/assets/project-dashboard.webp";
import textile from "@/assets/project-textile.webp";
import workspace from "@/assets/devlinker-about-us.webp";
import heroObject from "@/assets/mathan.webp";
// Services
import Website from "@/assets/Website-Development.webp";
import Landing from "@/assets/Landing-Page.webp";
import Redesign from "@/assets/Website-Redesign.webp";
import SEOAudit from "@/assets/SEO-Audit.webp";
import SocialMedia from "@/assets/Social-Media.webp";
import InstagramAds from "@/assets/Instagram-Ads.webp";

export const site = {
  name: "Dev Linker",
  title: "Freelance Web Developer",
  location: "Coimbatore, Tamil Nadu, India",
  email: "devlinkerinfo@gmail.com",
  web3formsKey: import.meta.env?.["VITE_WEB3FORMS_KEY"] || "8ab489ec-cb99-4661-a4ba-fdf9a6d6bf1e",
  phone: "+91 9944263098",
  whatsapp: "91 9944263098",
  github: "https://github.com/Devlinker",
  linkedin: "https://www.linkedin.com/in/devlinker/",
  instagram: "https://www.instagram.com/devlinkerinfo/",
  facebook: "https://www.facebook.com/share/1EJfXkdYok/",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

export const stats = [
  { value: "2+", label: "Years building for the web" },
  { value: "10+", label: "Websites delivered" },
  { value: "20+", label: "Businesses served" },
];

export const skills = [
  "UI Development",
  "Responsive Design",
  "React",
  "Next.js",
  "Laravel",
  "Tailwind CSS",
  "Technical SEO",
  "SEO Analysis",
  "Meta Ads",
  "Conversion Funnels",
  "Performance",
  "Git workflow",
];

export const services = [
  {
    title: "Business Website Development",
    description: "Fast, credible websites that explain what you do and turn visitors into enquiries.",
    image: Website,
  },
  {
    title: "Landing Page Development",
    description: "Interactive interfaces and web apps built with reusable, maintainable React components.",
    image: Landing,
  },
  {
    title: "Website Redesign",
    description: "Search-friendly, server-rendered sites with excellent load times and clean routing.",
    image: Redesign,
  },
  {
    title: "Website SEO Audit",
    description: "Pixel-accurate builds from your designs — accessible, responsive and production ready.",
    image: SEOAudit,
  },
  {
    title: "Social Media Management",
    description: "Focused campaign pages designed around one goal: getting people to act.",
    image: SocialMedia,
  },
  {
    title: "Instagram Ads Campaign",
    description: "Modernise an outdated site without losing the content and trust you've already built.",
    image: InstagramAds,
  },
];

export const strengths = [
  { title: "Mobile Responsive", text: "Designed for every screen, from phones to wide desktops." },
  { title: "Fast Performance", text: "Optimised images, lean code and quick first loads." },
  { title: "SEO-Friendly", text: "Semantic structure that search engines can read clearly." },
  { title: "Modern UI/UX", text: "Clean layouts and interactions that feel effortless." },
  { title: "Clean & Maintainable", text: "Organised code that is easy to update and extend." },
  { title: "Direct Communication", text: "You talk to the developer — no middlemen, no delays." },
];

const icon = (path: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`;

export const technologies = [
  { name: "HTML5", logo: icon("html5/html5-original.svg") },
  { name: "CSS3", logo: icon("css3/css3-original.svg") },
  { name: "JavaScript", logo: icon("javascript/javascript-original.svg") },
  { name: "React.js", logo: icon("react/react-original.svg") },
  { name: "Next.js", logo: icon("nextjs/nextjs-original.svg"), invert: true },
  { name: "Laravel", logo: icon("laravel/laravel-original.svg") },
  { name: "Tailwind CSS", logo: icon("tailwindcss/tailwindcss-original.svg") },
  { name: "Bootstrap", logo: icon("bootstrap/bootstrap-original.svg") },
  { name: "PHP", logo: icon("php/php-original.svg") },
  { name: "MySQL", logo: icon("mysql/mysql-original.svg") },
  { name: "Git", logo: icon("git/git-original.svg") },
  { name: "GitHub", logo: icon("github/github-original.svg"), invert: true },
];

export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "Kaapi House",
    category: "E-commerce Website",
    description:
      "An online storefront for a specialty coffee roastery — warm editorial visuals, product storytelling and a smooth checkout flow.",
    tags: ["Next.js", "Tailwind CSS", "Laravel", "MySQL"],
    image: coffee,
    liveUrl: "https://cacaoanimation.netlify.app/",
    // githubUrl: "https://github.com/",
  },
  {
    number: "02",
    title: "SmileCraft Dental",
    category: "Business Website",
    description:
      "A calm, trustworthy clinic website with clear treatment pages and an appointment-first layout for patients on mobile.",
    tags: ["Next.js", "Tailwind CSS", "SEO"],
    image: dental,
    liveUrl: "https://runwayanimation.netlify.app/",
  },
  {
    number: "03",
    title: "Nestly",
    category: "Web Application",
    description:
      "A property management dashboard that brings tenants, rent collection and maintenance requests into one focused interface.",
    tags: ["React", "Laravel", "MySQL", "REST API"],
    image: dashboard,
    liveUrl: "/",
    // githubUrl: "https://github.com/",
  },
  {
    number: "04",
    title: "Kovai Textiles",
    category: "Website Redesign",
    description:
      "A complete redesign for a textile exporter — a bolder brand presence, organised product catalogue and faster pages.",
    tags: ["HTML5", "Bootstrap", "PHP", "JavaScript"],
    image: textile,
    liveUrl: "/",
  },
];

export const process = [
  { title: "Discover", text: "Understand the project, audience, goals, and requirements." },
  { title: "Plan", text: "Structure the website and decide the design direction." },
  { title: "Develop", text: "Build responsive, functional, and maintainable components." },
  { title: "Launch", text: "Test the website, optimize performance, and deploy." },
  { title: "Support", text: "Provide maintenance, updates, and support." },
];

export const seoPoints = [
  "Responsive design",
  "Performance optimization",
  "Search-friendly structure",
  "Semantic HTML",
  "Technical SEO basics",
  "Clean website architecture",
];

export const faqs = [
  {
    q: "What services do you provide?",
    a: "I provide Website Development, SEO Services, and Digital Marketing solutions, including Facebook and Instagram Ads to help businesses grow online.",
  },
  {
    q: "Can you create a custom website for my business?",
    a: "Absolutely. I create modern, responsive and user-friendly websites tailored to your brand, business requirements and goals.",
  },
  {
    q: "Do you provide SEO services to improve Google rankings?",
    a: "Yes. I provide On-Page SEO, Off-Page SEO, Technical SEO, Local SEO and Keyword Research to improve your website's search visibility.",
  },
  {
    q: "Do you manage Facebook and Instagram Ads?",
    a: "Yes. I create and manage Meta Ads campaigns for lead generation, brand awareness, audience targeting and business growth.",
  },
  {
    q: "Can you help my business generate more leads?",
    a: "Yes. I combine website development, SEO and Meta Ads strategies to help businesses reach potential customers and generate quality leads.",
  },
  {
    q: "How can I start a project with DevLinker?",
    a: "Contact me through WhatsApp or the enquiry form with your requirements. I'll get back to you to discuss the project, timeline and budget.",
  },
];

export const projectTypes = [
  "Business Website",
  "E-commerce Website",
  "Landing Page",
  "Website Redesign",
  "SEO Optimization",
  "Local SEO",
  "Facebook & Instagram Ads (Meta Ads)",
  "Other",
];

export const budgets = ["Under ₹15,000", "₹15,000 – ₹30,000", "₹30,000 – ₹60,000", "₹60,000 - ₹1,00,000", "Not sure yet"];

export const assets = { heroObject, workspace };
