"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-[#0b0f19] text-[#040813] dark:text-white transition-colors duration-300">
      {/* Background Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[40%] h-[50%] glow-radial opacity-10 dark:opacity-30 rotate-180" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Columna Izquierda: Foto */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 w-full flex justify-center"
          >
            <div
              className="relative w-full max-w-sm rounded-3xl border border-slate-200/60 dark:border-white/10 bg-white/40 dark:bg-[#070b19]/40 backdrop-blur-[16px] overflow-hidden flex flex-col p-6 shadow-[inset_0_1px_2px_rgba(255,255,255,0.5)] dark:shadow-[inset_0_1px_2px_rgba(255,255,255,0.08)] shadow-[0_15px_45px_rgba(0,0,0,0.03)] dark:shadow-[0_15px_45px_rgba(0,0,0,0.4)]"
              style={{
                minHeight: "420px",
              }}
            >
              {/* Window Header Dots */}
              <div className="flex items-center gap-2 mb-6 border-b border-[#040813]/5 dark:border-white/5 pb-4">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 font-space text-[10px] tracking-wider text-[#040813]/40 dark:text-white/30 uppercase font-medium">
                  wilmer.tsx
                </span>
              </div>

              {/* Code Snippet Area */}
              <div className="flex-1 font-space text-xs space-y-4">
                <div className="space-y-1.5 leading-relaxed text-[#040813]/80 dark:text-slate-300">
                  <p>
                    <span className="text-purple-600 dark:text-purple-400 font-bold">const</span>{" "}
                    <span className="text-blue-600 dark:text-blue-400">wilmer</span> = &#123;
                  </p>
                  <p className="pl-4">
                    role: <span className="text-emerald-600 dark:text-emerald-400">"Diseñador & Dev"</span>,
                  </p>
                  <p className="pl-4">
                    skills: [
                    <span className="text-emerald-600 dark:text-emerald-400">"UI/UX"</span>,{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">"Frontend"</span>,{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">"IA"</span>],
                  </p>
                  <p className="pl-4">
                    location: <span className="text-emerald-600 dark:text-emerald-400">"Santiago, CL"</span>,
                  </p>
                  <p className="pl-4">
                    motto: <span className="text-amber-600 dark:text-amber-500 italic">"Diseño con criterio, código con rigor"</span>
                  </p>
                  <p>&#125;;</p>
                </div>
              </div>

              {/* Simulated Interactive Git Graph */}
              <div className="border-t border-[#040813]/5 dark:border-white/5 pt-6 mt-6">
                <div className="flex items-center justify-between mb-3 text-[10px] font-space tracking-wide text-[#040813]/40 dark:text-white/30">
                  <span>CONTRIBUCIONES RECIENTES</span>
                  <span className="text-accent font-semibold">1,400+ commits</span>
                </div>
                <div className="grid grid-cols-12 gap-1.5">
                  {/* Generate 24 small activity squares */}
                  {Array.from({ length: 24 }).map((_, i) => {
                    // Random activity levels
                    const opacities = ["opacity-10", "opacity-30", "opacity-60", "opacity-100"];
                    const opacityClass = opacities[i % 4];
                    const activeColor = i % 2 === 0 ? "bg-accent" : "bg-emerald-500 dark:bg-emerald-400";
                    return (
                      <div
                        key={i}
                        className={`w-full aspect-square rounded-sm ${activeColor} ${opacityClass} transition-all duration-300 hover:scale-125 hover:shadow-[0_0_8px_rgba(0,82,255,0.4)] cursor-pointer`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Columna Derecha: Texto */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            <h2 className="font-space font-extrabold text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-[#040813] dark:text-white mb-8 tracking-tight">
              SOBRE MÍ<span className="text-accent">.</span>
            </h2>

            <div className="space-y-6 font-inter text-base text-[#040813]/85 dark:text-white/80 leading-relaxed max-w-2xl">
              <p>
                Soy diseñador gráfico y desarrollador web con base en Santiago.
                Trabajo en la intersección entre diseño y código — no soy solo
                uno de los dos.
              </p>
              <p>
                He construido desde campañas publicitarias para marcas de perfumes
                y sistemas de e-commerce enterprise hasta SaaS de monitoreo de
                precios y herramientas de automatización. Co-fundé FuTek Studio
                con la idea de que el diseño y el desarrollo no deberían vivir
                en silos.
              </p>
              <p>
                Actualmente integrando IA en flujos de trabajo reales — GPTs
                personalizados, automatización de procesos y herramientas
                propias. No como tendencia, sino como ventaja concreta.
              </p>
            </div>

            <div className="mt-8 flex">
              <a
                href="/cv/Wilmer_Andrade_CV.pdf"
                download="Wilmer_Andrade_CV.pdf"
                className="font-space text-sm text-[#040813] dark:text-white hover:text-accent dark:hover:text-accent underline underline-offset-8 decoration-accent hover:decoration-accent/60 transition-colors duration-200"
              >
                ↓ Descargar Dossier/CV
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
