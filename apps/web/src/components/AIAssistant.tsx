'use client';
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const DEMO_RESPONSES: Record<string, string> = {
  default: "I'm NEXUS AI — your guide through this digital research station. I can explain projects, discuss architecture, walk you through experiments in the Future Lab, or answer questions about the technology stack. What would you like to explore?",
  nexus: "NEXUS is a living digital ecosystem built on Astro 7 for the frontend, FastAPI for the backend, and Supabase + PgVector for AI-powered data. The core philosophy: most portfolios show *what* someone built — NEXUS shows *how* someone thinks. Every section evolves continuously.",
  projects: "Currently there are 4 main projects: NEXUS itself (the research station you're in), Headmaster AI (adaptive learning intelligence), a Knowledge Graph Engine (semantic idea linking), and an Automation Suite. Click any project card to expand the full problem → solution → architecture breakdown.",
  skills: "The technical stack spans across multiple domains: Frontend (Astro, React, Three.js, Framer Motion), Backend (Python, FastAPI), AI (LLMs, RAG, PgVector, Agents), Database (Supabase, PostgreSQL), and Infrastructure (Docker, Nginx). Check the Knowledge Galaxy section for an interactive visual map.",
  architecture: "NEXUS follows a monorepo architecture with Turborepo. The web app (apps/web) is Astro + React with Three.js for 3D experiences. The API (apps/api) is FastAPI serving knowledge, projects, and AI endpoints. Data lives in Supabase with PgVector for semantic vector search.",
  future: "The roadmap goes deep: v1.1 adds better RAG and context memory, v1.2 brings a research database with dynamic knowledge graphs, v1.5 introduces a multi-agent ecosystem, v2.0 adds WebXR and spatial computing, and v3.0 aims for a fully autonomous, self-updating knowledge OS.",
  contact: "You can reach me via email, GitHub, LinkedIn, or X. Scroll down to the Contact section for direct links. I'm open to collaboration on AI systems, innovative web experiences, and anything at the frontier of technology.",
};

function getResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('nexus') || lower.includes('what is')) return DEMO_RESPONSES.nexus;
  if (lower.includes('project')) return DEMO_RESPONSES.projects;
  if (lower.includes('skill') || lower.includes('technolog') || lower.includes('stack')) return DEMO_RESPONSES.skills;
  if (lower.includes('architect') || lower.includes('how')) return DEMO_RESPONSES.architecture;
  if (lower.includes('future') || lower.includes('roadmap') || lower.includes('next')) return DEMO_RESPONSES.future;
  if (lower.includes('contact') || lower.includes('email') || lower.includes('hire')) return DEMO_RESPONSES.contact;
  return DEMO_RESPONSES.default;
}

const suggestedQuestions = [
  'What is NEXUS?',
  'Tell me about the projects',
  'What is the architecture?',
  'What is the future roadmap?',
];

export const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      content: DEMO_RESPONSES.default,
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    await new Promise(r => setTimeout(r, 800 + Math.random() * 600));
    const response = getResponse(text);
    setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: response, timestamp: new Date().toISOString() }]);
    setIsTyping(false);
  };

  return (
    <>
      {/* Floating button */}
      <motion.button
        id="ai-assistant-btn"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: 'spring' }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-violet-600 to-purple-700 text-white shadow-xl shadow-violet-500/30 flex items-center justify-center hover:scale-110 transition-transform ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}>
          🤖
        </motion.div>
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[#0a0a0f] animate-pulse" />
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] h-[520px] max-h-[calc(100vh-6rem)] flex flex-col rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50 bg-[#0f0f1a]/95 backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10 bg-gradient-to-r from-violet-600/20 to-purple-600/10">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-purple-700 flex items-center justify-center text-lg">
                🤖
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold text-sm">NEXUS AI</p>
                <p className="text-white/40 text-xs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                  Online · Personal Guide
                </p>
              </div>
              <button
                id="close-ai-chat"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-white/50 hover:text-white flex items-center justify-center transition-all"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-purple-700 flex items-center justify-center text-sm mr-2 mt-1 flex-shrink-0">
                      🤖
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-violet-600 text-white rounded-tr-sm'
                        : 'bg-white/8 text-white/85 rounded-tl-sm border border-white/8'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-purple-700 flex items-center justify-center text-sm">🤖</div>
                  <div className="px-4 py-3 rounded-2xl bg-white/8 border border-white/8 rounded-tl-sm">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ y: [0, -4, 0] }}
                          transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }}
                          className="w-1.5 h-1.5 rounded-full bg-white/40"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Suggested questions */}
            {messages.length <= 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-2">
                {suggestedQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="px-3 py-1.5 text-xs rounded-full bg-white/5 text-white/60 border border-white/10 hover:bg-violet-600/20 hover:text-violet-300 hover:border-violet-500/30 transition-all"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-white/8">
              <form
                id="ai-chat-form"
                onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
                className="flex gap-2"
              >
                <input
                  id="ai-chat-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything about NEXUS..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white/90 placeholder-white/30 text-sm focus:outline-none focus:border-violet-500/50 focus:bg-white/8 transition-all"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="w-10 h-10 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-all hover:scale-105"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
