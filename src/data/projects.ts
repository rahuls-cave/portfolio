import { ProjectItem } from '../types/portfolio';

/**
 * Verified public projects inspected directly from https://github.com/rcryptx
 * and https://github.com/rahuls-cave.
 *
 * Add new projects by appending an entry to VERIFIED_PROJECTS below.
 */
export const VERIFIED_PROJECTS: ProjectItem[] = [
  {
    id: 'sentinel-x',
    title: 'Sentinel-X',
    category: 'AI and Security',
    status: 'In Progress',
    ownerAccount: 'rcryptx',
    ownerLabel: 'Security GitHub (@rcryptx)',
    repoUrl: 'https://github.com/rcryptx/Sentinel-X',
    summary:
      'AI Security Intelligence Platform currently in active development with a React/Vite frontend and an Express/Prisma backend; desktop-agent, docker, docs, and scripts directories are scaffolded as placeholders.',
    verifiedDetails: [
      'Frontend built with React, TypeScript, Vite, Tailwind CSS, Zustand, Recharts, and Zod.',
      'Backend uses Express 5, Prisma ORM, Helmet, express-rate-limit, JWT, bcrypt, and Passport.',
      'Repository refactoring TODOs remain open for reportService and dashboardService modularization.',
      'desktop-agent/, docker/, docs/, and scripts/ currently contain .gitkeep placeholders.',
    ],
    technologies: ['TypeScript', 'React', 'Express', 'Prisma', 'Tailwind CSS', 'Zod'],
    scopeNote:
      'Active full-stack platform under development; auxiliary agent and container folders are scaffolded.',
    visualMotif: 'sentinel',
    screenshotUrl: null,
  },
  {
    id: 'basic-network-sniffer',
    title: 'CodeAlpha_BasicNetworkSniffer',
    category: 'Defensive Security',
    status: 'Completed',
    ownerAccount: 'rcryptx',
    ownerLabel: 'Security GitHub (@rcryptx)',
    repoUrl: 'https://github.com/rcryptx/CodeAlpha_BasicNetworkSniffer',
    summary:
      'Lightweight Python CLI packet sniffer built with Scapy for IPv4 traffic capture, protocol classification (TCP, UDP, ICMP), interface listing, payload previews, and capture log output.',
    verifiedDetails: [
      'Includes sniffer.py for packet capture, parser.py for packet inspection, and a pytest test suite.',
      'Supports interface discovery (--list-interfaces), port/protocol filters, packet counts, and log export.',
      'Built for network analysis, debugging, and foundational cybersecurity study.',
    ],
    technologies: ['Python', 'Scapy', 'pytest'],
    scopeNote:
      'Focused, single-purpose CLI utility with unit tests and documented Linux/Windows (Npcap) usage.',
    visualMotif: 'sniffer',
    screenshotUrl: null,
  },
  {
    id: 'phisguard',
    title: 'PhisGuard',
    category: 'Defensive Security',
    status: 'Completed',
    ownerAccount: 'rcryptx',
    ownerLabel: 'Security GitHub (@rcryptx)',
    repoUrl: 'https://github.com/rcryptx/PhisGuard-rcryptx-',
    summary:
      'Educational phishing-awareness web application combining a curated learning centre, a client-side static URL heuristic inspector, a cybersecurity glossary, and optional Gemini-assisted guidance.',
    verifiedDetails: [
      'Implements Home, Learning Centre, URL Inspector, Practice Lab, Assessments, Glossary, and Light/Dark themes.',
      'Static URL Inspector evaluates IP hosts, homoglyphs, suspicious TLDs, and subdomain tricks locally in-browser.',
      'Server-side ZYNX assistant uses @google/genai when configured; /flashcards route is marked as in development.',
    ],
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'React Router', '@google/genai'],
    scopeNote:
      'Core learning and URL inspection modules are complete; flashcards module remains a scaffolded placeholder.',
    visualMotif: 'phisguard',
    screenshotUrl: null,
  },
  {
    id: 'unphish',
    title: 'CodeAlpha_Unphish',
    category: 'Security Research',
    status: 'Completed',
    ownerAccount: 'rcryptx',
    ownerLabel: 'Security GitHub (@rcryptx)',
    repoUrl: 'https://github.com/rcryptx/CodeAlpha_Unphish',
    summary:
      'Interactive 12-module phishing awareness and social-engineering training platform featuring an RFC 3986 client-side URL analyzer and an offline deterministic fallback guide.',
    verifiedDetails: [
      'Covers phishing mechanics, email header analysis (SPF/DKIM/DMARC), Punycode homoglyphs, and incident response.',
      'In-browser JavaScript URL parser checks 12 static heuristics without sending external DNS or HTTP lookups.',
      'Uses an Express server proxy for optional Gemini guidance paired with an offline curriculum-indexed fallback.',
    ],
    technologies: ['TypeScript', 'React', 'Express', 'Tailwind CSS', '@google/genai'],
    scopeNote:
      'Educational cybersecurity awareness app built with localStorage persistence and zero external tracking.',
    visualMotif: 'unphish',
    screenshotUrl: null,
  },
  {
    id: 'pingoo',
    title: 'Pingoo',
    category: 'Developer Tools',
    status: 'In Progress',
    ownerAccount: 'rcryptx',
    ownerLabel: 'Security GitHub (@rcryptx)',
    repoUrl: 'https://github.com/rcryptx/Pingoo',
    summary:
      'Native Android offline-first GPS multi-destination arrival alarm built with Kotlin, Jetpack Compose, Room persistence, OSMDroid maps, and a foreground location service.',
    verifiedDetails: [
      'Structured using MVVM / Clean Architecture across UI, Domain, Data, and Foreground Service layers.',
      'Uses Room Database v3 for destinations and journey history, plus OSMDroid for OpenStreetMap rendering.',
      'Includes structured engineering documentation in docs/ covering permissions, testing, and arrival logic.',
    ],
    technologies: ['Kotlin', 'Jetpack Compose', 'Room DB', 'OSMDroid'],
    scopeNote:
      'Software engineering project outside cybersecurity, demonstrating native mobile architecture and offline reliability.',
    visualMotif: 'pingoo',
    screenshotUrl: null,
  },
  {
    id: 'basic-codes',
    title: 'Basic-Codes',
    category: 'Learning Projects',
    status: 'Experimental',
    ownerAccount: 'rahuls-cave',
    ownerLabel: 'Personal GitHub (@rahuls-cave)',
    repoUrl: 'https://github.com/rahuls-cave/Basic-Codes',
    summary:
      'Personal practice repository under @rahuls-cave used to store foundational code snippets, small exercises, and consistent daily programming habit tracking.',
    verifiedDetails: [
      'Hosted on personal GitHub account (@rahuls-cave) separately from security-focused @rcryptx repositories.',
      'Intentionally minimal repository for foundational snippets and incremental practice.',
    ],
    technologies: ['Foundational Code', 'GitHub'],
    scopeNote:
      'Basic personal learning log—kept transparent about its introductory scope.',
    visualMotif: 'codes',
    screenshotUrl: null,
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    category: 'Developer Tools',
    status: 'In Progress',
    ownerAccount: 'rahuls-cave',
    ownerLabel: 'Personal GitHub (@rahuls-cave)',
    repoUrl: 'https://github.com/rahuls-cave/portfolio',
    summary:
      'This personal portfolio codebase built with React, TypeScript, Vite, Tailwind CSS, and Motion—featuring dual light/dark themes and live inspection of both GitHub profiles.',
    verifiedDetails: [
      'Modular component and data structure separating verified repository metadata from presentation.',
      'Supports system-aware light and dark themes with localStorage persistence and reduced-motion safeguards.',
      'Queries public GitHub REST APIs separately for @rahuls-cave and @rcryptx without merging accounts.',
    ],
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'Vite', 'Motion'],
    scopeNote:
      'Actively maintained personal site representing Rahul Mishra.',
    visualMotif: 'portfolio',
    screenshotUrl: null,
  },
];
