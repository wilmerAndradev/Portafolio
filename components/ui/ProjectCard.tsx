"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  isFeatured?: boolean;
}

export default function ProjectCard({ project, isFeatured = false }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className={`glass-panel overflow-hidden flex flex-col group hover:border-accent/50 dark:hover:border-accent/50 hover:shadow-[0_0_60px_rgba(0,82,255,0.06)] dark:hover:shadow-[0_0_60px_rgba(0,82,255,0.12),0_20px_40px_rgba(0,0,0,0.4)] hover:-translate-y-1.5 active:scale-[0.99] transition-all duration-300 ${
        isFeatured ? "lg:flex-row lg:col-span-2" : "flex-col"
      }`}
    >
      {/* Imagen / Visual Fallback */}
      <div
        className={`relative aspect-[16/7] w-full overflow-hidden bg-[#040813]/5 dark:bg-white/5 border-b border-[#040813]/5 dark:border-white/5 ${
          isFeatured ? "lg:w-1/2 lg:aspect-auto lg:border-b-0 lg:border-r" : ""
        }`}
      >
        {project.image_url ? (
          <Image
            src={project.image_url}
            alt={project.title}
            fill
            className="object-cover object-center transition-transform duration-500 group-hover:scale-102"
            sizes="(max-width: 768px) 100vw, 600px"
            unoptimized
          />
        ) : (
          /* Tech Fallback Graphic compatible with Light & Dark */
          <div className="absolute inset-0 bg-slate-50 dark:bg-[#070b19] flex flex-col items-center justify-center p-6 overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(4,8,19,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(4,8,19,0.015)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.008)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.008)_1px,transparent_1px)] bg-[size:16px_16px]" />
            <div className="absolute w-32 h-32 bg-accent/5 rounded-full blur-2xl group-hover:bg-accent/10 transition-colors duration-500" />
            <span className="font-mono text-[10px] text-accent/60 dark:text-accent/40 mb-2 tracking-widest uppercase">
              {project.category.split(" / ")[1] || "SYSTEM"}
            </span>
            <span className="font-space text-lg font-bold text-[#040813]/30 dark:text-white/20 group-hover:text-accent/40 dark:group-hover:text-accent/30 transition-colors duration-500 text-center">
              {project.title}
            </span>
          </div>
        )}
      </div>

      {/* Contenido */}
      <div className={`p-4 flex flex-col justify-between flex-grow ${isFeatured ? "lg:w-1/2" : ""}`}>
        <div className="space-y-2">
          <div>
            <span className="font-space text-[10px] tracking-[0.15em] font-medium text-[#040813]/50 dark:text-white/50 uppercase">
              {project.category}
            </span>
            <h3 className="font-space font-bold text-xl text-[#040813] dark:text-white mt-1 group-hover:text-accent transition-colors duration-300">
              {project.title}
            </h3>
          </div>

          <p className="font-inter text-sm text-[#040813]/70 dark:text-white/70 line-clamp-2 leading-relaxed">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.stack.map((tag) => (
              <span
                key={tag}
                className="font-space text-[10px] text-[#040813]/60 dark:text-white/60 bg-[#040813]/5 dark:bg-white/[0.04] border border-[#040813]/10 dark:border-white/5 px-2.5 py-1 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Link */}
        {project.link ? (
          <div className="flex justify-end pt-3">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="font-space text-xs font-medium text-[#040813]/80 dark:text-white/85 group-hover:text-accent hover:underline underline-offset-4 flex items-center gap-1 transition-colors duration-200 min-h-[44px] px-2"
            >
              Ver proyecto <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>
          </div>
        ) : (
          <div className="flex justify-end pt-3">
            <span className="font-space text-xs font-medium text-[#040813]/30 dark:text-white/30 cursor-not-allowed min-h-[44px] flex items-center px-2">
              Dossier Interno
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
