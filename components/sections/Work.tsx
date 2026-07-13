"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/lib/types";

/* ─── DATA ──────────────────────────────────────────────────────────── */

const MOCK_PROJECTS: Project[] = [
  {
    id: "1",
    title: "PriceScout Chile",
    category: "SaaS / Desarrollo",
    description:
      "Plataforma de monitoreo de precios en tiempo real para el mercado chileno. Scraping automatizado, alertas inteligentes y dashboard analítico.",
    stack: ["Next.js", "FastAPI", "Supabase", "Celery"],
    image_url: null,
    link: "https://github.com/wilmerAndradev",
    published: true,
    order: 0,
    created_at: "",
  },
  {
    id: "2",
    title: "FuTek Studio",
    category: "Agencia / Branding",
    description:
      "Sistema de identidad visual completo y sitio web para agencia creativa. Brandbook, tipografía, paleta y animaciones con GSAP.",
    stack: ["Next.js", "GSAP", "Figma"],
    image_url: null,
    link: "https://github.com/wilmerAndradev",
    published: true,
    order: 1,
    created_at: "",
  },
  {
    id: "3",
    title: "Campaña Silk #1",
    category: "Diseño / Publicidad",
    description:
      "Campaña gráfica multiplataforma para lanzamiento de fragancia de lujo. Piezas para redes sociales, OOH y postproducción de video.",
    stack: ["Illustrator", "After Effects", "Photoshop"],
    image_url: null,
    link: null,
    published: true,
    order: 2,
    created_at: "",
  },
  {
    id: "4",
    title: "Campaña Silk #2",
    category: "Diseño / Publicidad",
    description:
      "Campaña visual de continuidad para temporada de ventas. Adaptaciones para redes sociales y punto de venta físico.",
    stack: ["Illustrator", "Photoshop"],
    image_url: null,
    link: null,
    published: true,
    order: 3,
    created_at: "",
  },
  {
    id: "5",
    title: "Elite Moto",
    category: "Web / Desarrollo",
    description:
      "Sitio web para concesionaria de motocicletas con catálogo interactivo, filtros y formulario de cotización.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    image_url: null,
    link: "https://github.com/wilmerAndradev",
    published: true,
    order: 4,
    created_at: "",
  },
  {
    id: "6",
    title: "RetroPaint Studio",
    category: "App / Desarrollo",
    description:
      "App web de dibujo con estética retro. Soporta capas, paletas personalizables y exportación a PNG y SVG.",
    stack: ["React", "TypeScript", "Zustand"],
    image_url: null,
    link: "https://github.com/wilmerAndradev",
    published: true,
    order: 5,
    created_at: "",
  },
];

const CATEGORY_LABELS: Record<string, string> = {
  "SaaS / Desarrollo": "Plataformas SaaS",
  "Agencia / Branding": "Identidad de Marca",
  "Diseño / Publicidad": "Diseño Publicitario",
  "Web / Desarrollo": "Sitios & E-Commerce",
  "App / Desarrollo": "Apps & Productos",
};

const CATEGORY_GRADIENT: Record<string, string> = {
  "SaaS / Desarrollo": "from-blue-950 to-[#0b1628] dark:from-blue-950 dark:to-[#060d1a]",
  "Agencia / Branding": "from-violet-950 to-[#0f0b28] dark:from-violet-950 dark:to-[#08061a]",
  "Diseño / Publicidad": "from-rose-950 to-[#1a0b0b] dark:from-rose-950 dark:to-[#120606]",
  "Web / Desarrollo": "from-emerald-950 to-[#0b1a10] dark:from-emerald-950 dark:to-[#061209]",
  "App / Desarrollo": "from-amber-950 to-[#1a1408] dark:from-amber-950 dark:to-[#120e04]",
};

/* ─── TECH ICON CONFIG ─── */

