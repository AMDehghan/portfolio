// English texts. Keep the structure identical to fa.js. Words wrapped in asterisks (*like this*) are shown in the accent color.
import {
  marquee,
  processSteps,
  projects,
  services,
  team,
} from "../database.js";
import { localize } from "./localizeData.js";

export default {
  brand: "Amirmohsen Dehghan",
  numerals: "0123456789",
  intl: "en-US",
  listSeparator: ", ",
  meta: {
    title: "Amirmohsen Dehghan | Web Designer & Developer",
    description:
      "Personal portfolio of Amirmohsen Dehghan. Designing and building modern, fast, and thoughtful web experiences.",
    ogLocale: "en_US",
  },
  ui: {
    skip: "Skip to content",
    switchLang: "Switch language to Persian",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
  },
  nav: {
    label: "Main menu",
    links: ["About", "Services", "Work", "Contact"],
    cta: "Contact Me",
    open: "Open menu",
    close: "Close menu",
  },
  hero: {
    pill: 'Personal Portfolio · AMD',
    title: '*Amirmohsen* *Dehghan* — Web Designer & Developer.',
    text: 'Designing and developing modern, functional websites tailored to business needs.',
    cta1: 'View Projects',
    cta2: 'Contact Me',
    scroll: "Scroll",
  },
  about: {
    title: "About Me",
    intro: "I’m Amirmohsen Dehghan, a Web Designer & Developer focused on building modern, functional, and thoughtful digital experiences. To me, a website is more than a collection of pages; it’s a combination of design, performance, and user experience.",
    role: "Web Designer & Developer",
    philosophyTitle: "Working Philosophy",
    principles: [
      { title: "Design with Purpose", text: "Every visual decision should serve a purpose." },
      { title: "Function Meets Aesthetics", text: "A beautiful interface should also work exceptionally well." },
      { title: "Attention to Detail", text: "Small details make a meaningful difference in the final experience." },
    ],
    skillsTitle: "Skills & Technologies",
    groups: { frontend: "Frontend", backend: "Backend", tools: "Tools" },
  },
  marquee: localize(marquee, "en"), // src/database.js (جدول marquee)
  services: {
    eyebrow: "01 — Services",
    title: "What I can help you with.",
    items: localize(services, "en"), // src/database.js (جدول services)
  },
  work: {
    eyebrow: 'SELECTED WORK',
    title: 'Selected Projects.',
    sub: 'A selection of digital experiences designed and developed with a focus on functionality, clarity, and detail.',
    empty: "Our portfolio will be added here soon.",
    viewAll: "View all projects",
    live: 'Visit live site',
    typeLabel: 'Project type',
    siteLabel: 'Website',
    stackLabel: 'Technologies',
    soon: 'Preview coming soon',
    open: "View project details",
    // Projects live in src/database.js (table: projects)
    projects: localize(projects, "en"),
  },
  worksPage: {
    eyebrow: "Work",
    title: "All projects",
    sub: "Projects I've designed and developed. Open any of them to see the details.",
    all: "All",
    filterLabel: "Filter by category",
  },
  projectPage: {
    back: "All projects",
    client: "Client",
    year: "Year",
    services: "Services",
    results: "Results",
    visit: "Visit the project",
    gallery: "Project images",
    more: "More projects",
    prev: "Previous project",
    next: "Next project",
    cta: "Have a project in mind?",
    ctaText: "If you have an idea, I'd be happy to hear about it.",
    notFoundTitle: "Project not found",
    notFoundText:
      "The address may be wrong, or the project may have been removed.",
  },
  process: {
    eyebrow: "03 — Process",
    title: "How a project comes together.",
    steps: localize(processSteps, "en"), // src/database.js (جدول processSteps)
  },
  manifesto:
    "I build every project with *care*, *detail*, and a focus on *user* *experience.*",
  team: {
    eyebrow: "04 — Team",
    title: "The people behind Haft Studio.",
    // src/database.js (جدول team)
    members: localize(team, "en"),
  },
  contact: {
    eyebrow: "04 — Contact",
    title: "Let's talk about your project.",
    sub: "If you have a project in mind or a question, send a message. I'll get back to you soon.",
    name: "Your name",
    phone: "Phone number",
    service: "What do you need?",
    message: "Tell me about your project",
    submit: "Send message",
    sending: "Sending…",
    serviceOptions: [
      "Website design & development",
      "UI / UX design",
      "Frontend optimization",
      "Motion & interaction",
      "Other",
    ],
    errors: {
      nameRequired: "Please enter your name.",
      phoneRequired: "Please enter your phone number.",
      phoneInvalid: "The phone number is not valid. Enter digits only.",
      offline:
        "You are not connected to the internet. Check your connection and try again.",
      network:
        "Could not reach the server. Try again in a moment, or contact me directly using the phone number and email above.",
      failed:
        "Sending failed. Try again, or contact me directly using the phone number and email above.",
    },
    sent: "Your message has been sent. I'll get back to you soon.",
  },
  privacy: {
    eyebrow: "Privacy",
    title: "What we do with your information.",
    sub: "A short, plain explanation of what we collect, why we collect it, and who sees it.",
    updated: "Last updated: November 2026",
    sections: [
      {
        title: "What we collect",
        text: [
          "Only what you type into the contact form: your name and company, phone number, the service you’re interested in, and a few lines about your project. We don’t ask for accounts, passwords or payment details.",
        ],
      },
      {
        title: "How we use it",
        text: [
          "Only to get back to you and talk about your project. We don’t sell your number, and we don’t use it for marketing.",
        ],
      },
      {
        title: "Where your message goes",
        text: [
          "The contact form runs on a service called Web3Forms, which delivers your message to my email. That means the service handles your message on its way to me. Beyond that, I don’t share your information with anyone, unless the law requires it.",
        ],
      },
      {
        title: "Cookies and tracking",
        text: [
          "Our site doesn’t set cookies and has no analytics or advertising tools. The only thing saved in your browser is your light or dark mode choice, so the site looks the way you left it. Fonts load from our own site, not from outside services.",
          "Like any website, our hosting server may keep ordinary technical records, such as your IP address and the time of your visit, for security and troubleshooting.",
        ],
      },
      {
        title: "How long we keep it",
        text: [
          "For as long as we need it to reply to you and work on your project. You can ask us at any time to send you what we have, correct it, or delete it.",
        ],
      },
      {
        title: "Questions?",
        text: [
          "Ask us anything about your information. If this page changes, it will be updated here.",
        ],
      },
    ],
    contactCta: "Email us",
  },
  footer: {
    privacy: "Privacy",
    rights: "© {year} Amirmohsen Dehghan · All rights reserved.",
    fallbackYear: "2026",
  },
};
