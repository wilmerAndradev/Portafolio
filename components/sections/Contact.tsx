"use client";

import { motion } from "framer-motion";

export default function Contact() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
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
      className="py-32 relative overflow-hidden bg-[#030712] flex items-center justify-center min-h-[70vh]"
    >
      {/* Background Radial Glow (Symmetric with Hero) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70%] h-[70%] glow-radial opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center"
        >
          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="font-inter text-lg text-white/60 mb-4"
          >
            ¿Tienes un proyecto?
          </motion.p>

          {/* Main heading with pulsed glow animation */}
          <motion.h2
            variants={itemVariants}
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{
              duration: 2.5,
              repeat: 2,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
            className="font-space font-extrabold text-[clamp(3rem,8vw,6rem)] leading-none text-accent tracking-tight select-none"
          >
            Hablemos<span className="text-white">.</span>
          </motion.h2>

          {/* Separator */}
          <motion.div
            variants={itemVariants}
            className="w-20 h-px bg-white/10 my-10"
          />

          {/* Email CTA */}
          <motion.div variants={itemVariants} className="mb-8">
            <a
              href="mailto:wilmerandradev@gmail.com"
              className="font-inter font-medium text-xl md:text-2xl text-white hover:text-accent transition-colors duration-200 underline underline-offset-8 decoration-white/10 hover:decoration-accent"
            >
              wilmerandradev@gmail.com
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-8 text-sm font-space text-white/50"
          >
            <a
              href="https://github.com/wilmerAndradev"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors duration-200 hover:underline underline-offset-4"
            >
              GitHub
            </a>
            <span className="w-1 h-1 bg-white/20 rounded-full" />
            <a
              href="https://linkedin.com/in/wilmerandrade"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors duration-200 hover:underline underline-offset-4"
            >
              LinkedIn
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
