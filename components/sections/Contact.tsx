"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PROJECT_TYPES = ["Diseño & Branding", "Desarrollo Web", "Automatización & IA", "Otro"];

const BENEFITS = [
  "Asesoría inicial de diseño y arquitectura de software.",
  "Respuesta rápida en menos de 24 horas hábiles.",
  "Proceso ágil adaptado a tus metas de lanzamiento."
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [selectedProjectType, setSelectedProjectType] = useState("");
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    let valid = true;
    const tempErrors = { name: "", email: "", message: "" };

    if (!formData.name.trim()) {
      tempErrors.name = "El nombre es requerido.";
      valid = false;
    }

    if (!formData.email.trim()) {
      tempErrors.email = "El correo electrónico es requerido.";
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "El correo electrónico no es válido.";
      valid = false;
    }

    if (!formData.message.trim()) {
      tempErrors.message = "El mensaje es requerido.";
      valid = false;
    }

    setErrors(tempErrors);
    return valid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simula envío de datos a la API en producción
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: "", email: "", message: "" });
      setSelectedProjectType("");
      
      // Auto ocultar mensaje de éxito tras 5 segundos
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden bg-slate-50 dark:bg-[#0b0f19] text-[#040813] dark:text-white transition-colors duration-300 flex items-center justify-center min-h-[90vh]"
    >
      {/* Background Radial Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70%] h-[70%] glow-radial opacity-20 dark:opacity-40" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Info Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-5 flex flex-col items-start text-left space-y-8"
        >
          <div className="space-y-4">
            <motion.p
              variants={itemVariants}
              className="font-inter text-lg text-[#040813]/60 dark:text-white/60"
            >
              ¿Tienes una gran idea?
            </motion.p>

            <motion.h2
              variants={itemVariants}
              className="font-space font-extrabold text-[clamp(2.5rem,6vw,4rem)] leading-none text-[#040813] dark:text-white tracking-tight select-none"
            >
              Contáctame<span className="text-accent">.</span>
            </motion.h2>
          </div>

          <motion.div
            variants={itemVariants}
            className="w-20 h-px bg-[#040813]/10 dark:bg-white/10"
          />

          {/* Beneficios */}
          <motion.div variants={itemVariants} className="space-y-4 w-full">
            <h4 className="font-space text-[10px] tracking-wider text-accent uppercase mb-2">
              ¿Qué puedes esperar?
            </h4>
            <ul className="space-y-3">
              {BENEFITS.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-3 font-inter text-sm text-[#040813]/70 dark:text-white/70">
                  <span className="p-1 rounded-full bg-accent/10 border border-accent/20 text-accent flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="space-y-6 pt-4 w-full">
            <motion.div variants={itemVariants} className="flex flex-col">
              <span className="font-space text-[10px] tracking-wider text-accent uppercase mb-1">
                Escríbeme directamente
              </span>
              <a
                href="mailto:wilmerandradev@gmail.com"
                className="font-inter font-medium text-lg text-[#040813] dark:text-white hover:text-accent dark:hover:text-accent transition-colors duration-200 underline underline-offset-8 decoration-[#040813]/10 dark:decoration-white/10 hover:decoration-accent w-fit min-h-[44px] flex items-center"
              >
                wilmerandradev@gmail.com
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col">
              <span className="font-space text-[10px] tracking-wider text-accent uppercase mb-1">
                Contacto directo
              </span>
              <a
                href="tel:+56973790009"
                className="font-inter font-medium text-lg text-[#040813] dark:text-white hover:text-accent dark:hover:text-accent transition-colors duration-200 underline underline-offset-8 decoration-[#040813]/10 dark:decoration-white/10 hover:decoration-accent w-fit min-h-[44px] flex items-center"
              >
                +56 9 7379 0009
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col">
              <span className="font-space text-[10px] tracking-wider text-accent uppercase mb-2">
                Redes
              </span>
              <div className="flex items-center gap-6 text-sm font-space text-[#040813]/60 dark:text-white/50">
                <a
                  href="https://github.com/wilmerAndradev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent dark:hover:text-accent transition-colors duration-200 hover:underline underline-offset-4 min-h-[44px] flex items-center"
                >
                  GitHub
                </a>
                <span className="w-1 h-1 bg-[#040813]/20 dark:bg-white/20 rounded-full" />
                <a
                  href="https://www.linkedin.com/in/wilmerandradev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent dark:hover:text-accent transition-colors duration-200 hover:underline underline-offset-4 min-h-[44px] flex items-center"
                >
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Form Column (Premium Glass Card with Orbs) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-7 w-full relative"
        >
          {/* Neon lights orbs floating behind/inside the form card */}
          <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-blue-500/10 dark:bg-blue-600/15 blur-[50px] pointer-events-none z-0" />
          <div className="absolute -bottom-20 right-20 w-44 h-44 rounded-full bg-purple-500/10 dark:bg-purple-600/15 blur-[50px] pointer-events-none z-0" />

          <div className="glass-card-premium p-8 md:p-10 border-[#040813]/10 dark:border-white/10 relative z-10 overflow-hidden">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Pills: Tipo de Proyecto */}
              <div className="flex flex-col gap-3">
                <span className="font-space text-xs font-medium text-[#040813]/60 dark:text-white/60 uppercase">
                  ¿En qué tipo de proyecto estás pensando?
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {PROJECT_TYPES.map((type) => {
                    const isSelected = selectedProjectType === type;
                    return (
                      <button
                        type="button"
                        key={type}
                        onClick={() => setSelectedProjectType(type)}
                        className={`font-space text-xs px-4 py-2.5 rounded-full border transition-all duration-300 cursor-pointer min-h-[44px] ${
                          isSelected
                            ? "bg-accent border-accent text-white shadow-[0_0_15px_rgba(0,82,255,0.25)] scale-102 font-bold"
                            : "bg-white/40 dark:bg-[#0d121e]/25 border-[#040813]/10 dark:border-white/10 text-[#040813]/85 dark:text-white/70 hover:border-accent dark:hover:border-accent hover:text-accent dark:hover:text-accent active:scale-95"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name */}
              <div className="flex flex-col gap-1 relative group">
                <label
                  htmlFor="name"
                  className="font-space text-xs font-medium text-[#040813]/60 dark:text-white/60 uppercase"
                >
                  Nombre completo
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full py-3 bg-transparent border-0 border-b ${
                    errors.name
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-[#040813]/10 dark:border-white/10 focus:border-accent"
                  } text-sm font-inter text-[#040813] dark:text-white placeholder-[#040813]/30 dark:placeholder-white/20 focus:outline-none transition-all duration-300 relative z-10 px-0`}
                  placeholder="Wilmer Andrade"
                />
                {/* Underline expand effect */}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-focus-within:w-full z-20" />
                {errors.name && (
                  <span className="text-xs text-red-500 font-inter mt-1">
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1 relative group">
                <label
                  htmlFor="email"
                  className="font-space text-xs font-medium text-[#040813]/60 dark:text-white/60 uppercase"
                >
                  Correo electrónico
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full py-3 bg-transparent border-0 border-b ${
                    errors.email
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-[#040813]/10 dark:border-white/10 focus:border-accent"
                  } text-sm font-inter text-[#040813] dark:text-white placeholder-[#040813]/30 dark:placeholder-white/20 focus:outline-none transition-all duration-300 relative z-10 px-0`}
                  placeholder="correo@ejemplo.com"
                />
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-focus-within:w-full z-20" />
                {errors.email && (
                  <span className="text-xs text-red-500 font-inter mt-1">
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1 relative group">
                <label
                  htmlFor="message"
                  className="font-space text-xs font-medium text-[#040813]/60 dark:text-white/60 uppercase"
                >
                  Mensaje
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`w-full py-3 bg-transparent border-0 border-b ${
                    errors.message
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-[#040813]/10 dark:border-white/10 focus:border-accent"
                  } text-sm font-inter text-[#040813] dark:text-white placeholder-[#040813]/30 dark:placeholder-white/20 focus:outline-none transition-all duration-300 resize-none relative z-10 px-0`}
                  placeholder="Cuéntame sobre tu proyecto..."
                />
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-focus-within:w-full z-20" />
                {errors.message && (
                  <span className="text-xs text-red-500 font-inter mt-1">
                    {errors.message}
                  </span>
                )}
              </div>

              {/* Submit Button (Gradient Premium with hover shadow and touch transitions) */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-accent to-purple-600 text-white font-space text-sm tracking-wide py-4 px-6 rounded-xl hover:shadow-[0_0_30px_rgba(0,82,255,0.4)] transition-all duration-300 hover:scale-[1.01] active:scale-98 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-h-[48px]"
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Enviando...
                  </>
                ) : (
                  "Enviar Propuesta →"
                )}
              </button>

              {/* Success Message */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-xl text-center text-sm font-inter leading-relaxed"
                  >
                    ¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
