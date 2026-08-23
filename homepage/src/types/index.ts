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
  step: '01' | '02' | '03' | '04' | '05';
  description: string;
  details?: string[];
  accent: 'blue' | 'sky' | 'cyan' | 'indigo' | 'navy';
}

export interface EcosystemFlowNode {
  id: 'mcp' | 'skills' | 'lab' | 'agents' | 'xiaogu';
  step: '01' | '02' | '03' | '04' | '05';
  name: string;
  caption: string;
  size: 'hero' | 'wide' | 'half';
  chips?: string[];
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
