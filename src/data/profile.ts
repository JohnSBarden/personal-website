// All site copy lives here. Edit this file to update the landing page.

export const profile = {
  name: "John S. Barden",
  title: "Software Engineering Manager",
  // One-line positioning statement shown directly under the name.
  headline:
    "I'm an engineering manager and a technical lead at Hy-Vee.",
  // Short "who I am" paragraphs under the headline.
  bio: [
    "I'm leading backend rewrites, system overhauls, and customer experience through the full stack as the Customer SME and team lead. I have over 10 years of experience physically writing code, and I am on the leading edge of utilizing new and creating custom tooling at my company (and personally).",
  ],
  // Small facts shown beside the portrait.
  stats: [
    { value: "10+", label: "Years writing production software" },
  ],
  // Focus areas shown next to the stat on the portrait card.
  focus: ["Full-Stack Development", "Engineering Management", "Mentoring"],
  // Set to an address to show an "Email me" button; leave null to hide it.
  email: null as string | null,
  links: {
    linkedin: "https://www.linkedin.com/in/jbarden/",
    github: "https://github.com/JohnSBarden",
    bluesky: "https://bsky.app/profile/johnnycashmoney.bsky.social",
  },
};

export type Role = {
  org: string;
  /** Overall span shown in the left column, e.g. "2024 — Now". */
  span: string;
  location?: string;
  /** Last title held at the company. */
  title: string;
  summary?: string;
  /** Projects led, shown in a collapsible under the role; the whole role row toggles it. */
  led?: string[];
};

export const experience: Role[] = [
  {
    org: "Hy-Vee",
    span: "2024 — Now",
    location: "Remote",
    title: "Software Engineering Manager",
    led: [
      "Pharmacy sales improvements: DoorDash integration, HSA/FSA card acceptance, point of sale enhancement",
      "Loyalty system rewrite, re-imagining the rewards structure for customers",
      "Authentication overhaul, moving from vulnerable and legacy systems to state-of-the-art",
      "Founded the Engineering Culture Committee",
    ],
  },
  {
    org: "C2FO",
    span: "2022 — 2024",
    location: "Kansas City, MO",
    title: "Senior Software Engineer",
    led: [
      "Focus on rounding out individual performance, improving mentorship capabilities, and shoring up weaknesses as a team member",
    ],
  },
  {
    org: "AGI Digital",
    span: "2020 — 2022",
    title: "Senior Software Engineer",
    led: [
      "Visual rendering of complex data systems to translate large amounts of data to end-users",
      "Lead developer on software for a brand new product, from concept to implementation, working directly with firmware/hardware engineers",
    ],
  },
  {
    org: "Cerner | Oracle",
    span: "2016 — 2020",
    title: "Associate Senior Software Engineer",
    led: [
      "Joint-lead on internal emergency response software rewrite: complete replacement of the system used for latency-sensitive, mission-critical management of the servers driving EMRs and hospital systems",
      "Introduction to leading projects, gathering requirements, implementation of the development lifecycle end-to-end",
    ],
  },
];

// Shown as one compact row beneath the main roles.
export const internships: { org: string; year: string }[] = [
  { org: "Cerner", year: "2015" },
  { org: "Major Tool & Machine", year: "2014" },
  { org: "NASA Jet Propulsion Laboratory", year: "2013" },
];

export const education = {
  school: "University of Missouri — Columbia",
  degree:
    "Dual Major BS Electrical Engineering / Computer Engineering with Math and Computer Science minors",
  period: "2015",
  honors: ["Eta Kappa Nu (HKN), engineering honor society"],
};

export const toolkit: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Ruby", "TypeScript / JavaScript", "Java", "C#", "SQL"] },
  { group: "Frameworks", items: ["Ruby on Rails", "React", "Node.js", "Spring"] },
  { group: "Data", items: ["PostgreSQL", "Oracle", "MySQL", "MongoDB"] },
  { group: "Leadership & Practice", items: ["Engineering management", "Peer mentoring", "CI/CD", "API design", "Test automation"] },
];
