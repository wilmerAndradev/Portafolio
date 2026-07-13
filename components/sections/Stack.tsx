"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Skill {
  name: string;
  category: "Diseño" | "Desarrollo" | "Plataformas" | "IA";
  description: string;
  projectsInfo: string;
  svg: React.ReactNode;
}

const SKILLS: Skill[] = [
  {
    name: "Adobe Illustrator",
    category: "Diseño",
    description: "Diseño vectorial, creación de identidades de marca y assets gráficos publicitarios de alta gama.",
    projectsInfo: "Aplicado en Campaña Silk #1 y Campaña Silk #2.",
    svg: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.87 14.23h-1.5l3.24-8.73h1.59l3.25 8.73h-1.53l-.84-2.43H11l-.87 2.43zm1.18-3.66h2.24l-1.09-3.15h-.05l-1.1 3.15z"/>
      </svg>
    ),
  },
  {
    name: "Adobe Photoshop",
    category: "Diseño",
    description: "Retoque de imágenes de nivel profesional, creación de composiciones visuales complejas y mockups interactivos.",
    projectsInfo: "Aplicado en Campaña Silk #1 y Campaña Silk #2.",
    svg: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-3.23 6.13h3.5c1.8 0 2.8 1 2.8 2.5s-1 2.5-2.8 2.5H10.5v3.1h-1.73V8.13zm1.73 3.39h1.65c.78 0 1.2-.38 1.2-1.07s-.42-1.06-1.2-1.06H10.5v2.13z"/>
      </svg>
    ),
  },
  {
    name: "Adobe After Effects",
    category: "Diseño",
    description: "Creación de motion graphics sofisticados, animaciones fluidas de interfaz y postproducción de video digital.",
    projectsInfo: "Aplicado en Campaña Silk #1.",
    svg: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM9.54 16.23h-1.4l3.14-8.73h1.49l3.15 8.73h-1.43l-.84-2.43H10.4l-.86 2.43zm1.18-3.66h2.24l-1.09-3.15h-.05l-1.1 3.15z"/>
      </svg>
    ),
  },
  {
    name: "Figma",
    category: "Diseño",
    description: "Diseño de interfaces UI/UX moderno, prototipado interactivo a alta fidelidad y desarrollo de sistemas de diseño escalables.",
    projectsInfo: "Aplicado en FuTek Studio y PriceScout Chile.",
    svg: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 12a4 4 0 1 1-4-4h4zm0 0a4 4 0 1 1 4 4h-4zm0 0a4 4 0 1 1 4-4h-4zm0 0a4 4 0 1 1-4 4h4zm0-8a4 4 0 1 1 4 4H8z" />
      </svg>
    ),
  },
  {
    name: "React",
    category: "Desarrollo",
    description: "Desarrollo frontend dinámico basado en componentes reactivos y eficientes. Gestión de estados complejos.",
    projectsInfo: "Aplicado en RetroPaint Studio y PriceScout Chile.",
    svg: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 10.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm0-4.5C7.94 6 5 8.16 5 10.5S7.94 15 12 15s7-2.16 7-4.5S16.06 6 12 6zm0 1c3.14 0 5 1.48 5 3s-1.86 3-5 3-5-1.48-5-3 1.86-3 5-3z" />
        <ellipse cx="12" cy="10.5" rx="9" ry="3.5" fill="none" stroke="currentColor" strokeWidth="0.8" transform="rotate(30 12 10.5)" />
        <ellipse cx="12" cy="10.5" rx="9" ry="3.5" fill="none" stroke="currentColor" strokeWidth="0.8" transform="rotate(90 12 10.5)" />
        <ellipse cx="12" cy="10.5" rx="9" ry="3.5" fill="none" stroke="currentColor" strokeWidth="0.8" transform="rotate(150 12 10.5)" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    category: "Desarrollo",
    description: "Framework reactivo preferido para producción: renderizado en servidor (SSR), generación de sitios estáticos (SSG) y SEO impecable.",
    projectsInfo: "Aplicado en PriceScout Chile y FuTek Studio.",
    svg: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.02 14.58L6.4 10.37V16.6H4.68V7.4h1.7l4.58 6.2V7.4h1.72v9.2h-1.7v-.02zm6.27-5.07c0-1.89-1.29-2.73-2.92-2.73-1.67 0-3 1-3 2.76v3.29h1.72V12.1c0-.85.53-1.29 1.24-1.29s1.23.44 1.23 1.29v3.46h1.73v-3.48z"/>
      </svg>
    ),
  },
  {
    name: "TypeScript",
    category: "Desarrollo",
    description: "Superset de JavaScript que añade tipado estricto estático, garantizando la robustez y escalabilidad en plataformas complejas.",
    projectsInfo: "Aplicado en RetroPaint Studio y PriceScout Chile.",
    svg: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm2.25 14.43c-.88 0-1.66-.46-2.11-1.15l1.32-.77c.21.36.48.56.79.56.34 0 .58-.17.58-.47 0-.32-.27-.45-.88-.71-1.01-.43-1.66-.88-1.66-1.92 0-1 .76-1.74 1.84-1.74.83 0 1.49.38 1.89.98l-1.25.75c-.21-.29-.41-.42-.64-.42-.3 0-.49.16-.49.4 0 .28.2.39.77.63.99.42 1.77.89 1.77 1.95.01 1.09-.76 1.9-2.03 1.9zm-4.75 0h-1.67v-5.27h-1.8v-1.42h5.27v1.42h-1.8v5.27z"/>
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    category: "Desarrollo",
    description: "Diseño y maquetación de interfaces responsivas y adaptables a alta velocidad utilizando clases utilitarias eficientes.",
    projectsInfo: "Aplicado en PriceScout Chile y FuTek Studio.",
    svg: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19 12.001 19c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/>
      </svg>
    ),
  },
  {
    name: "Supabase",
    category: "Plataformas",
    description: "Backend como servicio: base de datos PostgreSQL, autenticación de usuarios de nivel de producción y almacenamiento en la nube.",
    projectsInfo: "Aplicado en PriceScout Chile.",
    svg: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14h-2v-2h2v2zm0-4h-2V7h2v5z"/>
      </svg>
    ),
  },
  {
    name: "Shopify",
    category: "Plataformas",
    description: "Implementación de canales de venta electrónicos robustos en Shopify Enterprise, personalizando código dinámico con Liquid.",
    projectsInfo: "Aplicado en diversos proyectos de e-commerce.",
    svg: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.57 6.44l-3-4.3A1.4 1.4 0 0 0 15.35 1.5h-6.7a1.4 1.4 0 0 0-1.22.64l-3 4.3a.62.62 0 0 0 0 .7L8 12.2l-2.4 8.7a1 1 0 0 0 1.2 1.2L12 21l5.2 1.1a1 1 0 0 0 1.2-1.2L16 12.2l3.57-5.06a.62.62 0 0 0 0-.7zM9.05 3.5h5.9l1.6 2.3H7.45zM12 18.5a1.5 1.5 0 1 1 1.5-1.5 1.5 1.5 0 0 1-1.5 1.5z"/>
      </svg>
    ),
  },
];

