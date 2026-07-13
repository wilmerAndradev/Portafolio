"use client";

import { motion } from "framer-motion";

const STACK_CATEGORIES = [
  {
    discipline: "DESARROLLO WEB",
    technologies:
      "Next.js — React — TypeScript — JavaScript — HTML5 · CSS3 — Tailwind CSS — FastAPI — Supabase — APIs REST — WordPress",
  },
  {
    discipline: "DISEÑO",
    technologies:
      "Figma — Adobe Illustrator — Adobe Photoshop — Adobe After Effects — UI/UX — Branding — Identidad Visual — Diseño Publicitario",
  },
  {
    discipline: "PLATAFORMAS & HERRAMIENTAS",
    technologies: "Shopify Enterprise — Vercel — GitHub — VS Code",
  },
  {
    discipline: "IA & AUTOMATIZACIÓN",
    technologies:
      "Claude API — ChatGPT API — Gemini API — GPTs personalizados — Flujos multi-agente — Antigravity",
  },
];

const LOGO_WALL = [
  {
    name: "Next.js",
    svg: (
      <svg className="w-8 h-8 text-white/30 group-hover:text-white transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.02 14.58L6.4 10.37V16.6H4.68V7.4h1.7l4.58 6.2V7.4h1.72v9.2h-1.7v-.02zm6.27-5.07c0-1.89-1.29-2.73-2.92-2.73-1.67 0-3 1-3 2.76v3.29h1.72V12.1c0-.85.53-1.29 1.24-1.29s1.23.44 1.23 1.29v3.46h1.73v-3.48z"/>
      </svg>
    ),
  },
  {
    name: "React",
    svg: (
      <svg className="w-8 h-8 text-white/30 group-hover:text-[#61DAFB] transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 10.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm0-4.5C7.94 6 5 8.16 5 10.5S7.94 15 12 15s7-2.16 7-4.5S16.06 6 12 6zm0 1c3.14 0 5 1.48 5 3s-1.86 3-5 3-5-1.48-5-3 1.86-3 5-3z" />
        <ellipse cx="12" cy="10.5" rx="9" ry="3.5" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-white/30 group-hover:text-[#61DAFB] transition-colors duration-300" transform="rotate(30 12 10.5)" />
        <ellipse cx="12" cy="10.5" rx="9" ry="3.5" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-white/30 group-hover:text-[#61DAFB] transition-colors duration-300" transform="rotate(90 12 10.5)" />
        <ellipse cx="12" cy="10.5" rx="9" ry="3.5" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-white/30 group-hover:text-[#61DAFB] transition-colors duration-300" transform="rotate(150 12 10.5)" />
      </svg>
    ),
  },
  {
    name: "Figma",
    svg: (
      <svg className="w-8 h-8 text-white/30 group-hover:text-[#F24E1E] transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 12a4 4 0 1 1-4-4h4zm0 0a4 4 0 1 1 4 4h-4zm0 0a4 4 0 1 1 4-4h-4zm0 0a4 4 0 1 1-4 4h4zm0-8a4 4 0 1 1 4 4H8z" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    svg: (
      <svg className="w-8 h-8 text-white/30 group-hover:text-[#38BDF8] transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19 12.001 19c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/>
      </svg>
    ),
  },
  {
    name: "Shopify",
    svg: (
      <svg className="w-8 h-8 text-white/30 group-hover:text-[#96BF48] transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.57 6.44l-3-4.3A1.4 1.4 0 0 0 15.35 1.5h-6.7a1.4 1.4 0 0 0-1.22.64l-3 4.3a.62.62 0 0 0 0 .7L8 12.2l-2.4 8.7a1 1 0 0 0 1.2 1.2L12 21l5.2 1.1a1 1 0 0 0 1.2-1.2L16 12.2l3.57-5.06a.62.62 0 0 0 0-.7zM9.05 3.5h5.9l1.6 2.3H7.45zM12 18.5a1.5 1.5 0 1 1 1.5-1.5 1.5 1.5 0 0 1-1.5 1.5z"/>
      </svg>
    ),
  },
  {
    name: "GitHub",
    svg: (
      <svg className="w-8 h-8 text-white/30 group-hover:text-white transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.193 22 16.435 22 12.017 22 6.484 17.522 2 12 2z"/>
      </svg>
    ),
  },
];

export default function Stack() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="stack" className="py-24 bg-[#030712] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Título de Sección */}
        <div className="mb-16">
          <h2 className="font-space font-extrabold text-[clamp(2.5rem,5vw,5rem)] leading-none text-white tracking-tight">
            STACK<span className="text-accent">.</span>
          </h2>
          <p className="font-inter text-sm text-white/50 mt-4 max-w-md">
            Tecnologías, metodologías y herramientas que domino e integro en mis flujos de producción.
          </p>
        </div>

        {/* Bloques de Disciplinas */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col"
        >
          {STACK_CATEGORIES.map((category) => (
            <motion.div
              key={category.discipline}
              variants={itemVariants}
              className="py-10 border-t border-white/5 flex flex-col md:grid md:grid-cols-12 gap-6 items-start transition-colors duration-300 hover:bg-white/[0.01] px-4 -mx-4 rounded-xl"
            >
              {/* Disciplina */}
              <div className="md:col-span-4 lg:col-span-3">
                <h3 className="font-space font-bold text-[10px] tracking-[0.15em] text-white/40 uppercase">
                  {category.discipline}
                </h3>
              </div>

              {/* Tecnologías */}
              <div className="md:col-span-8 lg:col-span-9">
                <p className="font-inter text-[clamp(1rem,1.8vw,1.125rem)] text-white/85 leading-relaxed tracking-wide">
                  {category.technologies}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Logo Wall de Simple Icons (sin texto abajo) */}
          <motion.div
            variants={itemVariants}
            className="py-12 border-t border-white/5 mt-6"
          >
            <h3 className="font-space font-bold text-[10px] tracking-[0.15em] text-white/40 uppercase mb-8">
              TECNOLOGÍAS CLAVE
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-6 justify-items-center items-center">
              {LOGO_WALL.map((logo) => (
                <div
                  key={logo.name}
                  className="glass-panel p-4 flex items-center justify-center aspect-square w-20 hover:border-accent/40 hover:bg-accent/5 transition-all duration-300 group"
                  title={logo.name}
                >
                  {logo.svg}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
