/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE. Edit this file to change the site.
 *  In titles, wrap a word in *asterisks* to make it bold italic.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  firstName: "Omar",
  lastName: "Amhaoud",
  role: "Frontend Developer & Digital Marketer",
  location: "Guelmim, Morocco",
  description:
    "Omar Amhaoud: IT specialist, frontend developer and digital marketer from Guelmim, Morocco. Websites, online stores and everything on my desk.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://omaramhaoud.com",
  ogImage: "/og.png",
};

/** Menu: clear section names. `eyebrow` is the small label shown above each section title. */
export const nav = [
  { label: "About", href: "#about", eyebrow: "01 — About me" },
  { label: "Work", href: "#hustles", eyebrow: "02 — Work & services" },
  { label: "Experience", href: "#receipts", eyebrow: "03 — Experience, education & certifications" },
  { label: "Interests", href: "#fixations", eyebrow: "04 — Interests" },
  { label: "Contact", href: "#contact", eyebrow: "05 — Contact" },
];

export const hero = {
  blurb: "A digitized collection of the things on my desk and the stuff living in my head.",
  title: ["welcome to my", "*desk*"],
  emoji: "☕",
};

export const about = {
  title: "about *me*",
  emoji: "😎",
  text: "Hey! I’m Omar. IT specialist, frontend developer and digital marketer from Guelmim, Morocco. I build websites, run online stores, and I’m the one the whole family calls when the Wi-Fi dies.",
  note: "This site is a portfolio, a CV and a desk tour (depending on the day).",
  /** Your photo: put a PNG/JPG in /public/media (e.g. /media/omar.png) and set it here. Empty shows a placeholder. */
  photo: "",
};

export const hustles = {
  title: "the *side hustles*",
  emoji: "🔥",
  items: [
    { art: "laptop", text: "Freelance web development: React, Node.js, WordPress. Since 2021, from anywhere with Wi-Fi." },
    { art: "tshirt", text: "Print on Demand stores: designs on shirts, mugs and everything in between." },
    { art: "camera", text: "Content creation & digital marketing: making things look (and sell) better." },
  ],
  note: "Technically they are not all “side” hustles, but they all take up main-character amounts of brain space.",
} as const;

export const receipts = {
  title: "the *receipts*",
  emoji: "🧾",
  intro: "Proof that I actually did the things.",
  experience: [
    { role: "Freelance & self-education", place: "Self-employed · Remote", year: "2021 — now" },
    { role: "Frontend Developer (intern)", place: "DARCOM Sarl", year: "2021" },
    { role: "IT & Network Support (intern)", place: "ONEP", year: "2019" },
    { role: "IT System Data Services (intern)", place: "AREF Guelmim-Oued Noun", year: "2016" },
  ],
  education: [
    { title: "IT Development Techniques", place: "ISTA NTIC Guelmim", year: "2019 — 2021" },
    { title: "IT & Network Support Maintenance", place: "ISTA NTIC Guelmim", year: "2017 — 2019" },
    { title: "Bachelor’s, English Studies", place: "Université Ibn Zohr, Agadir", year: "" },
    { title: "Microsoft Office Specialist", place: "ISTA NTIC Guelmim", year: "2016" },
  ],
  certs: ["Vibe Coding", "SQL", "SQL for Data", "React.js", "Node.js", "JavaScript", "Rust for JS", "UX Multidevice", "WordPress", "CSS", "HTML"],
  skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Node.js", "SQL", "Rust", "WordPress", "AI Development", "Networking", "IT Support", "Digital Marketing", "E-Commerce"],
};

export const fixations = {
  title: ["hyper", "*-fixations*"],
  items: [
    "AI tools and vibe coding (yes, I have the certificate)",
    "Building stores that sell while I sleep",
    "Pixel-perfect spacing nobody else notices",
    "Cable management and a clean network rack",
    "Spotting marketing trends before they get annoying",
  ],
  note: "(things I could talk about for hours, sorry in advance)",
};

export const contact = {
  title: "say *hi*",
  emoji: "👋",
  text: "Got a project, a store idea or a broken website? I’m open to freelance work. I usually answer within 24 hours.",
  email: "omaramhaoud@gmail.com",
  socials: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/omaramhaoud/" }],
  footer: "Made in Guelmim with too much atay.",
};
