"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Skill {
  name: string;
  category: "Diseño" | "Desarrollo" | "Plataformas" | "IA";
  description: string;
  projectsInfo: string;
  svg: React.ReactNode;
  slug: string;
}

const SKILLS: Skill[] = [
  {
    name: "Adobe Illustrator",
    category: "Diseño",
    description: "Diseño vectorial, creación de identidades de marca y assets gráficos publicitarios de alta gama.",
    projectsInfo: "Aplicado en Campaña Silk #1 y Campaña Silk #2.",
    slug: "Illustrator",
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
    slug: "Photoshop",
    svg: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-3.23 6.13h3.5c1.8 0 2.8 1 2.8 2.5s-1 2.5-2.8 2.5H10.5v3.1h-1.73V8.13zm1.73 3.39h1.65c.78 0 1.2-.38 1.2-1.07s-.42-1.06-1.2-1.06H10.5v2.13z"/>
      </svg>
    ),
  },
  {
    name: "Adobe After Effects",
    category: "Diseño",
    description: "Motion graphics, animaciones fluidas de interfaz, efectos visuales avanzados y postproducción de video digital.",
    projectsInfo: "Aplicado en Campaña Silk #1.",
    slug: "after-effect",
    svg: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM9.54 16.23h-1.4l3.14-8.73h1.49l3.15 8.73h-1.43l-.84-2.43H10.4l-.86 2.43zm1.18-3.66h2.24l-1.09-3.15h-.05l-1.1 3.15z"/>
      </svg>
    ),
  },
  {
    name: "Figma",
    category: "Diseño",
    description: "Diseño colaborativo de interfaces UI/UX, prototipado interactivo a alta fidelidad y desarrollo de sistemas de diseño escalables.",
    projectsInfo: "Aplicado en FuTek Studio y PriceScout Chile.",
    slug: "figma",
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
    slug: "react",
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
    description: "Framework reactivo preferido para producción: renderizado en servidor (SSR), generación de sitios estáticos (SSG) y optimizaciones avanzadas.",
    projectsInfo: "Aplicado en PriceScout Chile y FuTek Studio.",
    slug: "next.js",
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
    slug: "Typescript",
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
    slug: "tailwind",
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
    slug: "supabase",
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
    slug: "shopify",
    svg: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.57 6.44l-3-4.3A1.4 1.4 0 0 0 15.35 1.5h-6.7a1.4 1.4 0 0 0-1.22.64l-3 4.3a.62.62 0 0 0 0 .7L8 12.2l-2.4 8.7a1 1 0 0 0 1.2 1.2L12 21l5.2 1.1a1 1 0 0 0 1.2-1.2L16 12.2l3.57-5.06a.62.62 0 0 0 0-.7zM9.05 3.5h5.9l1.6 2.3H7.45zM12 18.5a1.5 1.5 0 1 1 1.5-1.5 1.5 1.5 0 0 1-1.5 1.5z"/>
      </svg>
    ),
  },
];

