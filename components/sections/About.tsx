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
              className="relative w-full max-w-sm aspect-[2/3] rounded-xl overflow-hidden glass-panel p-2 border-[#040813]/10 dark:border-white/10"
              style={{
                boxShadow: "0 0 80px rgba(0, 82, 255, 0.04)",
              }}
            >
              {/* Inner glass wrap for double-glass depth effect */}
              <div className="relative w-full h-full rounded-lg overflow-hidden">
                {/* Fallback visual tecnológico si no hay foto */}
                <div className="absolute inset-0 bg-[#070b19] flex items-center justify-center overflow-hidden z-0">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px]" />
                  <svg
                    className="w-16 h-16 text-white/5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                  </svg>
                </div>

                <Image
                  src="/images/yo/wilmer.png"
                  alt="Wilmer Andrade"
                  fill
                  className="object-cover object-top opacity-85 hover:scale-102 transition-transform duration-500 z-10"
                  sizes="(max-width: 768px) 100vw, 400px"
                  unoptimized
                />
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
