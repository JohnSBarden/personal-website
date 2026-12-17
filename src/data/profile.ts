// All site copy lives here. Edit this file to update the landing page.

export const profile = {
  name: "John S. Barden",
  title: "Software Engineering Manager",
  // One-line positioning statement shown directly under the name.
  headline:
    "I lead engineering teams and build dependable web software — from APIs and data to the front ends people use every day.",
  // Short "who I am" paragraphs under the headline.
  bio: [
    "I'm a software engineering manager at Hy-Vee with more than a decade of full-stack experience across healthcare, fintech, and retail. I came up through the code, and I still like understanding a system all the way down before I change it.",
    "I care about the things that keep teams shipping with confidence: well-designed APIs, solid automated testing and CI/CD, and mentoring engineers as they grow.",
  ],
  // Small facts shown beside the portrait.
  stats: [
    { value: "10+", label: "Years shipping production software" },
  ],
  // Focus areas shown next to the stat on the portrait card.
  focus: ["Full-Stack Development", "Cross-Team Collaborator", "Team Leader"],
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
};

export const experience: Role[] = [
  {
    org: "Hy-Vee",
    span: "2024 — Now",
    location: "Remote",
    title: "Software Engineering Manager",
  },
  {
    org: "C2FO",
    span: "2022 — 2024",
    location: "Kansas City, MO",
    title: "Senior Software Engineer",
  },
  {
    org: "AGI Digital",
    span: "2020 — 2022",
    title: "Senior Software Engineer",
  },
  {
    org: "Cerner",
    span: "2016 — 2020",
    title: "Associate Senior Software Engineer",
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