const TECH_MAP: Record<string, { color: string; label: string }> = {
  "Next.js": { color: "#64748b", label: "Next.js" },
  "React": { color: "#00d8ff", label: "React" },
  "TypeScript": { color: "#3178c6", label: "TypeScript" },
  "Tailwind CSS": { color: "#38bdf8", label: "Tailwind CSS" },
  "Supabase": { color: "#3ecf8e", label: "Supabase" },
  "Figma": { color: "#ff7262", label: "Figma" },
  "Illustrator": { color: "#ff9a00", label: "Illustrator" },
  "Photoshop": { color: "#00c8ff", label: "Photoshop" },
  "After Effects": { color: "#d1a0ff", label: "After Effects" },
  "FastAPI": { color: "#009688", label: "FastAPI" },
  "Celery": { color: "#33b854", label: "Celery" },
  "GSAP": { color: "#88ce02", label: "GSAP" },
  "Zustand": { color: "#764abc", label: "Zustand" },
  "HTML5": { color: "#e34f26", label: "HTML5" },
  "CSS3": { color: "#1572b6", label: "CSS3" },
  "JavaScript": { color: "#f7df1e", label: "JavaScript" },
};

function TechBadge({ name }: { name: string }) {
  const info = TECH_MAP[name] || {
    color: "#64748b", // Slate fallback
    label: name,
  };

  return (
    <div
      className="h-8 pl-3 pr-4 rounded-xl border flex items-center justify-center gap-2 select-none shrink-0 transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_2px_12px_rgba(0,82,255,0.04)]"
      style={{
        borderColor: `${info.color}25`, // 15% opacity matching color border
        backgroundImage: `linear-gradient(135deg, ${info.color}0c, transparent)`, // Fading 5% color gradient background
      }}
      title={name}
    >
      {/* Glowing dot of the technology color */}
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{
          backgroundColor: info.color,
          boxShadow: `0 0 8px ${info.color}`,
        }}
      />
      <span className="font-space text-xs font-semibold tracking-wide text-[#040813]/70 dark:text-white/80 leading-none">
        {info.label}
      </span>
    </div>
  );
}

interface CategoryGroup {
  category: string;
  label: string;
  projects: Project[];
}

function groupByCategory(projects: Project[]): CategoryGroup[] {
  const map = new Map<string, Project[]>();
  for (const p of projects) {
    if (!map.has(p.category)) map.set(p.category, []);
    map.get(p.category)!.push(p);
  }
  return Array.from(map.entries())
    .sort((a, b) => a[1][0].order - b[1][0].order)
    .map(([category, projs]) => ({
      category,
      label: CATEGORY_LABELS[category] ?? category,
      projects: projs,
    }));
}

/* ─── STACKED CARD (image or gradient fallback) ──────────────────────── */

