"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  const handleScrollToWork = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const target = document.querySelector("#work");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen relative flex items-center justify-center pt-28 pb-16 overflow-hidden bg-white dark:bg-[#030712] transition-colors duration-300"
    >
      {/* Background Radial Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[50%] h-[60%] glow-radial opacity-40 dark:opacity-70" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Columna Izquierda: Palabras Clave Oversized */}
        <div className="lg:col-span-8 flex flex-col justify-center text-left">
          <div className="flex flex-col gap-0 select-none">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="font-space font-extrabold text-[clamp(3.2rem,7.5vw,5.8rem)] leading-[0.85] text-[#040813] dark:text-white tracking-tight"
            >
              DISEÑO.
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="font-space font-extrabold text-[clamp(3.2rem,7.5vw,5.8rem)] leading-[0.85] text-[#040813] dark:text-white tracking-tight"
            >
              DESARROLLO.
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="font-space font-extrabold text-[clamp(3.2rem,7.5vw,5.8rem)] leading-[0.85] text-accent tracking-tight"
            >
              AUTOMATIZACIÓN.
            </motion.h1>
          </div>
        </div>

        {/* Columna Derecha: Foto + Panel Glass */}
        <div className="lg:col-span-4 flex flex-col items-start lg:items-end w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative w-full aspect-[2/3] max-w-sm lg:max-w-md rounded-xl overflow-hidden shadow-xl group border border-[#040813]/10 dark:border-white/10"
            style={{
              boxShadow: "0 0 100px rgba(0, 82, 255, 0.08)",
            }}
          >
            {/* Fallback visual tecnológico si no hay foto */}
            <div className="absolute inset-0 bg-[#070b19] flex items-center justify-center overflow-hidden z-0">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:20px_20px]" />
              <div className="absolute w-48 h-48 bg-accent/10 rounded-full blur-3xl animate-pulse" />
              <svg
                className="w-20 h-20 text-white/10 group-hover:text-accent/25 transition-colors duration-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>

            <Image
              src="/images/yo/wilmer.png"
              alt="Wilmer Andrade - Diseñador Gráfico & Desarrollador Web"
              fill
              className="object-cover object-top opacity-85 transition-transform duration-700 group-hover:scale-105 z-10"
              sizes="(max-width: 768px) 100vw, 400px"
              priority
              unoptimized
            />

            {/* Panel Glass Flotante sobre la foto (Siempre oscuro con texto blanco para legibilidad sobre el fondo de la foto) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute bottom-4 left-4 right-4 z-20 glass-panel p-5 bg-slate-950/45 backdrop-blur-md border border-white/10"
            >
              <h2 className="font-space font-bold text-lg text-white">
                Wilmer Andrade
              </h2>
              <p className="font-inter text-xs text-white/80 mt-1">
                Diseñador Gráfico & Desarrollador Web
              </p>
              <div className="flex items-center gap-1.5 mt-3 text-[10px] font-space tracking-wider text-white/60 uppercase">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                Santiago, Chile · Disponible
              </div>
            </motion.div>
          </motion.div>

          {/* Tagline Reajustado */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="font-inter text-sm text-[#040813]/80 dark:text-white/70 leading-relaxed mt-6 max-w-md lg:text-right"
          >
            Convierto ideas en proyectos reales — del concepto al mundo real.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap items-center gap-6 mt-6 lg:justify-end w-full"
          >
            <button
              onClick={handleScrollToWork}
              className="glass-panel border-[#040813]/20 dark:border-white/20 hover:border-accent hover:shadow-[0_0_20px_rgba(0,82,255,0.15)] hover:bg-accent/5 px-6 py-3 text-sm font-space tracking-wide text-[#040813] dark:text-white transition-all duration-300 rounded-xl cursor-pointer"
            >
              Ver Proyectos →
            </button>
            <a
              href="/cv/Wilmer_Andrade_CV.pdf"
              download="Wilmer_Andrade_CV.pdf"
              className="font-space text-sm text-[#040813] dark:text-white hover:text-accent dark:hover:text-accent underline underline-offset-8 decoration-accent hover:decoration-accent/60 transition-colors duration-200"
            >
              ↓ Descargar Dossier/CV
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
