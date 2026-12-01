import { SkillGroup } from '../types/portfolio';

/**
 * Verified technologies observed across Rahul Mishra's public repositories
 * and stated academic focus. Edit directly in src/data/skills.ts.
 */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming',
    description:
      'Languages actively used across security utilities, web applications, and mobile builds.',
    items: [
      { name: 'Python', note: 'Packet capture utilities, CLI scripts, and foundational exercises' },
      { name: 'TypeScript', note: 'Type-safe frontend and Node.js backend codebases' },
      { name: 'JavaScript', note: 'Browser logic and interactive web applications' },
      { name: 'Kotlin', note: 'Native Android development with Jetpack Compose' },
      { name: 'HTML & CSS', note: 'Semantic document structure and modern layout styling' },
    ],
  },
  {
    category: 'Cybersecurity',
    description:
      'Security concepts and defensive/analytical techniques explored in coursework and repositories.',
    items: [
      { name: 'Network Packet Analysis', note: 'IPv4 capture, TCP/UDP/ICMP classification with Scapy' },
      { name: 'URL & Phishing Heuristics', note: 'RFC 3986 parsing, homoglyph checks, and spoofing indicators' },
      { name: 'Web Security Hardening', note: 'Helmet headers, rate limiting, CORS, and Zod schema validation' },
      { name: 'Authentication Basics', note: 'JWT handling, bcrypt hashing, and cookie-parser workflows' },
    ],
  },
  {
    category: 'Development',
    description:
      'Frameworks and application layers verified in current repositories.',
    items: [
      { name: 'React & Vite', note: 'Component architectures, routing, and fast client builds' },
      { name: 'Tailwind CSS', note: 'Design-token styling and light/dark responsive interfaces' },
      { name: 'Node.js & Express', note: 'REST endpoints, middleware pipelines, and server proxies' },
      { name: 'Prisma ORM', note: 'Typed database schema modeling in backend services' },
      { name: 'Jetpack Compose & Room', note: 'Declarative Android UI and offline local persistence' },
    ],
  },
  {
    category: 'Tools and Platforms',
    description:
      'Development, testing, and environment tooling used in repositories.',
    items: [
      { name: 'Git & GitHub', note: 'Repository management across @rahuls-cave and @rcryptx' },
      { name: 'pytest & Vitest', note: 'Automated unit testing for Python and TypeScript modules' },
      { name: 'Linux CLI', note: 'Network interface diagnostics, permissions, and shell workflows' },
      { name: 'Google GenAI SDK', note: 'Server-side AI integration for educational and triage assistants' },
    ],
  },
];