function StackedCards({ group }: { group: CategoryGroup }) {
  const gradient = CATEGORY_GRADIENT[group.category] ?? "from-slate-800 to-slate-900";
  const cards = group.projects.slice(0, 3);

  return (
    <div
      className="relative shrink-0"
      style={{ width: 320, height: 215 }}
    >
      {cards.map((project, i) => {
        const angle = (i - (cards.length - 1) / 2) * 5;
        const offsetX = (i - (cards.length - 1) / 2) * 16;
        const offsetY = i * 4;
        return (
          <motion.div
            key={project.id}
            className="absolute rounded-2xl overflow-hidden border border-white/10 shadow-xl"
            style={{
              width: 280,
              height: 175,
              left: offsetX + 10,
              top: offsetY + 15,
              rotate: angle,
              zIndex: cards.length - i,
            }}
            whileHover={{
              rotate: angle - 6,
              scale: 1.06,
              zIndex: 10,
              y: -14,
            }}
            transition={{ type: "spring", stiffness: 150, damping: 18 }}
          >
            {project.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.image_url}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div
                className={`w-full h-full bg-gradient-to-br ${gradient} flex flex-col items-end justify-end p-4 gap-1`}
              >
                <span className="font-space text-[9px] tracking-[0.18em] text-white/40 uppercase">
                  {project.category.split(" / ")[1]}
                </span>
                <span className="font-space font-bold text-sm text-white/70 text-right leading-tight">
                  {project.title}
                </span>
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

/* ─── MODAL ───────────────────────────────────────────────────────────── */

function CategoryModal({
  group,
  onClose,
}: {
  group: CategoryGroup;
  onClose: () => void;
}) {
  const gradient = CATEGORY_GRADIENT[group.category] ?? "from-slate-800 to-slate-900";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-8 sm:backdrop-blur-md bg-white dark:bg-[#030712] sm:bg-[#040813]/40 sm:dark:bg-[#030712]/75"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 1, y: "100%" }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 1, y: "100%" }}
        transition={{ type: "spring", stiffness: 380, damping: 35 }}
        className="w-full h-full sm:h-auto sm:max-w-3xl sm:max-h-[85vh] overflow-y-auto rounded-none sm:rounded-3xl bg-white dark:bg-[#070b19] border-0 sm:border border-[#040813]/10 dark:border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.15)] dark:shadow-[0_30px_100px_rgba(0,0,0,0.6)] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 sm:px-8 py-5 sm:py-6 bg-white/95 dark:bg-[#070b19]/95 border-b border-[#040813]/10 dark:border-white/10">
          <div>
            <p className="font-space text-[9px] sm:text-[10px] tracking-[0.2em] text-accent uppercase font-semibold mb-1">
              Proyectos — {group.projects.length} Trabajos
            </p>
            <h3 className="font-space font-extrabold text-xl sm:text-3xl text-[#040813] dark:text-white tracking-tight leading-none">
              {group.label}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-[#040813]/5 hover:bg-[#040813]/10 dark:bg-white/5 dark:hover:bg-white/10 text-[#040813]/70 dark:text-white/70 hover:text-[#040813] dark:hover:text-white transition-all duration-200 cursor-pointer border border-[#040813]/5 dark:border-white/5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Project list */}
        <div className="p-6 sm:p-8 space-y-6 divide-y divide-[#040813]/10 dark:divide-white/5">
          {group.projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex flex-col sm:flex-row gap-6 items-start sm:items-center py-6 first:pt-0 last:pb-0 group"
            >
              {/* Capture / Screenshot (WIDER) */}
              <div className="shrink-0 w-full sm:w-56 h-40 sm:h-32 rounded-2xl overflow-hidden shadow-lg border border-[#040813]/10 dark:border-white/10">
                {project.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.image_url}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div
                    className={`w-full h-full bg-gradient-to-br ${gradient} flex flex-col items-center justify-center p-4 gap-1.5`}
                  >
                    <span className="font-space text-[8px] tracking-[0.18em] text-white/35 uppercase text-center leading-none">
                      {project.category.split(" / ")[1]}
                    </span>
                    <span className="font-space font-bold text-sm text-white/75 text-center leading-tight">
                      {project.title}
                    </span>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0 w-full">
                <p className="font-space font-bold text-lg text-[#040813] dark:text-white group-hover:text-accent dark:group-hover:text-accent transition-colors duration-200 leading-tight">
                  {project.title}
                </p>
                <p className="font-inter text-sm text-[#040813]/60 dark:text-white/60 mt-2 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.stack.map((tag) => (
                    <TechBadge key={tag} name={tag} />
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="shrink-0 w-full sm:w-auto self-stretch sm:self-center flex sm:block pt-3 sm:pt-0">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto text-center inline-flex items-center justify-center gap-1 font-space text-xs font-bold text-white bg-accent hover:bg-accent/85 px-5 py-2.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-accent/25 active:scale-95"
                  >
                    Ver proyecto ↗
                  </a>
                ) : (
                  <span className="w-full sm:w-auto text-center font-space text-[10px] text-[#040813]/40 dark:text-white/40 border border-[#040813]/10 dark:border-white/10 px-4 py-2.5 rounded-xl cursor-not-allowed bg-[#040813]/5 dark:bg-white/5 select-none font-medium">
                    Proyecto Privado
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

/* ─── CATEGORY ROW ────────────────────────────────────────────────────── */

function CategoryRow({ group, index }: { group: CategoryGroup; index: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const handleExpand = (e: Event) => {
      const customEvent = e as CustomEvent<{ skill: string }>;
      const skillName = customEvent.detail.skill;

      // Check if any project in this category uses this skill (handling prefixes like "Adobe")
      const hasSkill = group.projects.some((project) =>
        project.stack.some((tech) => {
          const t = tech.toLowerCase();
          const s = skillName.toLowerCase();
          return t.includes(s) || s.includes(t);
        })
      );

      if (hasSkill) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    window.addEventListener("expand-project-category", handleExpand);
    return () => window.removeEventListener("expand-project-category", handleExpand);
  }, [group]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45, delay: index * 0.07 }}
        className="border-b border-[#040813]/8 dark:border-white/8 last:border-b-0"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        {/* ── Header row ── */}
        <button
          onClick={() => setIsOpen((v) => !v)}
          className="w-full text-left py-5 sm:py-6 flex items-center gap-5 group cursor-pointer"
        >
          {/* Index */}
          <span className="font-space text-[11px] text-[#040813]/22 dark:text-white/18 tabular-nums w-6 shrink-0">
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* Big label */}
          <span className="font-space font-semibold text-[clamp(1.15rem,2.2vw,1.65rem)] leading-none text-[#040813] dark:text-white group-hover:text-accent dark:group-hover:text-accent transition-colors duration-300 tracking-tight flex-1">
            {group.label}
          </span>

          {/* Count badge */}
          <span
            className={`hidden sm:block font-inter text-xs text-[#040813]/35 dark:text-white/30 shrink-0 transition-opacity duration-200 ${
              isOpen ? "opacity-0" : "opacity-100"
            }`}
          >
            {group.projects.length} proyecto{group.projects.length > 1 ? "s" : ""}
          </span>

          {/* Arrow → rotates to ↓ */}
          <motion.span
            animate={{ rotate: isOpen ? 90 : 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-[#040813]/30 dark:text-white/25 group-hover:text-accent dark:group-hover:text-accent transition-colors duration-300 shrink-0 flex items-center justify-center"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </motion.span>
        </button>

        {/* ── Expanded panel ── */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
              onMouseEnter={() => setIsOpen(true)}
              onMouseLeave={() => setIsOpen(false)}
            >
              <div className="pt-6 pb-8 pl-11 pr-6">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  {/* Left Column: Image Stack + Button (Both single and multi project can open modal) */}
                  <div className="flex flex-col gap-5 items-center md:items-start shrink-0">
                    <StackedCards group={group} />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setModalOpen(true);
                      }}
                      className="w-[280px] text-center inline-flex justify-center items-center gap-2 font-space text-xs font-bold text-white bg-accent hover:bg-accent/88 px-5 py-3 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-accent/22 active:scale-95 cursor-pointer ml-2.5"
                    >
                      Ver capturas / detalles →
                    </button>
                  </div>

                  {/* Right Column: Info */}
                  <div className="flex-1 space-y-4 pt-2">
                    <div>
                      <p className="font-space text-[10px] tracking-[0.15em] text-accent uppercase mb-1">
                        {group.category}
                      </p>
                      <h3 className="font-space font-bold text-2xl text-[#040813] dark:text-white">
                        {group.projects.length === 1 ? group.projects[0].title : group.label}
                      </h3>
                    </div>
                    <p className="font-inter text-base text-[#040813]/70 dark:text-white/70 leading-relaxed max-w-xl">
                      {group.projects.length === 1
                        ? group.projects[0].description
                        : `${group.projects.length} proyectos en esta área. Incluye ${group.projects
                            .map((p) => p.title)
                            .join(" y ")}.`}
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      {Array.from(
                        new Set(group.projects.flatMap((p) => p.stack))
                      ).map((tag) => (
                        <TechBadge key={tag} name={tag} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <CategoryModal group={group} onClose={() => setModalOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}

/* ─── MAIN SECTION ───────────────────────────────────────────────────── */

export default function Work() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProjects(
        MOCK_PROJECTS.filter((p) => p.published).sort((a, b) => a.order - b.order)
      );
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const groups = groupByCategory(projects);

  return (
    <section
      id="work"
      className="py-24 bg-white dark:bg-[#030712] text-[#040813] dark:text-white relative overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Title */}
        <div className="mb-14">
          <h2 className="font-space font-extrabold text-[clamp(2.5rem,5vw,4.5rem)] leading-none tracking-tight">
            PROYECTOS<span className="text-accent">.</span>
          </h2>
          <p className="font-inter text-sm text-[#040813]/55 dark:text-white/40 mt-4 max-w-md">
            Pasa el cursor por cada área para explorar los trabajos.
          </p>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="space-y-px">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-[#040813]/4 dark:bg-white/4 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div>
            {groups.map((group, idx) => (
              <CategoryRow key={group.category} group={group} index={idx} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
