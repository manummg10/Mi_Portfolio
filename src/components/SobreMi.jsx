import { useState, useEffect, useMemo } from 'react';

export default function SobreMi() {
  // Array de imágenes dinámicas para tu carrusel
  const imagenes = useMemo(() => [
    '/img/fondo_blanco redondo 1.png',
    '/img/fondo_blanco redondo.jpg',
    '/img/fondo_blanco redondo.png',
  ], []);

  const [currentIndex, setCurrentIndex] = useState(0);

  // --- MÁQUINA DE ESCRIBIR DINÁMICA CON TU EXPERIENCIA ACTUAL ---
  // Dentro de tu SobreMi.jsx, cambia el array roles por este:
  const roles = useMemo(() => [
  "Desarrollador Full Stack",
  "Desarrollador React & Node.js",
  "Desarrollador .NET / C#"
], []);


  const [rolIndex, setRolIndex] = useState(0);
  const [textoCambiante, setTextoCambiante] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let velocidad = isDeleting ? 30 : 75;
    const textoCompleto = roles[rolIndex];

    const inicializarTemporalizador = () => {
      setTextoCambiante((prev) => {
        if (!isDeleting) {
          if (prev.length >= textoCompleto.length) {
            setTimeout(() => setIsDeleting(true), 2200); // Pausa al terminar de escribir
            return prev;
          }
          return prev + textoCompleto.charAt(prev.length);
        } else {
          if (prev.length === 0) {
            setIsDeleting(false);
            setRolIndex((prevIndex) => (prevIndex + 1) % roles.length); // Pasa al siguiente rol
            return prev;
          }
          return prev.substring(0, prev.length - 1);
        }
      });
    };

    const timer = setInterval(inicializarTemporalizador, velocidad);
    return () => clearInterval(timer);
  }, [isDeleting, rolIndex, roles]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? imagenes.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === imagenes.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === imagenes.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [imagenes.length]);

  return (
    <section
      id="about" // <-- CAMBIADO: Ahora responde perfectamente al enlace "Sobre mí" del menú
      /* RESPONSIVE & ACCESIBILIDAD: scroll-mt-24 evita que el Header fijo tape el contenido superior */
      className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-between px-[5%] sm:px-[9%] gap-8 md:gap-12 pb-16 pt-24 md:pt-20 bg-portfolio-bg dark:bg-portfolio-darkBg text-portfolio-text dark:text-portfolio-darkText transition-colors duration-300 scroll-mt-20"
    >
      {/* CONTENIDO DE TEXTO DE PRESENTACIÓN Y PERFIL EXPANDIDO */}
      <div className="flex-1 text-center md:text-left z-10">
        <h3 className="text-base md:text-lg font-semibold tracking-tight text-portfolio-text dark:text-portfolio-darkText/90">
          Hola, soy
        </h3>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight my-1 md:my-1.5 leading-tight text-portfolio-text dark:text-white">
          Manu Moraira
        </h1>

        {/* Máquina de escribir multi-rol */}
        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#00eeff] drop-shadow-[0_0_10px_rgba(0,238,255,0.3)] min-h-[1.75rem] sm:min-h-[2.25rem]">
          {textoCambiante}
          <span className="animate-pulse font-light ml-1 text-[#00eeff]">|</span>
        </h3>

        {/* FUSIÓN DE CONTENIDO: Párrafos de perfil redactados para destacar tu valor en QUATUOR */}
        <div className="mt-5 mb-8 text-xs sm:text-sm md:text-base text-portfolio-textMuted dark:text-portfolio-darkTextMuted max-w-xl mx-auto md:mx-0 space-y-4 leading-relaxed font-normal text-justify md:text-left transition-colors duration-300">
          <p>
            Soy Técnico Superior en <strong className="text-portfolio-text dark:text-white font-semibold">Desarrollo de Aplicaciones Multiplataforma (DAM)</strong> y actualmente trabajo como <strong className="text-[#00eeff] font-semibold">Desarrollador de Software Full Stack en QUATUOR SOFTWARE</strong>. Mi día a día consiste en transformar requerimientos lógicos de alta complejidad en soluciones web e industriales eficientes.
          </p>
          <p>
            Cuento con experiencia práctica directa diseñando y desplegando software para entornos de alta demanda, colaborando a través de QUATUOR SOFTWARE en proyectos complejos para <strong className="text-portfolio-text dark:text-white font-semibold">grandes cuentas del sector de logística internacional y marcas líderes del sector de gran consumo e industria alimentaria</strong>. Me especializo en la construcción de interfaces complejas (tanto arquitecturas SPA como plataformas web Multi-página MPA) con <strong className="text-portfolio-text dark:text-white font-semibold">React (Vite)</strong> y backends corporativos robustos con <strong className="text-portfolio-text dark:text-white font-semibold">C# (.NET) y Node.js</strong>.
          </p>

        </div>

        {/* ENLACES DE CONTACTO */}
        <div className="flex items-center justify-center md:justify-start gap-4 mb-8">
          <a href="https://www.linkedin.com/in/manumorairagarcia" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-11 h-11 border-2 border-[#00eeff] text-[#00eeff] rounded-full hover:bg-[#00eeff] hover:text-[#1f242d] hover:shadow-[0_0_1rem_#00eeff] transition-all duration-300" aria-label="LinkedIn">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" /></svg>
          </a>
          <a href="https://github.com/manummg10" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-11 h-11 border-2 border-[#00eeff] text-[#00eeff] rounded-full hover:bg-[#00eeff] hover:text-[#1f242d] hover:shadow-[0_0_1rem_#00eeff] transition-all duration-300" aria-label="GitHub">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" /></svg>
          </a>
          <a href="mailto:manummg10@gmail.com" className="inline-flex items-center justify-center w-11 h-11 border-2 border-[#00eeff] text-[#00eeff] rounded-full hover:bg-[#00eeff] hover:text-[#1f242d] hover:shadow-[0_0_1rem_#00eeff] transition-all duration-300" aria-label="Email">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
          </a>
        </div>

        {/* BOTÓN CV */}
        <div className="flex justify-center md:justify-start">
          <a
            href="/CV/cv-manu-moraira.pdf"
            download
            className="inline-block px-7 py-3 bg-[#00eeff] text-[#191d24] font-semibold tracking-wide rounded-full shadow-[0_0_0.5rem_rgba(0,238,255,0.3)] hover:shadow-[0_0_1.5rem_#00eeff] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            Descargar CV
          </a>
        </div>
      </div>

      {/* CARRUSEL OPTIMIZADO */}
      <div className="flex-1 flex justify-center items-center z-0 mb-4 md:mb-0">
        <div className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full p-1 bg-gradient-to-tr from-[#00eeff] to-transparent shadow-[0_0_2rem_rgba(0,238,255,0.4)] dark:shadow-[0_0_3rem_rgba(0,238,255,0.6)] animate-float group overflow-hidden transition-all duration-300">
          <div className="w-full h-full rounded-full overflow-hidden relative bg-portfolio-bgSecondary dark:bg-portfolio-darkBgSecondary">
            {imagenes.map((src, index) => (
              <img
                key={src}
                src={src}
                alt={`Slide ${index + 1}`}
                className={`absolute inset-0 w-full h-full object-cover rounded-full transition-opacity duration-700 ease-in-out ${index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
              />
            ))}
            <div className="absolute inset-0 rounded-full bg-gradient-to-b from-transparent to-black/20 z-20 pointer-events-none"></div>
          </div>

          {/* Flechas de control */}
          <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-[#00eeff] hover:text-black cursor-pointer">‹</button>
          <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-[#00eeff] hover:text-black cursor-pointer">›</button>
        </div>
      </div>
    </section>
  );
}
