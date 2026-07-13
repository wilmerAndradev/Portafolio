"use client";

import { motion } from "framer-motion";

const SERVICES = [
  {
    title: "Diseño Gráfico & Branding",
    description:
      "Enfoque en diseño de interfaces UI/UX de alta fidelidad, sistemas de diseño robustos, creación de identidades de marca memorables y activos visuales de alta gama que comunican valor instantáneo.",
    orbClass: "bg-purple-500/15 dark:bg-purple-600/20",
    icon: (
      <svg className="w-6 h-6 text-[#040813] dark:text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122l.75-2.548a1 1 0 01.959-.718h4.52a1 1 0 01.96.718l.75 2.548M9.53 16.122a3 3 0 00-3.03 3.4l.245 1.636A1.5 1.5 0 008.228 22.5h7.544a1.5 1.5 0 001.483-1.342l.245-1.636a3 3 0 00-3.03-3.4m-4.917 0a4.5 4.5 0 018.917 0M12 2.25V4.5m0 11.25V18M4.5 12h2.25M17.25 12h2.25M6.094 6.094l1.591 1.591m8.63 8.63l1.59 1.59M17.906 6.094l-1.59 1.59M8.25 17.25l-1.59 1.59" />
      </svg>
    ),
  },
  {
    title: "Desarrollo Web & E-commerce",
    description:
      "Desarrollo de sitios web rápidos y ultra optimizados en Next.js/React. Creación e integración avanzada de tiendas Shopify Enterprise y desarrollo de plataformas a medida con excelentes puntuaciones en Core Web Vitals.",
    orbClass: "bg-blue-500/15 dark:bg-blue-600/20",
    icon: (
      <svg className="w-6 h-6 text-[#040813] dark:text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
  },
  {
    title: "Automatización & Soluciones de IA",
    description:
      "Diseño de flujos de trabajo inteligentes con la integración de APIs avanzadas (Claude, ChatGPT, Gemini). Creación de agentes de IA personalizados y automatización de procesos operativos que optimizan la productividad real.",
    orbClass: "bg-cyan-500/15 dark:bg-cyan-600/20",
    icon: (
      <svg className="w-6 h-6 text-[#040813] dark:text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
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

  const handleScrollToContact = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const target = document.querySelector("#contact");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const PROCESS_STEPS = [
    {
      num: "01",
      title: "Entender",
      description: "Antes de abrir el editor, entiendo tu negocio. Contexto, metas y requerimientos reales.",
    },
    {
      num: "02",
      title: "Diseñar",
      description: "Criterio estético primero. Estructuro la UX y la UI de forma clara y funcional.",
    },
    {
      num: "03",
      title: "Construir",
      description: "Desarrollo rápido en producción. Código optimizado y listo para la escala.",
    },
    {
      num: "04",
      title: "Iterar",
      description: "Ajustes progresivos. La mejora continua basada en datos de uso real.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-white dark:bg-[#030712] text-[#040813] dark:text-white relative overflow-hidden transition-colors duration-300">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[45%] h-[45%] glow-radial opacity-15 dark:opacity-25" />
        <div className="absolute bottom-10 right-0 w-[40%] h-[40%] glow-radial opacity-10 dark:opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-32">
        {/* ─── SERVICIOS ─── */}
        <div>
          {/* Título de Sección */}
          <div className="mb-16">
            <h2 className="font-space font-extrabold text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-[#040813] dark:text-white tracking-tight">
              SERVICIOS<span className="text-accent">.</span>
            </h2>
            <p className="font-inter text-sm text-[#040813]/70 dark:text-white/50 mt-4 max-w-md">
              Soluciones integradas de diseño, tecnología y automatización enfocadas en la ejecución real de tu negocio.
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
                className="glass-card-premium p-8 flex flex-col justify-between items-start gap-6 hover:border-accent/40 dark:hover:border-accent/40 hover:shadow-[0_0_50px_rgba(0,82,255,0.06)] dark:hover:shadow-[0_0_50px_rgba(0,82,255,0.08)] group border-[#040813]/10 dark:border-white/10 relative overflow-hidden"
              >
                {/* Colored blur light orb inside/behind card */}
                <div className={`w-36 h-36 rounded-full blur-[60px] absolute -bottom-10 -right-10 pointer-events-none z-0 ${service.orbClass} transition-transform duration-500 group-hover:scale-110`} />

                <div className="space-y-6 relative z-10 w-full">
                  {/* Icon Container */}
                  <div className="glass-icon-container">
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
                </div>

                {/* CTA Button */}
                <button
                  onClick={handleScrollToContact}
                  className="font-space text-xs font-bold text-accent group-hover:underline underline-offset-4 flex items-center gap-1 transition-all duration-200 mt-6 cursor-pointer relative z-10"
                >
                  Iniciar Proyecto <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ─── PROCESO (CÓMO TRABAJO) ─── */}
        <div id="process" className="pt-16 border-t border-[#040813]/8 dark:border-white/5">
          {/* Título de Sección */}
          <div className="mb-20">
            <h2 className="font-space font-extrabold text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-[#040813] dark:text-white tracking-tight">
              CÓMO TRABAJO<span className="text-accent">.</span>
            </h2>
            <p className="font-inter text-sm text-[#040813]/70 dark:text-white/50 mt-4 max-w-md">
              Mi metodología técnica simplificada para llevar cualquier idea de cero a un producto estable y testeado.
            </p>
          </div>

          {/* Stepper horizontal */}
          <div className="relative">
            {/* Línea horizontal conectora detrás de los círculos (sólo visible en desktop) */}
            <div className="hidden md:block absolute top-[25px] left-8 right-8 h-[1px] bg-slate-200 dark:bg-white/10 z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 relative z-10">
              {PROCESS_STEPS.map((step, idx) => (
                <div key={step.num} className="group space-y-5 flex flex-col items-center md:items-start text-center md:text-left">
                  {/* Círculo indicador con el número y glow */}
                  <div
                    className="w-12 h-12 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-[#070b19] flex items-center justify-center font-space text-sm font-bold text-[#040813] dark:text-white select-none transition-all duration-300 group-hover:border-accent group-hover:scale-105"
                    style={{
                      boxShadow: "0 2px 10px rgba(0, 82, 255, 0.02)",
                    }}
                  >
                    <span className="group-hover:text-accent transition-colors duration-200">{step.num}</span>
                  </div>

                  {/* Textos */}
                  <div className="space-y-2">
                    <h3 className="font-space font-bold text-base text-[#040813] dark:text-white group-hover:text-accent transition-colors duration-200">
                      {step.title}
                    </h3>
                    <p className="font-inter text-[13px] text-[#040813]/60 dark:text-white/60 leading-relaxed max-w-[240px]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
