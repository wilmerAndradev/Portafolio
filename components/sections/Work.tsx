"use client";

import { useEffect, useState } from "react";
import { Project } from "@/lib/types";
import ProjectCard from "@/components/ui/ProjectCard";

const MOCK_PROJECTS: Project[] = [
  {
    id: "1",
    title: "PriceScout Chile",
    category: "SaaS / Desarrollo",
    description: "Plataforma de monitoreo de precios en tiempo real para el mercado chileno.",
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
    description: "Sitio web y sistema de identidad para agencia de diseño y desarrollo digital.",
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
    description: "Campaña gráfica multiplataforma para lanzamiento de fragancia.",
    stack: ["Illustrator", "After Effects", "Photoshop"],
    image_url: null,
    link: null,
    published: true,
    order: 2,
    created_at: "",
  },
  {
    id: "4",
    title: "Elite Moto",
    category: "Web / Desarrollo",
    description: "Sitio web para concesionaria de motocicletas con catálogo y formulario de contacto.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    image_url: null,
    link: "https://github.com/wilmerAndradev",
    published: true,
    order: 3,
    created_at: "",
  },
  {
    id: "5",
    title: "RetroPaint Studio",
    category: "App / Desarrollo",
    description: "Aplicación de dibujo retro con capas, paletas y exportación.",
    stack: ["React", "TypeScript", "Zustand"],
    image_url: null,
    link: "https://github.com/wilmerAndradev",
    published: true,
    order: 4,
    created_at: "",
  },
  {
    id: "6",
    title: "Campaña Silk #2",
    category: "Diseño / Publicidad",
    description: "Campaña visual para temporada de ventas con piezas para redes y punto de venta.",
    stack: ["Illustrator", "Photoshop"],
    image_url: null,
    link: null,
    published: true,
    order: 5,
    created_at: "",
  },
];

export default function Work() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simula la llamada asíncrona a Supabase para cargar los proyectos
    const timer = setTimeout(() => {
      setProjects(MOCK_PROJECTS.filter((p) => p.published).sort((a, b) => a.order - b.order));
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="work" className="py-24 bg-[#030712] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Título de Sección */}
        <div className="mb-16">
          <h2 className="font-space font-extrabold text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-white tracking-tight">
            PROYECTOS<span className="text-accent">.</span>
          </h2>
          <p className="font-inter text-sm text-white/50 mt-4 max-w-md">
            Selección de trabajos recientes en desarrollo de software, diseño de interfaces y branding.
          </p>
        </div>

        {/* Grid de Proyectos */}
        {isLoading ? (
          /* Skeleton Loader */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Featured Skeleton (Double width) */}
            <div className="md:col-span-2 glass-panel h-[350px] animate-pulse bg-white/[0.02] border-white/5" />
            {/* Standard Card Skeletons */}
            <div className="glass-panel h-[400px] animate-pulse bg-white/[0.02] border-white/5" />
            <div className="glass-panel h-[400px] animate-pulse bg-white/[0.02] border-white/5" />
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20 glass-panel">
            <p className="font-space text-white/40 tracking-wider">
              PRÓXIMAMENTE
            </p>
          </div>
        ) : (
          /* Proyectos cargados */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                isFeatured={idx === 0}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
