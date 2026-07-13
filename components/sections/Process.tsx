"use client";

import { motion } from "framer-motion";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "ENTENDER",
    description:
      "Antes de abrir un editor, entiendo el problema. Briefing, contexto, objetivos reales — no supuestos.",
  },
  {
    num: "02",
    title: "DISEÑAR",
    description:
      "Criterio visual primero. El diseño no es decoración, es la primera capa de comunicación.",
  },
  {
    num: "03",
    title: "CONSTRUIR",
    description:
      "Código limpio, componentes reusables, deploy real. No prototipos — producción.",
  },
  {
    num: "04",
    title: "ITERAR",
    description:
      "Nada está terminado en el primer release. El trabajo mejora con feedback real.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-[#030712] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Título de Sección */}
        <div className="mb-20">
          <h2 className="font-space font-extrabold text-[clamp(2.5rem,5vw,5rem)] leading-none text-white tracking-tight">
            CÓMO TRABAJO<span className="text-accent">.</span>
          </h2>
          <p className="font-inter text-sm text-white/50 mt-4 max-w-md">
            Mi metodología para transformar ideas complejas en productos digitales de alto impacto.
          </p>
        </div>

        {/* Pasos del Proceso */}
        <div className="max-w-3xl flex flex-col gap-12">
          {PROCESS_STEPS.map((step) => (
            <motion.div
              key={step.num}
              initial="inactive"
              whileInView="active"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                inactive: {
                  borderColor: "rgba(255, 255, 255, 0)",
                  paddingLeft: 0,
                },
                active: {
                  borderColor: "#0052FF",
                  paddingLeft: 24,
                  transition: { duration: 0.4, ease: "easeOut" },
                },
              }}
              className="border-l-2 border-transparent transition-all duration-400 group"
            >
              <div className="flex flex-col gap-3">
                {/* Número */}
                <motion.span
                  variants={{
                    inactive: { color: "rgba(0, 82, 255, 0.2)" },
                    active: { color: "#0052FF" },
                  }}
                  className="font-space font-extrabold text-5xl leading-none transition-colors duration-400 select-none"
                >
                  {step.num}
                </motion.span>

                {/* Título */}
                <motion.h3
                  variants={{
                    inactive: { color: "rgba(255, 255, 255, 0.3)" },
                    active: { color: "rgba(255, 255, 255, 0.95)" },
                  }}
                  className="font-space font-bold text-xl transition-colors duration-400 tracking-wide"
                >
                  {step.title}
                </motion.h3>

                {/* Descripción */}
                <motion.p
                  variants={{
                    inactive: { color: "rgba(255, 255, 255, 0.3)" },
                    active: { color: "rgba(255, 255, 255, 0.8)" },
                  }}
                  className="font-inter text-base transition-colors duration-400 leading-relaxed max-w-xl"
                >
                  {step.description}
                </motion.p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
