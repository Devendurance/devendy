import type { Contribution } from "./types";
import piTelegramCard from "@/assets/contributions/pi-antigravity-opencode-telegram-card.webp";
import openbotCard from "@/assets/contributions/openbot-setup-guide-card.webp";
import reasonRpgCard from "@/assets/contributions/reason-machines-3d-rpg-card.webp";
import claudeChatgptCard from "@/assets/contributions/claude-chatgpt-workflow-card.webp";
import hermesCard from "@/assets/contributions/hermes-agents-openbot-mobile-card.webp";
import reasonFpsCard from "@/assets/contributions/reason-machines-fps-card.webp";
import sorcerersCard from "@/assets/contributions/league-of-sorcerers-card.webp";
import minervaCard from "@/assets/contributions/minerva-empire-card.webp";
import minervaBuildCard from "@/assets/contributions/minerva-empire-build-log-card.webp";
import chogCard from "@/assets/contributions/chog-royale-card.webp";
import telepiReleaseCard from "@/assets/contributions/telepi-v050-release-card.webp";
import openbotSpecCard from "@/assets/contributions/openbot-spec-commercial-card.webp";
import openbotBtsCard from "@/assets/contributions/openbot-commercial-bts-card.webp";
import reasonbotSpecCard from "@/assets/contributions/reasonbot-spec-ad-card.webp";
import openbotCharacterCard from "@/assets/contributions/openbot-character-studies-card.webp";
import stargladeCard from "@/assets/contributions/starglade-card.webp";
import beancatReviewCard from "@/assets/contributions/beancat-ai-review-card.webp";
import sorcerersFullPage from "@/assets/contributions/previews/league-of-sorcerers-full-page.webp";
import minervaFullPage from "@/assets/contributions/previews/minerva-empire-full-page.webp";
import telepiReleaseFullPage from "@/assets/contributions/previews/telepi-v050-release-full-page.webp";

