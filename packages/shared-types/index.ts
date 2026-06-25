// Shared TypeScript types for NEXUS

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  architecture: string;
  technologies: string[];
  futureExpansion: string;
  links: {
    github?: string;
    live?: string;
    demo?: string;
  };
  featured: boolean;
  year: number;
  status: 'active' | 'archived' | 'research';
  coverColor: string;
}

export interface KnowledgeNode {
  id: string;
  label: string;
  category: KnowledgeCategory;
  description: string;
  connections: string[];
  proficiency: number; // 0-100
  x?: number;
  y?: number;
  z?: number;
}

export type KnowledgeCategory =
  | 'framework'
  | 'language'
  | 'ai'
  | 'database'
  | 'infrastructure'
  | 'graphics'
  | 'research';

export interface LabSection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  status: 'active' | 'research' | 'planned';
  experiments: Experiment[];
}

export interface Experiment {
  id: string;
  title: string;
  description: string;
  status: 'complete' | 'in-progress' | 'prototype' | 'concept';
  tags: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface IdentityRole {
  title: string;
  description: string;
  icon: string;
  skills: string[];
}

export interface TimelineEntry {
  year: number;
  title: string;
  description: string;
  type: 'milestone' | 'project' | 'learning';
}
