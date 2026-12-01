export type ThemeMode = 'light' | 'dark';

export interface GitHubIdentity {
  id: 'rahuls-cave' | 'rcryptx';
  label: string;
  roleDescription: string;
  username: string;
  url: string;
}

export interface ProfileConfig {
  name: string;
  wordmark: string;
  roleLabel: string;
  location: string;
  education: string;
  email: string;
  portraitUrl: string;
  heroHeading: string;
  heroSubheading: string;
  interests: string[];
  aboutParagraphs: string[];
  githubAccounts: GitHubIdentity[];
}

export type SkillCategory =
  | 'Programming'
  | 'Cybersecurity'
  | 'Development'
  | 'Tools and Platforms';

export interface SkillGroup {
  category: SkillCategory;
  description: string;
  items: {
    name: string;
    note: string;
  }[];
}

export type ProjectCategory =
  | 'All'
  | 'AI and Security'
  | 'Defensive Security'
  | 'Security Research'
  | 'Developer Tools'
  | 'Learning Projects';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Experimental';

export type ProjectVisualMotif =
  | 'sentinel'
  | 'sniffer'
  | 'phisguard'
  | 'unphish'
  | 'pingoo'
  | 'codes'
  | 'portfolio';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: ProjectStatus;
  ownerAccount: 'rcryptx' | 'rahuls-cave';
  ownerLabel: string;
  repoUrl: string;
  summary: string;
  verifiedDetails: string[];
  technologies: string[];
  scopeNote: string;
  visualMotif: ProjectVisualMotif;
  screenshotUrl?: string | null;
}

export type ResearchStage = 'Completed' | 'Ongoing Experiments' | 'Exploring Next';

export interface ResearchItem {
  id: string;
  title: string;
  stage: ResearchStage;
  domain: string;
  summary: string;
  notes: string[];
}

export interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
}