export default function Stack() {
  const [activeSkill, setActiveSkill] = useState<Skill>(SKILLS[3]); // Figma por defecto

  const handleScrollToWork = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const target = document.querySelector("#work");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="stack" className="py-24 bg-[#030712] dark:bg-[#030712] text-[#040813] dark:text-white relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Título de Sección */}
        <div className="mb-16">
          <h2 className="font-space font-extrabold text-[clamp(2.5rem,5vw,5rem)] leading-none text-[#040813] dark:text-white tracking-tight">
            TECNOLOGÍAS<span className="text-accent">.</span>
          </h2>
          <p className="font-inter text-sm text-[#040813]/60 dark:text-white/50 mt-4 max-w-md">
            Logotipos interactivos de mis habilidades técnicas principales. Pasa el cursor para ver detalles.
          </p>
        </div>

        {/* Bento Grid Habilidades */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-24">
          {/* Rejilla de Logotipos */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-5 gap-4">
            {SKILLS.map((skill) => (
              <button
                key={skill.name}
                onMouseEnter={() => setActiveSkill(skill)}
                onClick={() => setActiveSkill(skill)}
                className={`glass-panel p-6 flex flex-col items-center justify-center aspect-square gap-3 hover:border-accent/40 hover:bg-accent/5 hover:text-accent transition-all duration-300 group ${
                  activeSkill.name === skill.name
                    ? "border-accent/60 bg-accent/5 text-accent shadow-[0_0_30px_rgba(0,82,255,0.06)]"
                    : "text-[#040813]/40 dark:text-white/30"
                }`}
              >
                {skill.svg}
                <span className="font-space text-[10px] font-medium tracking-wide uppercase text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {skill.name.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>

          {/* Panel de Detalles Dinámico */}
          <div className="lg:col-span-5 h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass-panel p-8 min-h-[300px] flex flex-col justify-between border-accent/20 bg-accent/[0.01]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-space text-[10px] tracking-[0.15em] font-medium text-accent uppercase">
                      {activeSkill.category}
                    </span>
                    <div className="text-accent/60">
                      {activeSkill.svg}
                    </div>
                  </div>

                  <h3 className="font-space font-bold text-2xl text-[#040813] dark:text-white">
                    {activeSkill.name}
                  </h3>

                  <p className="font-inter text-sm text-[#040813]/70 dark:text-white/70 leading-relaxed">
                    {activeSkill.description}
                  </p>

                  <p className="font-inter text-xs text-[#040813]/50 dark:text-white/50 italic border-l border-accent/20 pl-3">
                    {activeSkill.projectsInfo}
                  </p>
                </div>

                <div className="pt-6">
                  <button
                    onClick={handleScrollToWork}
                    className="font-space text-xs font-bold text-[#040813] dark:text-white hover:text-accent dark:hover:text-accent flex items-center gap-1 transition-colors duration-200 underline underline-offset-4"
                  >
                    Ver proyectos donde se aplicó →
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Carrusel Infinito Horizontal */}
        <div className="relative w-full overflow-hidden py-6 border-y border-[#040813]/5 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.01]">
          <div className="animate-infinite-scroll flex items-center gap-16 select-none">
            {/* Primer set de logos */}
            {SKILLS.map((logo, index) => (
              <div
                key={`carrusel-1-${index}`}
                className="flex items-center gap-3 text-[#040813]/30 dark:text-white/20 hover:text-accent dark:hover:text-accent transition-colors duration-300 cursor-default"
              >
                {logo.svg}
                <span className="font-space text-xs font-bold tracking-wider uppercase">
                  {logo.name}
                </span>
              </div>
            ))}
            {/* Duplicamos para efecto infinito */}
            {SKILLS.map((logo, index) => (
              <div
                key={`carrusel-2-${index}`}
                className="flex items-center gap-3 text-[#040813]/30 dark:text-white/20 hover:text-accent dark:hover:text-accent transition-colors duration-300 cursor-default"
              >
                {logo.svg}
                <span className="font-space text-xs font-bold tracking-wider uppercase">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
