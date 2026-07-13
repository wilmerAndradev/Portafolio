"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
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

    // Simula envío API Supabase / Email
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: "", email: "", message: "" });
      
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
      className="py-24 relative overflow-hidden bg-[#030712] dark:bg-[#030712] text-[#040813] dark:text-white transition-colors duration-300 flex items-center justify-center min-h-[90vh]"
    >
      {/* Background Radial Glow (Symmetric with Hero) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70%] h-[70%] glow-radial opacity-40 dark:opacity-60" />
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
              ¿Tienes un proyecto?
            </motion.p>

            <motion.h2
              variants={itemVariants}
              className="font-space font-extrabold text-[clamp(3rem,6vw,5rem)] leading-none text-accent tracking-tight select-none"
            >
              Hablemos<span className="text-[#040813] dark:text-white">.</span>
            </motion.h2>
          </div>

          <motion.div
            variants={itemVariants}
            className="w-20 h-px bg-[#040813]/10 dark:bg-white/10"
          />

          <div className="space-y-6">
            <motion.div variants={itemVariants} className="flex flex-col">
              <span className="font-space text-[10px] tracking-wider text-accent uppercase mb-1">
                Escríbeme directamente
              </span>
              <a
                href="mailto:wilmerandradev@gmail.com"
                className="font-inter font-medium text-lg text-[#040813] dark:text-white hover:text-accent dark:hover:text-accent transition-colors duration-200 underline underline-offset-8 decoration-[#040813]/10 dark:decoration-white/10 hover:decoration-accent"
              >
                wilmerandradev@gmail.com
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
                  className="hover:text-accent dark:hover:text-accent transition-colors duration-200 hover:underline underline-offset-4"
                >
                  GitHub
                </a>
                <span className="w-1 h-1 bg-[#040813]/20 dark:bg-white/20 rounded-full" />
                <a
                  href="https://linkedin.com/in/wilmerandrade"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent dark:hover:text-accent transition-colors duration-200 hover:underline underline-offset-4"
                >
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Form Column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-7 w-full"
        >
          <div className="glass-panel p-8 md:p-10 border-[#040813]/10 dark:border-white/10">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="flex flex-col gap-2">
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
                  className={`w-full px-4 py-3 bg-[#040813]/5 dark:bg-white/[0.02] border ${
                    errors.name
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-[#040813]/10 dark:border-white/10 focus:border-accent"
                  } rounded-xl text-sm font-inter text-[#040813] dark:text-white focus:outline-none focus:ring-1 focus:ring-accent transition-all duration-300`}
                  placeholder="Wilmer Andrade"
                />
                {errors.name && (
                  <span className="text-xs text-red-500 font-inter mt-1">
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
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
                  className={`w-full px-4 py-3 bg-[#040813]/5 dark:bg-white/[0.02] border ${
                    errors.email
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-[#040813]/10 dark:border-white/10 focus:border-accent"
                  } rounded-xl text-sm font-inter text-[#040813] dark:text-white focus:outline-none focus:ring-1 focus:ring-accent transition-all duration-300`}
                  placeholder="correo@ejemplo.com"
                />
                {errors.email && (
                  <span className="text-xs text-red-500 font-inter mt-1">
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="font-space text-xs font-medium text-[#040813]/60 dark:text-white/60 uppercase"
                >
                  Mensaje
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 bg-[#040813]/5 dark:bg-white/[0.02] border ${
                    errors.message
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-[#040813]/10 dark:border-white/10 focus:border-accent"
                  } rounded-xl text-sm font-inter text-[#040813] dark:text-white focus:outline-none focus:ring-1 focus:ring-accent transition-all duration-300 resize-none`}
                  placeholder="Cuéntame sobre tu proyecto..."
                />
                {errors.message && (
                  <span className="text-xs text-red-500 font-inter mt-1">
                    {errors.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full glass-panel border-[#040813]/20 dark:border-white/20 bg-accent text-white hover:border-accent hover:shadow-[0_0_20px_rgba(0,82,255,0.25)] hover:bg-accent/90 px-6 py-4 text-sm font-space tracking-wide transition-all duration-300 rounded-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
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
                    Enviando mensaje...
                  </>
                ) : (
                  "Enviar Mensaje →"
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
