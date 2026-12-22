import { FaLinkedinIn, FaGithub, FaEnvelope } from 'react-icons/fa';

export default function Contacto() {
  return (
    <section 
      id="contact" 
      /* RESPONSIVE & ACCESIBILIDAD: scroll-mt-24 para el menú flotante y fondo unificado */
      className="scroll-mt-20 px-4 sm:px-[9%] pt-16 pb-12 bg-portfolio-bgSecondary dark:bg-portfolio-darkBgSecondary text-portfolio-text dark:text-portfolio-darkText transition-colors duration-300 text-center"
    >
      
      {/* 1. MENSAJE DE AGRADECIMIENTO PRINCIPAL */}
      <div className="flex flex-col items-center max-w-2xl mx-auto mb-10">
        <h3 className="text-[#00eeff] text-2xl md:text-3xl font-bold mb-4 drop-shadow-[0_0_8px_rgba(0,238,255,0.2)]">
          ¡Gracias por visitar mi portafolio!
        </h3>
        <p className="text-portfolio-textMuted dark:text-portfolio-darkTextMuted text-sm md:text-base leading-relaxed transition-colors duration-300">
          Si estás buscando un perfil Full Stack comprometido con el código limpio, la resolución de problemas lógicos de negocio y el desarrollo de plataformas complejas, ¡hablemos! Estoy siempre abierto a conectar, colaborar y debatir sobre ingeniería de software.
        </p>
        <span className="w-24 h-[3px] bg-[#00eeff] mt-6 rounded-full shadow-[0_0_12px_#00eeff]"></span>
      </div>

      {/* 2. BOTONES DE LLAMADA A LA ACCIÓN DE ACCESO DIRECTO */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto mb-12">
        <a 
          href="mailto:manummg10@gmail.com" 
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#00eeff] text-[#191d24] font-semibold text-sm rounded-full shadow-[0_0_0.5rem_rgba(0,238,255,0.3)] hover:shadow-[0_0_1.5rem_#00eeff] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          <FaEnvelope /> Escríbeme por Correo
        </a>
        <a 
          href="https://www.linkedin.com/in/manumorairagarcia" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-[#00eeff] text-[#00eeff] font-semibold text-sm rounded-full hover:bg-[#00eeff] hover:text-[#191d24] hover:shadow-[0_0_1rem_#00eeff] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          <FaLinkedinIn /> Conectar en LinkedIn
        </a>
      </div>

      {/* 3. BLOQUE DE REDES REDONDAS Y CRÉDITOS */}
      <div className="max-w-3xl mx-auto border-t border-portfolio-borderColor/60 pt-8 flex flex-col items-center">
        
        {/* Fila de Redes Estilizadas */}
        <div className="flex items-center gap-4 mb-6">
          <a 
            href="https://www.linkedin.com/in/manumorairagarcia" 
            target="_blank" 
            rel="noreferrer"
            className="w-10 h-10 rounded-full border-2 border-[#00eeff] flex items-center justify-center text-[#00eeff] hover:bg-[#00eeff] hover:text-[#191d24] hover:shadow-[0_0_1rem_#00eeff] transition-all duration-300"
            aria-label="LinkedIn Perfil"
          >
            <FaLinkedinIn size={18} />
          </a>
          <a 
            href="https://github.com/manummg10" 
            target="_blank" 
            rel="noreferrer"
            className="w-10 h-10 rounded-full border-2 border-[#00eeff] flex items-center justify-center text-[#00eeff] hover:bg-[#00eeff] hover:text-[#191d24] hover:shadow-[0_0_1rem_#00eeff] transition-all duration-300"
            aria-label="GitHub Perfil"
          >
            <FaGithub size={18} />
          </a>
          <a 
            href="mailto:manummg10@gmail.com" 
            className="w-10 h-10 rounded-full border-2 border-[#00eeff] flex items-center justify-center text-[#00eeff] hover:bg-[#00eeff] hover:text-[#191d24] hover:shadow-[0_0_1rem_#00eeff] transition-all duration-300"
            aria-label="Enviar Correo"
          >
            <FaEnvelope size={18} />
          </a>
        </div>

        {/* Texto de Copyright e hito geográfico unificado con tu Vida Laboral */}
        <p className="text-xs md:text-sm text-portfolio-textMuted dark:text-portfolio-darkTextMuted font-medium tracking-wide transition-colors duration-300">
          &copy; {new Date().getFullYear()} Manu Moraira García. Desarrollado con código limpio 💻 ⚡ desde Almería, España.
        </p>
      </div>

    </section>
  );
}