const SkillLogoImage = ({ skill, className = "w-8 h-8" }: { skill: Skill; className?: string }) => {
  const [isMounted, setIsMounted] = useState(false);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // SSR / before hydration: mostrar SVG inline para evitar imágenes rotas
  if (!isMounted || useFallback) {
    return <div className={`${className} flex items-center justify-center`}>{skill.svg}</div>;
  }

  return (
    <div className={`${className} flex items-center justify-center overflow-hidden`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/logos/${skill.slug}.png`}
        alt={skill.name}
        onError={() => setUseFallback(true)}
        className="w-full h-full object-contain"
      />
    </div>
  );
};

export default function Stack() {
  const [activeSkill, setActiveSkill] = useState<Skill>(SKILLS[3]); // Figma por defecto

  const handleScrollToWork = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    // Dispatch custom event to expand the correct category in the Work section
    const event = new CustomEvent("expand-project-category", {
      detail: { skill: activeSkill.name }
    });
    window.dispatchEvent(event);

    const target = document.querySelector("#work");
    if (target) {
      // Small timeout to allow category expansion before scroll offsets are measured
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth" });
      }, 50);
    }
  };

  return (
    <section id="stack" className="py-24 bg-slate-50 dark:bg-[#0b0f19] text-[#040813] dark:text-white relative overflow-hidden transition-colors duration-300">
      {/* Abstract Creative Gradient Mesh Background & Organic Blobs (Makes backdrop-blur stand out organically) */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
        {/* Layer 1: Ambient Mesh Gradients */}
        <div 
          className="absolute inset-0 opacity-40 dark:opacity-65 transition-opacity duration-300"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 30%, rgba(0, 82, 255, 0.16) 0%, transparent 45%),
              radial-gradient(circle at 80% 20%, rgba(168, 85, 247, 0.12) 0%, transparent 40%),
              radial-gradient(circle at 45% 75%, rgba(6, 182, 212, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 90% 70%, rgba(236, 72, 153, 0.08) 0%, transparent 40%)
            `
          }}
        />

        {/* Layer 2: Moving / Pulsing Organic Glow Blobs (Non-circle fluid shapes) */}
        <div 
          className="absolute top-[10%] left-[15%] w-[420px] h-[380px] rounded-[40%_60%_70%_30%_/_40%_50%_60%_50%] bg-blue-500/8 dark:bg-blue-500/12 blur-[90px] animate-pulse" 
        />
        <div 
          className="absolute bottom-[10%] right-[10%] w-[380px] h-[350px] rounded-[60%_40%_50%_70%_/_50%_60%_40%_60%] bg-purple-500/6 dark:bg-purple-500/10 blur-[80px] animate-pulse" 
          style={{ animationDelay: "2s" }}
        />
        <div 
          className="absolute top-[40%] right-[30%] w-[280px] h-[300px] rounded-[50%_50%_30%_70%_/_50%_40%_60%_50%] bg-cyan-500/6 dark:bg-cyan-500/8 blur-[70px] animate-pulse" 
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Título de Sección */}
        <div className="mb-16">
          <h2 className="font-space font-extrabold text-[clamp(2.5rem,5vw,5rem)] leading-none text-[#040813] dark:text-white tracking-tight">
            TECNOLOGÍAS<span className="text-accent">.</span>
          </h2>
          <p className="font-inter text-sm text-[#040813]/70 dark:text-white/50 mt-4 max-w-md">
            Logotipos interactivos de mis habilidades técnicas principales. Pasa el cursor para ver detalles.
          </p>
        </div>

        {/* Bento Grid Habilidades */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Rejilla de Logotipos */}
          <div className="lg:col-span-7 grid grid-cols-4 sm:grid-cols-5 gap-3">
            {SKILLS.map((skill) => (
              <button
                key={skill.name}
                onMouseEnter={() => setActiveSkill(skill)}
                onClick={() => setActiveSkill(skill)}
                className={`p-3 flex flex-col items-center justify-center aspect-square gap-2.5 rounded-2xl border transition-all duration-300 group active:scale-95 cursor-pointer backdrop-blur-[12px] ${
                  activeSkill.name === skill.name
                    ? "border-accent bg-accent/[0.08] dark:bg-accent/[0.12] text-accent shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] shadow-[0_8px_30px_rgba(0,82,255,0.08)]"
                    : "bg-white/35 dark:bg-[#030712]/15 border-slate-200/40 dark:border-white/5 text-[#040813]/50 dark:text-white/40 hover:bg-white/60 dark:hover:bg-[#030712]/30 hover:border-accent/30 dark:hover:border-accent/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.04)] shadow-[0_4px_20px_rgba(0,0,0,0.02)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
                }`}
              >
                <SkillLogoImage skill={skill} className="w-[58%] h-[58%] text-current transition-transform duration-300 group-hover:scale-110" />
                <span
                  className={`font-inter text-[10.5px] font-normal tracking-wider uppercase text-center transition-all duration-300 leading-none ${
                    activeSkill.name === skill.name
                      ? "opacity-100 text-accent font-semibold"
                      : "opacity-60 group-hover:opacity-100 text-[#040813] dark:text-white"
                  }`}
                >
                  {skill.name.replace("Adobe ", "").replace(" CSS", "")}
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
                className="p-8 min-h-[300px] flex flex-col justify-between rounded-3xl border border-slate-200/50 dark:border-white/10 bg-white/40 dark:bg-[#030712]/25 backdrop-blur-[16px] shadow-[inset_0_1px_2px_rgba(255,255,255,0.5)] dark:shadow-[inset_0_1px_2px_rgba(255,255,255,0.08)] shadow-[0_15px_40px_rgba(0,0,0,0.04)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.3)]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-space text-[10px] tracking-[0.15em] font-medium text-accent uppercase">
                      {activeSkill.category}
                    </span>
                    <div className="text-accent/60">
                      <SkillLogoImage skill={activeSkill} className="w-28 h-28 text-current" />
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
                    className="group font-space text-xs font-bold text-[#040813] dark:text-white hover:text-accent dark:hover:text-accent flex items-center gap-1.5 transition-all duration-200 cursor-pointer min-h-[44px] px-1"
                  >
                    <span>Ver proyectos donde se aplicó</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Carrusel Infinito Horizontal — DESACTIVADO (quitar 'hidden' para reactivar) */}
        <div className="hidden relative w-full overflow-hidden py-6 border-y border-[#040813]/5 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.01]">
          <div className="animate-infinite-scroll flex items-center gap-16 select-none">
            {/* Primer set de logos */}
            {SKILLS.map((logo, index) => (
              <div
                key={`carrusel-1-${index}`}
                className="flex items-center gap-3 text-[#040813]/30 dark:text-white/20 hover:text-accent dark:hover:text-accent transition-colors duration-300 cursor-default"
              >
                <SkillLogoImage skill={logo} className="w-16 h-16 text-current" />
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
                <SkillLogoImage skill={logo} className="w-16 h-16 text-current" />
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
