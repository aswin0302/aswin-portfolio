import { Blocks, Clapperboard, Globe, Layers, Palette } from "lucide-react";

/* Hero section content. Edit the copy here — Hero.jsx only handles layout. */

export const hero = {
  eyebrow: "Hello, I'm Aswin",
  availability: "Open to Opportunities",

  // `accent` must appear inside `title`; it is highlighted in the primary colour.
  title: "Designing Digital Experiences That Feel Simple & Meaningful.",
  accent: "Simple & Meaningful.",

  description:
    "I'm a UI/UX Designer and Visual Designer passionate about creating intuitive digital experiences, thoughtful interfaces and engaging visual content.",

  services: [
    { label: "UI/UX Design", icon: Layers },
    { label: "Web Design", icon: Globe },
    { label: "Visual Design", icon: Palette },
    { label: "WordPress", icon: Blocks },
    { label: "Video Editing", icon: Clapperboard },
  ],

  primaryCta: { label: "Explore My Work", href: "#projects" },
  secondaryCta: { label: "View Resume", href: "/Aswin-Resume.pdf" },

  portraitAlt:
    "Portrait of Aswin, a young man with short dark hair and a trimmed beard, wearing an olive-green t-shirt and standing outdoors on a pier.",

  // Floating glass cards around the portrait (facts from the CV only).
  tools: { label: "Design tools", items: ["Figma", "Photoshop", "Illustrator"] },
  current: {
    label: "Currently",
    role: "Website & Visual Designer",
    company: "Thinksoft Digital Solutions",
  },
};
