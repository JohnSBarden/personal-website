import type { ImageMetadata } from "astro";
import poclimonShot from "../assets/projects/poclimon.png";
import footuiShot from "../assets/projects/footui.png";
import lineupShot from "../assets/projects/lineup.png";

/** Where the latest version is published; fetched client-side on the projects page. */
export type Release = { kind: "crate"; name: string } | { kind: "go"; module: string };

export type Project = {
  name: string;
  description: string;
  image: ImageMetadata;
  imageAlt: string;
  /** GitHub "owner/name": the README's first non-badge image replaces `image` client-side. Omit for a project with no public repo. */
  github?: string;
  /** Where the card and its button link: the repo, or the live site when there is no public repo. */
  repo: string;
  /** Button text when `github` is omitted. */
  linkLabel?: string;
  release?: Release;
  note?: string;
};

export const projects: Project[] = [
  {
    name: "Lineup",
    description:
      "A daily game aggregator, where you can keep track of all your games, discover new ones, and share once to your group chats.",
    image: lineupShot,
    imageAlt: "Lineup's Today screen on a phone, next to the app's name and tagline",
    repo: "https://lineu.ps",
    linkLabel: "Open Lineup",
  },
  {
    name: "PoCLImon",
    description: "Rust tui built with ratatui. Just a fun little terminal pets app.",
    image: poclimonShot,
    imageAlt: "PoCLImon title screen in a terminal",
    github: "JohnSBarden/poclimon",
    repo: "https://github.com/JohnSBarden/poclimon",
    release: { kind: "crate", name: "poclimon" },
    note: "Unofficial fan project.",
  },
  {
    name: "footui",
    description:
      "Soccer schedules, scores, and statistics. Written in Go with Bubble Tea.",
    image: footuiShot,
    imageAlt: "footui's matchday overview showing MLS and Premier League tables and recent results",
    github: "JohnSBarden/footui",
    repo: "https://github.com/JohnSBarden/footui",
    release: { kind: "go", module: "github.com/JohnSBarden/footui" },
  },
];
