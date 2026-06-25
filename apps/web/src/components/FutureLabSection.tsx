'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const labSections = [
  {
    id: 'ai-agents',
    icon: '🤖',
    title: 'AI Agents',
    subtitle: 'Autonomous Intelligence',
    description: 'Designing and experimenting with autonomous AI workflows — agents that research, write, review, and act independently.',
    color: 'from-violet-600/20 to-purple-900/10',
    border: 'border-violet-500/25',
    accent: '#7c3aed',
    status: 'active',
    experiments: [
      { title: 'Research Agent', desc: 'Auto-researches topics and generates structured summaries.', status: 'in-progress', tags: ['Python', 'LLM', 'RAG'] },
      { title: 'Content Agent', desc: 'Generates blog posts, docs, and README files from prompts.', status: 'prototype', tags: ['LLM', 'FastAPI'] },
      { title: 'Code Review Bot', desc: 'Autonomous PR review with feedback and suggestions.', status: 'concept', tags: ['GitHub Actions', 'LLM'] },
    ],
  },
  {
    id: 'automation',
    icon: '⚙️',
    title: 'Automation',
    subtitle: 'Productivity Systems',
    description: 'Building systems that eliminate repetitive work — from CI/CD pipelines to intelligent document generation.',
    color: 'from-cyan-600/20 to-blue-900/10',
    border: 'border-cyan-500/25',
    accent: '#0891b2',
    status: 'active',
    experiments: [
      { title: 'Deploy Automation', desc: 'One-command deployment pipeline with health checks.', status: 'complete', tags: ['Docker', 'GitHub Actions'] },
      { title: 'Documentation Generator', desc: 'Auto-generate docs from code using AST analysis + LLMs.', status: 'in-progress', tags: ['Python', 'LLM', 'AST'] },
      { title: 'Smart Scheduler', desc: 'AI-powered task scheduling and prioritization system.', status: 'concept', tags: ['Python', 'Agents'] },
    ],
  },
  {
    id: 'robotics',
    icon: '🦾',
    title: 'Robotics',
    subtitle: 'Physical Intelligence',
    description: 'Exploring how software intelligence can bridge into the physical world — sensors, actuators, and AI decision loops.',
    color: 'from-emerald-600/20 to-teal-900/10',
    border: 'border-emerald-500/25',
    accent: '#059669',
    status: 'research',
    experiments: [
      { title: 'Sensor Fusion', desc: 'Combining data from multiple sensors for environmental awareness.', status: 'concept', tags: ['Python', 'IoT'] },
      { title: 'Decision Loop', desc: 'AI-driven control loop for reactive autonomous behavior.', status: 'concept', tags: ['Python', 'AI'] },
    ],
  },
  {
    id: 'spatial',
    icon: '🌐',
    title: 'Spatial Computing',
    subtitle: 'VR · AR · WebXR',
    description: 'Experimenting with immersive interfaces — WebXR experiences, 3D environments, and AR overlays for the real world.',
    color: 'from-orange-600/20 to-amber-900/10',
    border: 'border-orange-500/25',
    accent: '#d97706',
    status: 'planned',
    experiments: [
      { title: 'WebXR Gallery', desc: 'Walk through a virtual exhibition of NEXUS projects.', status: 'concept', tags: ['Three.js', 'WebXR'] },
      { title: 'AR Notes', desc: 'Overlay knowledge nodes onto real-world surfaces.', status: 'concept', tags: ['AR', 'React'] },
      { title: 'VR Exploration', desc: 'Navigate the Knowledge Galaxy in virtual reality.', status: 'concept', tags: ['Three.js', 'VR'] },
    ],
  },
  {
    id: 'research',
    icon: '📋',
    title: 'Research Notes',
    subtitle: 'Ideas Under Development',
    description: 'A living log of ideas, hypotheses, experiments, and half-built things — because thinking out loud is part of the process.',
    color: 'from-pink-600/20 to-rose-900/10',
    border: 'border-pink-500/25',
    accent: '#db2777',
    status: 'active',
    experiments: [
      { title: 'Personal Knowledge OS', desc: 'An OS for ideas — note → concept → project automatically.', status: 'in-progress', tags: ['Architecture', 'AI'] },
      { title: 'Neural Learning Maps', desc: 'Visualizing how skills relate and compound over time.', status: 'prototype', tags: ['D3.js', 'Data Viz'] },
      { title: 'Semantic Search Layer', desc: 'Full semantic search across all notes and projects.', status: 'in-progress', tags: ['PgVector', 'LLM'] },
    ],
  },
];

const experimentStatusStyle: Record<string, string> = {
  complete: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  'in-progress': 'text-violet-400 bg-violet-500/10 border-violet-500/30',
  prototype: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
  concept: 'text-white/40 bg-white/5 border-white/10',
};

const labStatusStyle: Record<string, string> = {
  active: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  research: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
  planned: 'text-white/40 bg-white/5 border-white/10',
};

export const FutureLabSection: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  return (
    <section id="lab" className="relative py-32 bg-[#0a0a0f]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-900/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-violet-400 mb-3 block">04 · Future Lab</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">What I'm Experimenting With</h2>
          <p className="text-white/40 text-lg max-w-2xl">An experimental research environment — where ideas are messy, prototypes fail fast, and only the best survive.</p>
        </motion.div>

        {/* Lab sections grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {labSections.map((section, i) => (
            <motion.div
              key={section.id}
              id={`lab-${section.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-2xl border bg-gradient-to-br ${section.color} ${section.border} overflow-hidden`}
            >
              {/* Card header */}
              <div
                className="p-6 cursor-pointer"
                onClick={() => setActiveSection(activeSection === section.id ? null : section.id)}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl">{section.icon}</span>
                  <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${labStatusStyle[section.status]}`}>
                    {section.status.charAt(0).toUpperCase() + section.status.slice(1)}
                  </span>
                </div>
                <h3 className="text-white font-bold text-xl mb-1">{section.title}</h3>
                <p className="text-white/40 text-xs font-medium mb-3">{section.subtitle}</p>
                <p className="text-white/60 text-sm leading-relaxed">{section.description}</p>

                <button className="mt-4 flex items-center gap-1 text-xs font-medium" style={{ color: section.accent }}>
                  {activeSection === section.id ? 'Collapse' : `View ${section.experiments.length} experiments`}
                  <svg className={`w-3 h-3 transition-transform duration-300 ${activeSection === section.id ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Experiments */}
              <AnimatePresence>
                {activeSection === section.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden border-t border-white/10"
                  >
                    <div className="p-4 space-y-3">
                      {section.experiments.map((exp, j) => (
                        <div key={j} className="p-4 rounded-xl bg-black/20 border border-white/8">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="text-white text-sm font-semibold">{exp.title}</h4>
                            <span className={`text-xs px-2 py-0.5 rounded-full border ${experimentStatusStyle[exp.status]}`}>
                              {exp.status.replace('-', ' ')}
                            </span>
                          </div>
                          <p className="text-white/50 text-xs mb-3">{exp.desc}</p>
                          <div className="flex flex-wrap gap-1">
                            {exp.tags.map((tag) => (
                              <span key={tag} className="px-2 py-0.5 text-xs rounded bg-white/5 text-white/40 border border-white/8">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
