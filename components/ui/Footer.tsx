"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-[#040813]/5 dark:border-white/5 bg-[#030712] dark:bg-[#030712] text-[#040813] dark:text-white pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          {/* CTA / Contact Info */}
          <div className="md:col-span-6 space-y-6">
            <h3 className="font-space font-bold text-2xl md:text-3xl text-white">
              ¿Listos para trabajar juntos?
            </h3>
            <p className="font-inter text-sm text-white/60 max-w-sm">
              Construyamos algo extraordinario. Ponte en contacto para discutir tu próximo proyecto creativo o de desarrollo.
            </p>
            <div className="space-y-3 font-inter text-sm text-white/80">
              <div className="flex flex-col">
                <span className="font-space text-[10px] tracking-wider text-accent uppercase mb-1">
                  Correo electrónico
                </span>
                <a href="mailto:wilmerandradev@gmail.com" className="hover:text-accent transition-colors duration-200 w-fit">
                  wilmerandradev@gmail.com
                </a>
              </div>
              <div className="flex flex-col">
                <span className="font-space text-[10px] tracking-wider text-accent uppercase mb-1">
                  Contacto directo
                </span>
                <a href="tel:+56900000000" className="hover:text-accent transition-colors duration-200 w-fit">
                  +56 9 9999 9999
                </a>
              </div>
            </div>
          </div>

          {/* Site Navigation links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-space font-bold text-[10px] tracking-wider text-white/40 uppercase">
              Navegación
            </h4>
            <div className="flex flex-col gap-3 font-inter text-sm text-white/70">
              <a href="#work" onClick={(e) => handleLinkClick(e, "#work")} className="hover:text-accent transition-colors duration-200">
                Proyectos
              </a>
              <a href="#services" onClick={(e) => handleLinkClick(e, "#services")} className="hover:text-accent transition-colors duration-200">
                Servicios
              </a>
              <a href="#stack" onClick={(e) => handleLinkClick(e, "#stack")} className="hover:text-accent transition-colors duration-200">
                Tecnologías
              </a>
              <a href="#process" onClick={(e) => handleLinkClick(e, "#process")} className="hover:text-accent transition-colors duration-200">
                Proceso
              </a>
              <a href="#about" onClick={(e) => handleLinkClick(e, "#about")} className="hover:text-accent transition-colors duration-200">
                Sobre mí
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-space font-bold text-[10px] tracking-wider text-white/40 uppercase">
              Redes Profesionales
            </h4>
            <div className="flex flex-col gap-3 font-inter text-sm text-white/70">
              <a
                href="https://github.com/wilmerAndradev"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors duration-200"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/wilmerandrade"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors duration-200"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/30">
          <p className="font-space text-xs tracking-wider">
            wilmerandrade.dev — {currentYear}
          </p>
          <p className="font-space text-xs tracking-wider text-center md:text-right">
            Diseñado y construido por Wilmer Andrade
          </p>
        </div>
      </div>
    </footer>
  );
}
