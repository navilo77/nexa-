'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  {
    id: 'nexus',
    title: 'NEXUS',
    tagline: 'The Digital Research Station',
    problem: 'Portfolios are static, boring artifacts that fail to capture how a developer actually thinks and evolves.',
    solution: 'A living digital ecosystem — part portfolio, part knowledge OS — that demonstrates thinking, not just output.',
    architecture: 'Astro + React frontend, FastAPI backend, Supabase + PgVector for AI-powered search and RAG, Three.js for 3D.',
    technologies: ['Astro', 'React', 'Three.js', 'FastAPI', 'Supabase', 'PgVector', 'GSAP', 'Framer Motion'],
    future: 'Agent ecosystem, WebXR spatial layer, Voice interface, Autonomous knowledge updates.',
    status: 'active' as const,
    year: 2026,
    color: '#7c3aed',
    gradient: 'from-violet-600/20 to-purple-800/10',
    border: 'border-violet-500/30',
    links: { github: '#', live: '#' },
  },
  {
    id: 'headmaster',
    title: 'Headmaster AI',
    tagline: 'Adaptive Learning Intelligence',
    problem: 'Generic educational tools fail to adapt to individual learners, leading to inefficient study paths and disengagement.',
    solution: 'An AI-powered adaptive learning system that models mastery, generates personalized content, and dynamically adjusts curriculum.',
    architecture: 'FastAPI backend with mastery algorithms, React frontend, PostgreSQL for progress tracking, LLM integration for content generation.',
    technologies: ['FastAPI', 'React', 'PostgreSQL', 'LLMs', 'Python', 'Docker'],
    future: 'Voice interaction, Spaced repetition integration, Multi-subject knowledge graphs.',
    status: 'active' as const,
    year: 2025,
    color: '#1d4ed8',
    gradient: 'from-blue-600/20 to-indigo-800/10',
    border: 'border-blue-500/30',
    links: { github: '#' },
  },
  {
    id: 'knowledge-graph',
    title: 'Knowledge Graph Engine',
    tagline: 'Interconnected Ideas',
    problem: 'Notes and research exist in isolation — no system for discovering relationships between ideas across different domains.',
    solution: 'A semantic knowledge graph that automatically discovers and visualizes connections between research notes, concepts, and projects.',
    architecture: 'Python NLP pipeline, NetworkX for graph computation, D3.js for visualization, Supabase for persistence.',
    technologies: ['Python', 'NLP', 'NetworkX', 'D3.js', 'Supabase', 'FastAPI'],
    future: 'LLM-powered concept extraction, Automatic linking, Knowledge gap detection.',
    status: 'research' as const,
    year: 2025,
    color: '#059669',
    gradient: 'from-emerald-600/20 to-teal-800/10',
    border: 'border-emerald-500/30',
    links: {},
  },
  {
    id: 'automation',
    title: 'Automation Suite',
    tagline: 'Productivity Systems',
    problem: 'Repetitive tasks across development workflows consume hours that could be spent on creative work.',
    solution: 'A collection of automation scripts and agent-powered workflows that handle code generation, documentation, deployment, and reporting.',
    architecture: 'Python scripts, GitHub Actions CI/CD, AI agents for code review and documentation generation.',
    technologies: ['Python', 'GitHub Actions', 'AI Agents', 'Bash', 'Docker', 'Webhooks'],
    future: 'Full agent orchestration, Autonomous PR review, Self-healing deployments.',
    status: 'active' as const,
    year: 2024,
    color: '#d97706',
    gradient: 'from-amber-600/20 to-orange-800/10',
    border: 'border-amber-500/30',
    links: { github: '#' },
  },
];

const statusLabel: Record<string, string> = {
  active: 'Active',
  archived: 'Archived',
  research: 'Research',
};

const statusColor: Record<string, string> = {
  active: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  archived: 'text-white/40 bg-white/5 border-white/10',
  research: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
};

export const ProjectsSection: React.FC = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedProject = projects.find(p => p.id === selected);

  return (
    <section id="projects" className="relative py-32 bg-[#0a0a0f]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-violet-900/8 blur-3xl" />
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
          <span className="text-xs font-semibold tracking-widest uppercase text-violet-400 mb-3 block">02 · Projects</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">What I Build</h2>
          <p className="text-white/40 text-lg max-w-2xl">Each project follows a clear narrative — problem, solution, architecture, and future vision.</p>
        </motion.div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              id={`project-${project.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onClick={() => setSelected(selected === project.id ? null : project.id)}
              className={`relative p-6 rounded-2xl border cursor-pointer transition-all duration-300 group hover:scale-[1.02] ${
                selected === project.id
                  ? `bg-gradient-to-br ${project.gradient} ${project.border} shadow-xl`
                  : 'bg-white/3 border-white/8 hover:bg-white/5 hover:border-white/15'
              }`}
            >
              {/* Top row */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: project.color + '33', border: `1px solid ${project.color}44` }}
                  >
                    {project.title.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg">{project.title}</h3>
                    <p className="text-white/40 text-xs">{project.tagline}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${statusColor[project.status]}`}>
                    {statusLabel[project.status]}
                  </span>
                  <span className="text-white/20 text-xs">{project.year}</span>
                </div>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.technologies.slice(0, 5).map((tech) => (
                  <span key={tech} className="px-2 py-0.5 text-xs rounded bg-white/5 text-white/50 border border-white/8">
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 5 && (
                  <span className="px-2 py-0.5 text-xs rounded bg-white/5 text-white/30 border border-white/8">
                    +{project.technologies.length - 5}
                  </span>
                )}
              </div>

              <p className="text-white/50 text-sm leading-relaxed line-clamp-2">{project.solution}</p>

              <div className="mt-4 flex items-center gap-2 text-xs" style={{ color: project.color }}>
                <span>{selected === project.id ? 'Close details' : 'View details'}</span>
                <svg className={`w-3 h-3 transition-transform duration-300 ${selected === project.id ? 'rotate-90' : 'rotate-0'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Expanded project details */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              key={selectedProject.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className={`overflow-hidden rounded-3xl border bg-gradient-to-br ${selectedProject.gradient} ${selectedProject.border}`}
            >
              <div className="p-8">
                <div className="grid md:grid-cols-3 gap-8">
                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-widest mb-2">Problem</p>
                    <p className="text-white/70 text-sm leading-relaxed">{selectedProject.problem}</p>
                  </div>
                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-widest mb-2">Architecture</p>
                    <p className="text-white/70 text-sm leading-relaxed">{selectedProject.architecture}</p>
                  </div>
                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-widest mb-2">Future Expansion</p>
                    <p className="text-white/70 text-sm leading-relaxed">{selectedProject.future}</p>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-white/10 flex gap-3">
                  {selectedProject.links.github && (
                    <a href={selectedProject.links.github} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-sm transition-all">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/></svg>
                      GitHub
                    </a>
                  )}
                  {selectedProject.links.live && (
                    <a href={selectedProject.links.live} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-sm transition-all">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
