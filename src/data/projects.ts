import type { ImageMetadata } from "astro";
import poclimonShot from "../assets/projects/poclimon.png";
import footuiShot from "../assets/projects/footui.png";

/** Where the latest version is published; fetched client-side on the projects page. */
export type Release = { kind: "crate"; name: string } | { kind: "go"; module: string };

export type Project = {
  name: string;
  description: string;
  image: ImageMetadata;
  imageAlt: string;
  /** GitHub "owner/name": the README's first non-badge image replaces `image` client-side. */
  github: string;
  repo: string;
  release?: Release;
  note?: string;
};

export const projects: Project[] = [
  {
    name: "PoCLImon",
    description: "An idle pet game for the terminal. Supports Kitty, Sixel, and iTerm2 graphics.",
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
      "A tui that renders league, club, player, and match data in a browseable, detailed local database.",
    image: footuiShot,
    imageAlt: "footui's matchday overview showing MLS and Premier League tables and recent results",
    github: "JohnSBarden/footui",
    repo: "https://github.com/JohnSBarden/footui",
    release: { kind: "go", module: "github.com/JohnSBarden/footui" },
  },
];
