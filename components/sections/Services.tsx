"use client";

import { motion } from "framer-motion";

const SERVICES = [
  {
    title: "Diseño Gráfico & Branding",
    description:
      "Enfoque en diseño de interfaces UI/UX de alta fidelidad, sistemas de diseño robustos, creación de identidades de marca memorables y activos visuales de alta gama que comunican valor instantáneo.",
    icon: (
      <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122l.75-2.548a1 1 0 01.959-.718h4.52a1 1 0 01.96.718l.75 2.548M9.53 16.122a3 3 0 00-3.03 3.4l.245 1.636A1.5 1.5 0 008.228 22.5h7.544a1.5 1.5 0 001.483-1.342l.245-1.636a3 3 0 00-3.03-3.4m-4.917 0a4.5 4.5 0 018.917 0M12 2.25V4.5m0 11.25V18M4.5 12h2.25M17.25 12h2.25M6.094 6.094l1.591 1.591m8.63 8.63l1.59 1.59M17.906 6.094l-1.59 1.59M8.25 17.25l-1.59 1.59" />
      </svg>
    ),
  },
  {
    title: "Desarrollo Web & E-commerce",
    description:
      "Desarrollo de sitios web rápidos y ultra optimizados en Next.js/React. Creación e integración avanzada de tiendas Shopify Enterprise y desarrollo de plataformas a medida con excelentes puntuaciones en Core Web Vitals.",
    icon: (
      <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
  },
  {
    title: "Automatización & Soluciones de IA",
    description:
      "Diseño de flujos de trabajo inteligentes con la integración de APIs avanzadas (Claude, ChatGPT, Gemini). Creación de agentes de IA personalizados y automatización de procesos operativos que optimizan la productividad real.",
    icon: (
      <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 21m0 0l-.813-5.096M9 21h8.25M18 10h.008v.008H18V10zm0-4h.008v.008H18V6zm0 8h.008v.008H18V14zm-4-8h.008v.008H14V6zm0 4h.008v.008H14V10zm0 4h.008v.008H14V14zm-4-8h.008v.008H10V6zm0 4h.008v.008H10V10zm0 4h.008v.008H10V14zm-4-8h.008v.008H6V6zm0 4h.008v.008H6V10zm0 4h.008v.008H6V14zm-2.25 4.75h16.5a1.5 1.5 0 001.5-1.5V4.5a1.5 1.5 0 00-1.5-1.5H3.75a1.5 1.5 0 00-1.5 1.5v12.25a1.5 1.5 0 001.5 1.5z" />
      </svg>
    ),
  },
];

export default function Services() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="services" className="py-24 bg-[#030712] dark:bg-[#030712] text-[#040813] dark:text-white relative overflow-hidden transition-colors duration-300">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[40%] h-[40%] glow-radial opacity-30" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Título de Sección */}
        <div className="mb-16">
          <h2 className="font-space font-extrabold text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-[#040813] dark:text-white tracking-tight">
            SERVICIOS<span className="text-accent">.</span>
          </h2>
          <p className="font-inter text-sm text-[#040813]/60 dark:text-white/50 mt-4 max-w-md">
            Soluciones integradas de diseño, tecnología e inteligencia artificial enfocadas en la ejecución real de tu negocio.
          </p>
        </div>

        {/* Grid de Servicios */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-panel p-8 flex flex-col items-start gap-6 hover:border-accent/40 hover:shadow-[0_0_50px_rgba(0,82,255,0.08)] group"
            >
              {/* Icon Container */}
              <div className="p-3 bg-accent/5 rounded-xl border border-accent/15 group-hover:bg-accent/10 transition-colors duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="font-space font-bold text-xl text-[#040813] dark:text-white group-hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="font-inter text-sm text-[#040813]/70 dark:text-white/70 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
