import { ResearchItem } from '../types/portfolio';

/**
 * Honest breakdown of completed technical exercises, ongoing experiments,
 * and future topics Rahul Mishra plans to explore.
 */
export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: 'completed-packet-parsing',
    title: 'IPv4 Packet Capture & Protocol Parsing',
    stage: 'Completed',
    domain: 'Network Security',
    summary:
      'Built a Python + Scapy packet capture utility (CodeAlpha_BasicNetworkSniffer) to inspect raw IPv4 headers, transport protocols, and basic payload extraction.',
    notes: [
      'Implemented protocol filtering for TCP, UDP, and ICMP traffic with unit tests via pytest.',
      'Documented interface enumeration and Npcap/Linux raw socket permission requirements.',
    ],
  },
  {
    id: 'completed-url-heuristics',
    title: 'Client-Side URL Anatomy & Phishing Heuristics',
    stage: 'Completed',
    domain: 'Defensive Security',
    summary:
      'Explored static RFC 3986 URL analysis in TypeScript across PhisGuard and UnPhish to flag deceptive subdomains, IP hosts, and Punycode homoglyphs locally.',
    notes: [
      'Focused on zero-network-leakage inspection directly in browser JavaScript.',
      'Paired technical indicators with clear educational explanations of email authentication (SPF, DKIM, DMARC).',
    ],
  },
  {
    id: 'ongoing-sentinel-x',
    title: 'Full-Stack Security Platform Architecture (Sentinel-X)',
    stage: 'Ongoing Experiments',
    domain: 'AI & Security Engineering',
    summary:
      'Experimenting with modular TypeScript backend design (Express, Prisma, Helmet, rate limiting, JWT) and React analytical dashboards inside Sentinel-X.',
    notes: [
      'Working on separating service modules cleanly (reportService and dashboardService refactoring).',
      'Evaluating how AI-assisted summaries can support defensive triage without over-trusting model outputs.',
    ],
  },
  {
    id: 'ongoing-web-hardening',
    title: 'Authentication & Web Boundary Hardening',
    stage: 'Ongoing Experiments',
    domain: 'Application Security',
    summary:
      'Practicing server-side schema validation (Zod), CORS discipline, HTTP security headers, and safe session boundaries across web projects.',
    notes: [
      'Testing how misconfigured headers or permissive input parsing expand application attack surface.',
      'Applying least-privilege defaults in Express APIs and client-side state handling.',
    ],
  },
  {
    id: 'future-offensive-fundamentals',
    title: 'Offensive Security Methodology & Lab Practice',
    stage: 'Exploring Next',
    domain: 'Offensive Security',
    summary:
      'Deepening hands-on understanding of vulnerability discovery, enumeration workflows, and common OWASP web attack paths to better understand defense.',
    notes: [
      'Studying how small configuration oversights chain into broader privilege or access issues.',
      'Building repeatable note-taking habits around reproduction steps and root-cause mitigations.',
    ],
  },
  {
    id: 'future-systems-isolation',
    title: 'Linux Internals & Container Isolation Mechanics',
    stage: 'Exploring Next',
    domain: 'Systems Security',
    summary:
      'Planning deeper study into Linux namespaces, capabilities, process isolation, and practical Docker hardening for multi-service security tools.',
    notes: [
      'Connecting B.Tech OS coursework directly to real container configuration and minimal runtime images.',
    ],
  },
];
