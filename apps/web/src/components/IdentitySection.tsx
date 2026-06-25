'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const roles = [
  {
    id: 'developer',
    title: 'Developer',
    icon: '⚡',
    color: 'from-violet-600/20 to-purple-600/20',
    border: 'border-violet-500/30',
    accent: 'text-violet-400',
    description: 'Crafting performant, scalable web experiences with modern frameworks and clean architecture.',
    skills: ['Astro', 'React', 'TypeScript', 'Python', 'FastAPI'],
  },
  {
    id: 'builder',
    title: 'Builder',
    icon: '🔨',
    color: 'from-blue-600/20 to-cyan-600/20',
    border: 'border-blue-500/30',
    accent: 'text-blue-400',
    description: 'Turning ideas into production systems. Infrastructure, APIs, databases, deployments.',
    skills: ['Docker', 'Supabase', 'PostgreSQL', 'Nginx', 'GitHub Actions'],
  },
  {
    id: 'researcher',
    title: 'Researcher',
    icon: '🔬',
    color: 'from-emerald-600/20 to-teal-600/20',
    border: 'border-emerald-500/30',
    accent: 'text-emerald-400',
    description: 'Exploring the frontiers of AI, LLMs, RAG systems, and autonomous agents.',
    skills: ['LLMs', 'RAG', 'PgVector', 'AI Agents', 'Prompt Engineering'],
  },
  {
    id: 'experimenter',
    title: 'Experimenter',
    icon: '🧪',
    color: 'from-orange-600/20 to-amber-600/20',
    border: 'border-orange-500/30',
    accent: 'text-orange-400',
    description: 'Pushing boundaries with 3D graphics, spatial computing, robotics, and emerging tech.',
    skills: ['Three.js', 'WebXR', 'Robotics', 'SVG Animations', 'Shaders'],
  },
];

const timeline = [
  { year: '2022', title: 'Web Development Foundation', desc: 'Mastered HTML, CSS, JS, and the core web stack.', type: 'learning' },
  { year: '2023', title: 'Full-Stack Leap', desc: 'Built first production apps with React, FastAPI, and PostgreSQL.', type: 'milestone' },
  { year: '2024', title: 'AI Integration Era', desc: 'Dove into LLMs, RAG pipelines, and autonomous AI agents.', type: 'milestone' },
  { year: '2025', title: 'Systems Thinking', desc: 'Architecture, scalability, Supabase, Docker, and infrastructure.', type: 'project' },
  { year: '2026', title: 'NEXUS — Digital Research Station', desc: 'Launched as an evolving personal OS for knowledge and ideas.', type: 'milestone' },
];

export const IdentitySection: React.FC = () => {
  const [activeRole, setActiveRole] = useState('developer');
  const current = roles.find(r => r.id === activeRole) || roles[0];

  return (
    <section id="identity" className="relative py-32 bg-[#0a0a0f] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-violet-900/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-blue-900/10 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-violet-400 mb-3 block">01 · Identity</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">Who Am I</h2>
          <p className="text-white/40 text-lg max-w-2xl">A developer who codes, an experimenter who explores, and a researcher who questions — all in one continuously evolving system.</p>
        </motion.div>

        {/* Role cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {roles.map((role, i) => (
            <motion.button
              key={role.id}
              id={`role-${role.id}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => setActiveRole(role.id)}
              className={`relative p-5 rounded-2xl border text-left transition-all duration-300 group cursor-pointer ${
                activeRole === role.id
                  ? `bg-gradient-to-br ${role.color} ${role.border} shadow-lg`
                  : 'bg-white/3 border-white/8 hover:bg-white/5 hover:border-white/15'
              }`}
            >
              <span className="text-3xl mb-3 block">{role.icon}</span>
              <h3 className={`font-bold text-lg ${activeRole === role.id ? role.accent : 'text-white/70'} transition-colors`}>
                {role.title}
              </h3>
              {activeRole === role.id && (
                <motion.div
                  layoutId="role-indicator"
                  className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-current opacity-60"
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Active role details */}
        <motion.div
          key={activeRole}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className={`p-8 rounded-3xl bg-gradient-to-br ${current.color} border ${current.border} mb-24`}
        >
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <h3 className={`text-2xl font-bold ${current.accent} mb-3`}>{current.icon} {current.title}</h3>
              <p className="text-white/70 text-lg leading-relaxed mb-6">{current.description}</p>
            </div>
            <div className="flex-1">
              <p className="text-white/40 text-xs uppercase tracking-widest mb-4">Core Technologies</p>
              <div className="flex flex-wrap gap-2">
                {current.skills.map((skill) => (
                  <span key={skill} className={`px-3 py-1.5 rounded-lg bg-black/30 ${current.accent} text-sm font-medium border border-white/10`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Growth Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="text-2xl font-bold text-white mb-10">Growth Timeline</h3>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-white/10 to-transparent" />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-6 pl-16 relative"
                >
                  <div className="absolute left-4 top-1 w-4 h-4 rounded-full bg-violet-500 border-2 border-[#0a0a0f] ring-2 ring-violet-500/30" />
                  <div>
                    <span className="text-violet-400 text-xs font-bold tracking-widest">{item.year}</span>
                    <h4 className="text-white font-semibold mt-1">{item.title}</h4>
                    <p className="text-white/40 text-sm mt-1">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
