'use client';
import React, { useRef, useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Category = 'framework' | 'language' | 'ai' | 'database' | 'infrastructure' | 'graphics' | 'research';

interface Node {
  id: string;
  label: string;
  category: Category;
  proficiency: number;
  connections: string[];
  description: string;
}

const categoryColors: Record<Category, { bg: string; border: string; text: string; glow: string }> = {
  framework:     { bg: 'bg-violet-500/20', border: 'border-violet-500/50', text: 'text-violet-300', glow: 'shadow-violet-500/30' },
  language:      { bg: 'bg-blue-500/20',   border: 'border-blue-500/50',   text: 'text-blue-300',   glow: 'shadow-blue-500/30' },
  ai:            { bg: 'bg-emerald-500/20', border: 'border-emerald-500/50', text: 'text-emerald-300', glow: 'shadow-emerald-500/30' },
  database:      { bg: 'bg-amber-500/20',  border: 'border-amber-500/50',  text: 'text-amber-300',  glow: 'shadow-amber-500/30' },
  infrastructure:{ bg: 'bg-cyan-500/20',   border: 'border-cyan-500/50',   text: 'text-cyan-300',   glow: 'shadow-cyan-500/30' },
  graphics:      { bg: 'bg-pink-500/20',   border: 'border-pink-500/50',   text: 'text-pink-300',   glow: 'shadow-pink-500/30' },
  research:      { bg: 'bg-orange-500/20', border: 'border-orange-500/50', text: 'text-orange-300', glow: 'shadow-orange-500/30' },
};

const nodes: Node[] = [
  { id: 'astro',     label: 'Astro',         category: 'framework',      proficiency: 90, connections: ['react', 'typescript', 'vite'],         description: 'Static-site + SSR framework for ultra-fast web experiences.' },
  { id: 'react',     label: 'React',         category: 'framework',      proficiency: 95, connections: ['astro', 'typescript', 'framer'],        description: 'UI library for building interactive component trees.' },
  { id: 'python',    label: 'Python',        category: 'language',       proficiency: 90, connections: ['fastapi', 'ai', 'agents'],              description: 'Primary language for AI, automation, and backend systems.' },
  { id: 'typescript',label: 'TypeScript',    category: 'language',       proficiency: 85, connections: ['react', 'astro', 'vite'],               description: 'Typed JavaScript for scalable, maintainable frontends.' },
  { id: 'fastapi',   label: 'FastAPI',       category: 'framework',      proficiency: 88, connections: ['python', 'supabase', 'pgvector'],       description: 'High-performance Python API framework with OpenAPI out of the box.' },
  { id: 'supabase',  label: 'Supabase',      category: 'database',       proficiency: 82, connections: ['pgvector', 'fastapi', 'postgresql'],    description: 'Open-source Firebase alternative with Postgres and realtime.' },
  { id: 'pgvector',  label: 'PgVector',      category: 'database',       proficiency: 75, connections: ['supabase', 'ai', 'agents'],             description: 'Vector similarity search extension for PostgreSQL.' },
  { id: 'ai',        label: 'AI / LLMs',     category: 'ai',             proficiency: 85, connections: ['python', 'agents', 'pgvector'],         description: 'Large language model integration, prompt engineering, RAG pipelines.' },
  { id: 'agents',    label: 'Agents',        category: 'ai',             proficiency: 78, connections: ['ai', 'python', 'automation'],           description: 'Autonomous AI agents for research, content, and automation tasks.' },
  { id: 'automation',label: 'Automation',    category: 'research',       proficiency: 88, connections: ['agents', 'python', 'docker'],           description: 'CI/CD pipelines, workflow automation, and productivity systems.' },
  { id: 'threejs',   label: 'Three.js',      category: 'graphics',       proficiency: 72, connections: ['react', 'glsl', 'r3f'],                 description: '3D graphics rendering in the browser using WebGL.' },
  { id: 'r3f',       label: 'React Three Fiber', category: 'graphics',  proficiency: 70, connections: ['threejs', 'react', 'drei'],             description: 'React renderer for Three.js — 3D scenes as React components.' },
  { id: 'glsl',      label: 'GLSL / Shaders', category: 'graphics',     proficiency: 55, connections: ['threejs', 'r3f'],                       description: 'GPU shader programming for stunning real-time visual effects.' },
  { id: 'docker',    label: 'Docker',        category: 'infrastructure', proficiency: 80, connections: ['fastapi', 'automation', 'nginx'],       description: 'Containerization for reproducible, isolated deployments.' },
  { id: 'robotics',  label: 'Robotics',      category: 'research',       proficiency: 40, connections: ['python', 'agents'],                    description: 'Exploring robotics concepts, sensors, and AI-driven control.' },
  { id: 'vite',      label: 'Vite',          category: 'framework',      proficiency: 85, connections: ['react', 'typescript', 'astro'],         description: 'Lightning-fast frontend build tool and dev server.' },
  { id: 'framer',    label: 'Framer Motion', category: 'framework',      proficiency: 88, connections: ['react', 'astro'],                      description: 'Production-ready animations and gestures for React.' },
  { id: 'nginx',     label: 'Nginx',         category: 'infrastructure', proficiency: 70, connections: ['docker', 'fastapi'],                   description: 'High-performance reverse proxy and web server.' },
  { id: 'postgresql',label: 'PostgreSQL',    category: 'database',       proficiency: 80, connections: ['supabase', 'pgvector', 'fastapi'],      description: 'Relational database — powerful, reliable, extensible.' },
];

export const KnowledgeGalaxy: React.FC = () => {
  const [activeNode, setActiveNode] = useState<Node | null>(null);
  const [filter, setFilter] = useState<Category | 'all'>('all');

  const categories: Array<{ value: Category | 'all'; label: string }> = [
    { value: 'all', label: 'All' },
    { value: 'framework', label: 'Frameworks' },
    { value: 'language', label: 'Languages' },
    { value: 'ai', label: 'AI' },
    { value: 'database', label: 'Database' },
    { value: 'infrastructure', label: 'Infra' },
    { value: 'graphics', label: '3D / Graphics' },
    { value: 'research', label: 'Research' },
  ];

  const displayed = filter === 'all' ? nodes : nodes.filter(n => n.category === filter);

  return (
    <section id="galaxy" className="relative py-32 bg-[#060608] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-violet-900/5 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-violet-400 mb-3 block">03 · Knowledge Galaxy</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">How I Think</h2>
          <p className="text-white/40 text-lg max-w-2xl">An interactive map of my technical universe — every node connected, every skill in context.</p>
        </motion.div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.value}
              id={`filter-${cat.value}`}
              onClick={() => setFilter(cat.value as Category | 'all')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                filter === cat.value
                  ? 'bg-violet-600 text-white border-violet-500'
                  : 'bg-white/5 text-white/50 border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Galaxy grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-12">
          <AnimatePresence>
            {displayed.map((node, i) => {
              const colors = categoryColors[node.category];
              const isActive = activeNode?.id === node.id;
              const isConnected = activeNode?.connections.includes(node.id);
              const isDimmed = activeNode && !isActive && !isConnected;

              return (
                <motion.button
                  key={node.id}
                  id={`node-${node.id}`}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: isDimmed ? 0.3 : 1,
                    scale: isActive ? 1.05 : 1,
                  }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  onClick={() => setActiveNode(isActive ? null : node)}
                  className={`relative p-4 rounded-2xl border text-left cursor-pointer group transition-all duration-300 ${colors.bg} ${colors.border} ${
                    isActive ? `shadow-xl ${colors.glow}` : 'hover:scale-105'
                  } ${isConnected ? 'ring-1 ring-white/20' : ''}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-bold uppercase tracking-wider ${colors.text}`}>
                      {node.category}
                    </span>
                    {isConnected && (
                      <div className="w-1.5 h-1.5 rounded-full bg-white/50 animate-pulse" />
                    )}
                  </div>
                  <p className="text-white font-semibold text-sm mb-3">{node.label}</p>
                  {/* Proficiency bar */}
                  <div className="h-1 w-full bg-black/30 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${node.proficiency}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className={`h-full rounded-full bg-gradient-to-r ${
                        node.proficiency >= 85 ? 'from-emerald-400 to-green-400' :
                        node.proficiency >= 70 ? 'from-violet-400 to-purple-400' :
                        'from-amber-400 to-orange-400'
                      }`}
                    />
                  </div>
                  <p className={`text-xs mt-1 ${colors.text} opacity-70`}>{node.proficiency}%</p>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Active node detail panel */}
        <AnimatePresence>
          {activeNode && (
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.35 }}
              className={`p-6 rounded-2xl border ${categoryColors[activeNode.category].bg} ${categoryColors[activeNode.category].border}`}
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${categoryColors[activeNode.category].bg} ${categoryColors[activeNode.category].text} border ${categoryColors[activeNode.category].border}`}>
                      {activeNode.category}
                    </span>
                    <h3 className="text-white text-xl font-bold">{activeNode.label}</h3>
                  </div>
                  <p className="text-white/60 leading-relaxed">{activeNode.description}</p>
                </div>
                <div className="flex-1">
                  <p className="text-white/30 text-xs uppercase tracking-widest mb-3">Connected to</p>
                  <div className="flex flex-wrap gap-2">
                    {activeNode.connections.map((conn) => {
                      const connNode = nodes.find(n => n.id === conn);
                      if (!connNode) return null;
                      return (
                        <button
                          key={conn}
                          onClick={() => setActiveNode(connNode)}
                          className={`px-3 py-1 text-xs rounded-lg border transition-all hover:scale-105 ${categoryColors[connNode.category].bg} ${categoryColors[connNode.category].text} ${categoryColors[connNode.category].border}`}
                        >
                          {connNode.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