export const contributions: Contribution[] = [
  {
    slug: "telepi-v050-model-discovery",
    title: "TelePi v0.5.0: model discovery and selection",
    type: "oss",
    year: "2026",
    status: "published",
    summary:
      "An upstream contribution to TelePi, the Telegram bridge for the Pi coding agent: synced the model catalog with Pi 1.4, added grouped and searchable /model discovery, and kept model choices per chat or topic. Shipped in TelePi v0.5.0.",
    stack: ["TypeScript", "Pi SDK", "Telegram"],
    previewKind: "page-capture",
    links: [
      { label: "Read the release", href: "https://github.com/benedict2310/TelePi/releases/tag/v0.5.0", kind: "article", verification: "verified" },
      { label: "Pull request #34", href: "https://github.com/benedict2310/TelePi/pull/34", kind: "reference", verification: "verified" },
    ],
    visual: {
      src: telepiReleaseCard,
      alt: "TelePi v0.5.0 release page showing the Pi SDK 1.10 upgrade notes and the model discovery features.",
      width: 1600,
      height: 900,
      fullPage: {
        src: telepiReleaseFullPage,
        alt: "Full-page capture of the TelePi v0.5.0 release notes with the contributor credits.",
        width: 1600,
        height: 1941,
        verification: "verified",
      },
      verification: "verified",
    },
    verification: "verified",
  },
  {
    slug: "pi-antigravity-opencode-telegram",
    title: "Pi, Antigravity and OpenCode on Telegram",
    type: "tutorial",
    year: "2026",
    status: "published",
    summary:
      "A full VPS setup for running the Pi, OpenCode and Antigravity CLIs from Telegram, so the agents keep working after the laptop closes.",
    stack: ["Telegram", "VPS", "OpenCode"],
    previewKind: "post-media",
    links: [
      { label: "Read the guide", href: "https://x.com/geniusendy/status/2117587797787754926", kind: "article", verification: "verified" },
    ],
    visual: {
      src: piTelegramCard,
      alt: "Setup guide cover showing Telegram messages routed through an always-on VPS into the Pi, OpenCode and Antigravity CLIs.",
      width: 1600,
      height: 640,
      verification: "verified",
    },
    verification: "verified",
  },
  {
    slug: "openbot-setup-guide",
    title: "OpenBot setup guide",
    type: "tutorial",
    year: "2026",
    status: "published",
    summary:
      "How to build a Grok Bot style AI agent with OpenBot for free, from account setup through to a working agent.",
    stack: ["OpenBot", "AI agents"],
    previewKind: "post-media",
    links: [
      { label: "Read the guide", href: "https://x.com/geniusendy/status/2121216280258601287", kind: "article", verification: "verified" },
    ],
    visual: {
      src: openbotCard,
      alt: "OpenBot setup guide cover showing the agent builder interface and configuration steps.",
      width: 1600,
      height: 640,
      verification: "verified",
    },
    verification: "verified",
  },
  {
    slug: "reason-machines-3d-rpg",
    title: "A 3D RPG built with Reason Machines",
    type: "review",
    year: "2026",
    status: "published",
    summary:
      "A walkthrough and review of Reason Machines, tested by asking it to build a top-down 3D RPG in three.js instead of a landing page.",
    stack: ["Reason Machines", "Three.js"],
    previewKind: "post-media",
    links: [
      { label: "Read the review", href: "https://x.com/geniusendy/status/2118728600178266289", kind: "article", verification: "verified" },
    ],
    visual: {
      src: reasonRpgCard,
      alt: "Top-down 3D fantasy village scene generated by Reason Machines for the RPG build test.",
      width: 1600,
      height: 900,
      verification: "verified",
    },
    verification: "verified",
  },
  {
    slug: "claude-chatgpt-workflow",
    title: "The Claude + ChatGPT workflow",
    type: "tutorial",
    year: "2026",
    status: "published",
    summary:
      "The trick of logging into a ChatGPT account inside Claude Code's browser and switching to Haiku, extended into a walkthrough for games and project builds.",
    stack: ["Claude Code", "ChatGPT"],
    previewKind: "post-media",
    links: [
      { label: "Watch the walkthrough", href: "https://x.com/geniusendy/status/2119777558128423107", kind: "article", verification: "verified" },
    ],
    visual: {
      src: claudeChatgptCard,
      alt: "Claude Code and ChatGPT open side by side while a sprite generation prompt runs in the browser.",
      width: 1600,
      height: 900,
      verification: "verified",
    },
    verification: "verified",
  },
  {
    slug: "hermes-agents-openbot-mobile",
    title: "Importing Hermes agents into OpenBot",
    type: "tutorial",
    year: "2026",
    status: "published",
    summary:
      "How I imported my Hermes agents into the OpenBot mobile app, including what transfers and what has to be reconfigured.",
    stack: ["Hermes", "OpenBot", "Mobile"],
    previewKind: "post-media",
    links: [
      { label: "Read the walkthrough", href: "https://x.com/geniusendy/status/2121567046173347958", kind: "article", verification: "verified" },
    ],
    visual: {
      src: hermesCard,
      alt: "Hermes agents running inside the OpenBot mobile app after the import.",
      width: 1600,
      height: 900,
      verification: "verified",
    },
    verification: "verified",
  },
  {
    slug: "reason-machines-fps",
    title: "A first-person shooter built with Reason Machines",
    type: "review",
    year: "2026",
    status: "published",
    summary:
      "A sketch turned into a doodle first-person shooter in 1 hour 5 minutes with Opus 5.5 on Reason Machines, then packaged for iOS and Android.",
    stack: ["Reason Machines", "iOS", "Android"],
    previewKind: "post-media",
    links: [
      { label: "Read the review", href: "https://x.com/geniusendy/status/2121691649784864934", kind: "article", verification: "verified" },
    ],
    visual: {
      src: reasonFpsCard,
      alt: "Doodle-style first-person shooter running after being built from a sketch with Reason Machines.",
      width: 1600,
      height: 900,
      verification: "verified",
    },
    verification: "verified",
  },
  {
    slug: "league-of-sorcerers",
    title: "League of Sorcerers",
    type: "game",
    year: "2026",
    status: "published",
    summary:
      "An anime-inspired, third-person action RPG built in Unreal Engine 5.8 for the 2026 Epic AI MegaJam, submitted after three days of broken rigs and failed packaging.",
    stack: ["Unreal Engine 5.8", "Game jam"],
    previewKind: "embed",
    links: [
      { label: "Play on itch.io", href: "https://geniusendy.itch.io/league-of-sorcerers", kind: "game", verification: "verified" },
      { label: "Read the jam post", href: "https://x.com/geniusendy/status/2122357385058566569", kind: "article", verification: "verified" },
    ],
    visual: {
      src: sorcerersCard,
      alt: "League of Sorcerers itch.io page showing the game description, feature list and trailer.",
      width: 1280,
      height: 800,
      fullPage: {
        src: sorcerersFullPage,
        alt: "Full-page capture of the League of Sorcerers itch.io page with the 2026 Epic AI MegaJam banner, description and gameplay screenshots.",
        width: 1280,
        height: 2860,
        verification: "verified",
      },
      verification: "verified",
    },
    embed: {
      provider: "itch",
      src: "https://itch.io/embed/5377113",
      title: "League of Sorcerers on itch.io",
      width: 552,
      height: 167,
      href: "https://geniusendy.itch.io/league-of-sorcerers",
      verification: "verified",
    },
    verification: "verified",
  },
  {
    slug: "kaigen-3d-minerva-empire",
    title: "Kaigen 3D and Minerva Empire",
    type: "review",
    year: "2026",
    status: "published",
    summary:
      "A first look at Kaigen 3D while building a kingdom-builder MMO for the OpenGame jam, with art direction locked, environments generated in Meshy AI and a browser build at the end.",
    stack: ["Kaigen 3D", "Meshy AI", "OpenGame"],
    previewKind: "page-capture",
    links: [
      { label: "Play on OpenGame", href: "https://opengame.io/@geniusendy/minerva-empire", kind: "game", verification: "verified" },
      { label: "Read the review", href: "https://x.com/geniusendy/status/2124436913612304444", kind: "article", verification: "verified" },
    ],
    visual: {
      src: minervaCard,
      alt: "Minerva Empire OpenGame page showing the kingdom builder key art and play button.",
      width: 1280,
      height: 800,
      fullPage: {
        src: minervaFullPage,
        alt: "Full-page capture of the Minerva Empire OpenGame page with the playable build, version notes and game details.",
        width: 1280,
        height: 1903,
        verification: "verified",
      },
      verification: "verified",
    },
    verification: "verified",
  },
  {
    slug: "minerva-empire-build-log",
    title: "Building Minerva Empire",
    type: "build-log",
    year: "2026",
    status: "published",
    summary:
      "Day 3 of Minerva Empire: the founder's trial, resolution presets for lower-end devices and combat polish, built with Kaigen 3D, Claude Code, a DeepSeek harness and Meshy AI.",
    stack: ["Kaigen 3D", "Claude Code", "DeepSeek", "Meshy AI"],
    previewKind: "post-media",
    links: [
      { label: "Read the build log", href: "https://x.com/geniusendy/status/2125748917824594006", kind: "article", verification: "verified" },
    ],
    visual: {
      src: minervaBuildCard,
      alt: "Minerva Empire build log screenshot showing the builder mode founder's trial with cottages placed around the town hall.",
      width: 1600,
      height: 900,
      verification: "verified",
    },
    verification: "verified",
  },
  {
    slug: "chog-royale",
    title: "CHog Royale",
    type: "game",
    year: "2026",
    status: "published",
    summary:
      "A real-time card and tower strategy game with battle decks, commanders and troops, made with Devin for the Loadout.xyz game jam.",
    stack: ["Devin", "Game jam"],
    previewKind: "post-media",
    links: [
      { label: "Read the build thread", href: "https://x.com/geniusendy/status/2118324072752848964", kind: "article", verification: "verified" },
    ],
    visual: {
      src: chogCard,
      alt: "CHog Royale trailer frame showing the card and tower strategy game battlefield.",
      width: 1600,
      height: 900,
      verification: "verified",
    },
    verification: "verified",
  },
  {
    slug: "openbot-spec-commercial",
    title: "OpenBot spec feature commercial",
    type: "ai-generation",
    year: "2026",
    status: "published",
    summary:
      "A 42-second spec feature commercial for OpenBot, made with Muse Image 2 in CapCut Design Studio, plus Muse Video 2 and Happy Wan on Beancat AI.",
    stack: ["Muse Image 2", "Muse Video 2", "Happy Wan", "CapCut", "Beancat AI"],
    previewKind: "post-media",
    links: [
      { label: "Watch the commercial", href: "https://x.com/geniusendy/status/2135138648307998959", kind: "article", verification: "verified" },
    ],
    visual: {
      src: openbotSpecCard,
      alt: "Frame from the OpenBot spec feature commercial showing a white car on a forest mountain road.",
      width: 854,
      height: 480,
      verification: "verified",
    },
    verification: "verified",
  },
  {
    slug: "openbot-commercial-bts",
    title: "OpenBot commercial: behind the scenes",
    type: "ai-generation",
    year: "2026",
    status: "published",
    summary:
      "Alternate Kling 4.5 Preview generations from Higgsfield made while exploring the OpenBot spec commercial, posted as behind-the-scenes cuts that did not make the final to keep OpenBot's real branding.",
    stack: ["Kling 4.5 Preview", "Higgsfield"],
    previewKind: "post-media",
    links: [
      { label: "Watch the BTS", href: "https://x.com/geniusendy/status/2135397450336600083", kind: "article", verification: "verified" },
    ],
    visual: {
      src: openbotBtsCard,
      alt: "Behind-the-scenes Kling generation for the OpenBot commercial showing a car on a dirt mountain road with the caption the world does not wait.",
      width: 848,
      height: 480,
      verification: "verified",
    },
    verification: "verified",
  },
  {
    slug: "reasonbot-spec-ad",
    title: "Reasonbot 50-second spec ad",
    type: "ai-generation",
    year: "2026",
    status: "published",
    summary:
      "A 50-second spec ad for Reasonbot, with images from ChatGPT Image 2.6 Sunburst via CapCut AI, sound and narration from ElevenCreative, and animation from Muse Video 2.",
    stack: ["CapCut AI", "ElevenCreative", "Muse Video 2"],
    previewKind: "post-media",
    links: [
      { label: "Watch the spec ad", href: "https://x.com/geniusendy/status/2134958232338903370", kind: "article", verification: "verified" },
    ],
    visual: {
      src: reasonbotSpecCard,
      alt: "Frame from the Reasonbot spec ad showing a stone cottage with warm windows at dusk.",
      width: 1200,
      height: 675,
      verification: "verified",
    },
    verification: "verified",
  },
  {
    slug: "openbot-character-studies",
    title: "OpenBot commercial: character studies",
    type: "ai-generation",
    year: "2026",
    status: "published",
    summary:
      "Hand-drawn character directions explored for the OpenBot spec commercial, comparing GPT Image 2.6 Sunburst, Muse Image 2 and Seedream 5.5, all created in CapCut AI.",
    stack: ["CapCut AI", "GPT Image 2.6 Sunburst", "Muse Image 2", "Seedream 5.5"],
    previewKind: "post-media",
    links: [
      { label: "See the character studies", href: "https://x.com/geniusendy/status/2135014807371931833", kind: "article", verification: "verified" },
    ],
    visual: {
      src: openbotCharacterCard,
      alt: "Three hand-drawn character illustration directions for the OpenBot commercial, generated with GPT Image 2.6 Sunburst, Muse Image 2 and Seedream 5.5.",
      width: 1600,
      height: 900,
      verification: "verified",
    },
    verification: "verified",
  },
  {
    slug: "starglade",
    title: "Starglade",
    type: "game",
    year: "2026",
    status: "published",
    summary:
      "A 1v1 pixel-art battle arena game built in 4 hours with DeepSeek V4.1 Flash and Nano Banana 3 on fal, by pointing an agent at a published workflow and asking it to build the same game.",
    stack: ["DeepSeek V4.1 Flash", "Nano Banana 3", "fal"],
    previewKind: "post-media",
    links: [
      { label: "See the build post", href: "https://x.com/geniusendy/status/2133279901847351666", kind: "article", verification: "verified" },
    ],
    visual: {
      src: stargladeCard,
      alt: "Starglade 1v1 pixel-art battle arena gameplay with characters fighting around a crystal core.",
      width: 1200,
      height: 675,
      verification: "verified",
    },
    verification: "verified",
  },
  {
    slug: "beancat-ai-review",
    title: "Beancat AI review",
    type: "review",
    year: "2026",
    status: "published",
    summary:
      "A first review of Beancat AI: Director Mode has Claude plan storyboards, per-scene camera angles and reference matching before generation, then locates and fixes mistakes in a clip instead of regenerating the whole video.",
    stack: ["Beancat AI", "Claude"],
    previewKind: "post-media",
    links: [
      { label: "Read the review", href: "https://x.com/geniusendy/status/2135150698363015186", kind: "article", verification: "verified" },
      { label: "Watch the OpenBot commercial", href: "https://x.com/geniusendy/status/2135138648307998959", kind: "reference", verification: "verified" },
    ],
    visual: {
      src: beancatReviewCard,
      alt: "Beancat AI review post showing the OpenBot spec commercial video produced with the tool.",
      width: 854,
      height: 480,
      verification: "verified",
    },
    verification: "verified",
  },
];
