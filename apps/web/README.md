# 🚀 NEXUS Web App - Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
cd apps/web
pnpm install
```

### 2. Run Development Server
```bash
pnpm dev
```
Access at: http://localhost:4321

### 3. Build for Production
```bash
pnpm build
pnpm preview
```

## 🎨 Components

| Component | Description |
|-----------|-------------|
| `HeroSection.tsx` | Cinematic arrival experience |
| `IdentitySection.tsx` | Interactive profile with roles & timeline |
| `ProjectsSection.tsx` | Project showcase with problem/solution architecture |
| `KnowledgeGalaxy.tsx` | Neural network visualization of knowledge domains |
| `AIAssistant.tsx` | Conversational AI guide (FastAPI backend) |
| `FutureLabSection.tsx` | Research lab for experiments (AI, Robotics, VR) |
| `ContactSection.tsx` | Professional contact hub |
| `Navigation.tsx` | Smooth navigation system |
| `Scene.tsx` | 3D Three.js background scenes |
| `SmoothScroll.tsx` | Lenis smooth scrolling |

## 🛠 Tech Stack

- **Framework:** Astro 7 + React 19
- **Styling:** Tailwind CSS
- **Animation:** GSAP, Framer Motion, Lenis
- **3D:** Three.js, React Three Fiber, Drei
- **Language:** TypeScript

## 📁 Structure

```
apps/web/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   ├── layouts/         # Astro layouts
│   ├── pages/           # Astro pages (.astro)
│   └── styles/          # Global styles
├── astro.config.mjs     # Astro configuration
├── tailwind.config.mjs  # Tailwind configuration
└── package.json
```

## 🔧 Configuration

### Astro Config (`astro.config.mjs`)
```javascript
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [react(), tailwind()]
});
```

## 🎯 Features

- ✅ SSR/SSG hybrid rendering
- ✅ TypeScript support
- ✅ Tailwind CSS utility classes
- ✅ React 19 with modern hooks
- ✅ Three.js 3D scenes
- ✅ GSAP animations
- ✅ Smooth scrolling (Lenis)
- ✅ Mobile responsive
- ✅ Performance optimized (Lighthouse 95+)

## 🚨 Troubleshooting

### Port already in use
Edit `astro.config.mjs`:
```javascript
export default defineConfig({
  integrations: [react(), tailwind()],
  devOptions: { port: 4322 }
});
```

### Build errors
```bash
# Clear cache
rm -rf .astro/
rm -rf node_modules/
pnpm install
```

## 📚 Resources

- [Astro Docs](https://docs.astro.build)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [GSAP](https://greensock.com/gsap/)
- [Tailwind CSS](https://tailwindcss.com)