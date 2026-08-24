export interface GlobeMarker {
  id: 'mcp' | 'skills' | 'agents';
  name: string;
  enName?: string;
  tagline?: string;
  description: string;
  latitude: number; // degrees
  longitude: number; // degrees
  color: string;
  glowColor: string;
  badge?: string;
  advantages?: string[];
  scenarios?: string[];
  ctaText?: string;
  modes?: {
    title: string;
    desc: string;
    target: string;
  }[];
  capabilities?: string[];
}

export interface EcosystemLayerItem {
  id: 'mcp' | 'skills' | 'lab' | 'agents' | 'xiaogu';
  name: string;
  titleBadge?: string;
  subtitle: string;
  statusBadge?: string;
  category: string;
  stage: 1 | 2 | 3 | 4;
  description: string;
  details?: {
    overview?: string;
    modes?: {
      title: string;
      desc: string;
      target: string;
    }[];
    advantages?: string[];
    scenarios?: string[];
    features?: string[];
    subCategories?: string[];
    integrationMethods?: string[];
  };
  metrics?: { label: string; value: string }[];
}

export interface EcosystemStage {
  stage: 1 | 2 | 3 | 4;
  title: string;
  subtitle: string;
  description: string;
  activeModules: ('mcp' | 'skills' | 'lab' | 'agents' | 'xiaogu')[];
  keyHighlights: string[];
}

export interface NewsItem {
  id: string;
  date: string;
  tag: string;
  title: string;
  summary: string;
  source: string;
  link?: string;
}

export interface ScenarioPractice {
  id: string;
  category: string;
  title: string;
  summary: string;
  tag: string;
  accent: 'blue' | 'slate' | 'cyan' | 'violet';
  stats?: { label: string; value: string };
  highlights: string[];
}

export interface MilestoneItem {
  year: string;
  date: string;
  title: string;
  description: string;
  tag: string;
  isLatest?: boolean;
}

export interface FAQItem {
  vol: string;
  category: string;
  question: string;
  answer: string;
  points?: string[];
}

export interface StatItem {
  value: string;
  numeric: number;
  suffix?: string;
  label: string;
  change?: string;
  subtext?: string;
}
