import coffee from "@/assets/project-coffee.webp";
import dental from "@/assets/project-dental.webp";
import dashboard from "@/assets/project-dashboard.webp";
import textile from "@/assets/project-textile.png";
import workspace from "@/assets/devlinker-about-us.webp";
import heroObject from "@/assets/mathan.png";

/** All portfolio copy and contact details live here so they can be swapped in one place. */
export const site = {
  name: "Dev Linker",
  title: "Freelance Web Developer",
  location: "Coimbatore, Tamil Nadu, India",
  email: "devlinkerinfo@gmail.com",
  web3formsKey: import.meta.env?.["VITE_WEB3FORMS_KEY"] || "8ab489ec-cb99-4661-a4ba-fdf9a6d6bf1e",
  phone: "+91 9944263098",
  whatsapp: "91 9944263098",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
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
    image: dental,
  },
  {
    title: "React Development",
    description: "Interactive interfaces and web apps built with reusable, maintainable React components.",
    image: dashboard,
  },
  {
    title: "Next.js Development",
    description: "Search-friendly, server-rendered sites with excellent load times and clean routing.",
    image: coffee,
  },
  {
    title: "Frontend Development",
    description: "Pixel-accurate builds from your designs — accessible, responsive and production ready.",
    image: workspace,
  },
  {
    title: "Landing Page Development",
    description: "Focused campaign pages designed around one goal: getting people to act.",
    image: heroObject,
  },
  {
    title: "Website Redesign",
    description: "Modernise an outdated site without losing the content and trust you've already built.",
    image: textile,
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
    tags: ["React", "Tailwind CSS", "Laravel", "MySQL"],
    image: coffee,
    liveUrl: "#",
    githubUrl: "https://github.com/",
  },
  {
    number: "02",
    title: "SmileCraft Dental",
    category: "Business Website",
    description:
      "A calm, trustworthy clinic website with clear treatment pages and an appointment-first layout for patients on mobile.",
    tags: ["Next.js", "Tailwind CSS", "SEO"],
    image: dental,
    liveUrl: "#",
  },
  {
    number: "03",
    title: "Nestly",
    category: "Web Application",
    description:
      "A property management dashboard that brings tenants, rent collection and maintenance requests into one focused interface.",
    tags: ["React", "Laravel", "MySQL", "REST API"],
    image: dashboard,
    liveUrl: "#",
    githubUrl: "https://github.com/",
  },
  {
    number: "04",
    title: "Kovai Textiles",
    category: "Website Redesign",
    description:
      "A complete redesign for a textile exporter — a bolder brand presence, organised product catalogue and faster pages.",
    tags: ["HTML5", "Bootstrap", "PHP", "JavaScript"],
    image: textile,
    liveUrl: "#",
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
    q: "Do you provide website development services in Coimbatore?",
    a: "Yes. I'm based in Coimbatore and work with local businesses in person or remotely — and with clients across India and abroad.",
  },
  {
    q: "Can you create a custom website for my business?",
    a: "Absolutely. Every site is designed and built around your brand, audience and goals — no generic templates.",
  },
  {
    q: "Do you develop business websites?",
    a: "Business websites are my core work: service pages, enquiry forms, WhatsApp integration, Google-friendly structure and easy updates.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. I can modernise the design, improve speed and mobile experience, and keep your existing content and search presence intact.",
  },
  {
    q: "Do you work with React and Next.js?",
    a: "Yes — React and Next.js are my main tools for modern, fast websites and web applications. I also work with Laravel and PHP.",
  },
  {
    q: "How can I start a website project with you?",
    a: "Send a message through the form below or on WhatsApp with a short brief. I'll reply within a day to discuss scope, timeline and budget.",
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
