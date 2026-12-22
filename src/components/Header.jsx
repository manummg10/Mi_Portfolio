import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

// Sacamos el array fuera del componente para solucionar la recreación de memoria 
// y limpiar el warning de ESLint sin necesidad de desactivar la regla.
const navLinks = [
  { href: '#about', label: 'Sobre mí' },
  { href: '#experience', label: 'Experiencia' },
  { href: '#skills', label: 'Tecnologías' },
  { href: '#education', label: 'Educación' },
  { href: '#projects', label: 'Proyectos' },
  { href: '#certifi', label: 'Certificaciones' },
  { href: '#contact', label: 'Contacto' },
];

export default function Header({ darkMode, toggleDarkMode, isMenuOpen, toggleMenu, closeMenu }) {
  // 1. Cambia el estado inicial para que coincida con la primera sección real
const [seccionActiva, setSeccionActiva] = useState('#about');

// 2. Sustituye tu useEffect actual del IntersectionObserver por este:
useEffect(() => {
  const opciones = {
    root: null,
    // rootMargin ajustado para detectar el cambio justo al entrar en el tercio superior de la pantalla
    rootMargin: '-20% 0px -60% 0px', 
    threshold: 0,
  };

  const callback = (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Guardamos el id con el '#' para que se ilumine la pestaña correcta
        setSeccionActiva(`#${entry.target.id}`);
      }
    });
  };

  const observador = new IntersectionObserver(callback, opciones);

  navLinks.forEach((link) => {
    const idLimpio = link.href.replace('#', '');
    const elemento = document.getElementById(idLimpio);
    if (elemento) observador.observe(elemento);
  });

  return () => {
    navLinks.forEach((link) => {
      const idLimpio = link.href.replace('#', '');
      const elemento = document.getElementById(idLimpio);
      if (elemento) observador.unobserve(elemento);
    });
  };
}, []); // Array de dependencias limpio y estático

  return (
    <header className="fixed top-0 left-0 w-full py-4 md:py-5 px-[5%] sm:px-[9%] bg-portfolio-bg/95 dark:bg-portfolio-darkBg/95 backdrop-blur-md flex items-center justify-between border-b border-portfolio-borderColor z-50 transition-colors duration-300">
      
      {/* Logo */}
      <a 
        href="#about" 
        className="text-xl sm:text-2xl font-bold text-portfolio-text dark:text-white font-sans shrink-0 transition-all duration-300 transform hover:scale-105 origin-left inline-block group"
      >
        <span className="text-[#00eeff] drop-shadow-[0_0_12px_rgba(0,238,255,0.85)] group-hover:drop-shadow-[0_0_20px_#00eeff] transition-all duration-300">
          Manu
        </span>{' '}
        <span>
          Moraira Garcia
        </span>
      </a>

      {/* Contenedor derecho: Menú + Botones */}
      <div className="flex items-center gap-4 sm:gap-5 md:gap-8">
        
                {/* Navegación Móvil e Hidratación de Variables de Tema sólidas */}
        <nav 
          className={`
            fixed top-[61px] sm:top-[69px] md:top-auto left-0 w-full p-6 border-b border-portfolio-borderColor flex flex-col gap-6 shadow-lg transition-all duration-300 z-50
            md:static md:w-auto md:p-0 md:bg-transparent md:border-none md:flex-row md:gap-8 md:shadow-none items-center
            ${darkMode ? 'bg-[#191d24]' : 'bg-slate-50'} 
            ${isMenuOpen ? 'flex opacity-100 translate-y-0' : 'hidden md:flex'}
          `}
        >

          {navLinks.map((link) => {
            const isActive = seccionActiva === link.href;
            
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={`text-base font-medium relative pb-2 transition-colors duration-300 w-full text-center md:w-auto block group ${
                  isActive 
                    ? 'text-[#00eeff] drop-shadow-[0_0_5px_rgba(0,238,255,0.3)]' 
                    : 'text-portfolio-text dark:text-portfolio-darkText hover:text-[#00eeff] dark:hover:text-[#00eeff]'
                }`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-1/2 h-[2px] bg-[#00eeff] transition-all duration-300 ease-in-out -translate-x-1/2 group-hover:w-full shadow-[0_0_8px_#00eeff] ${
                  isActive ? 'w-full' : 'w-0'
                }`}></span>
              </a>
            );
          })}
        </nav>

        {/* Botón de Modo Oscuro */}
        <button
          onClick={toggleDarkMode}
          className="relative inline-flex h-6 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-slate-300 dark:bg-portfolio-accent transition-colors duration-300 ease-in-out focus:outline-none items-center"
          aria-label="Cambiar modo de luz/oscuridad"
        >
          <span
            className={`
              pointer-events-none flex items-center justify-center h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-300 ease-in-out text-xs
              ${darkMode ? 'translate-x-6 text-slate-900' : 'translate-x-0 text-amber-500'}
            `}
          >
            <i className={`bx ${darkMode ? 'bx-moon' : 'bx-sun'}`}></i>
          </span>
        </button>

        {/* Icono de Menú Hamburguesa Temático </> */}
        <button
          onClick={toggleMenu}
          className="text-xl sm:text-2xl font-mono font-bold text-portfolio-text dark:text-portfolio-darkText hover:text-[#00eeff] dark:hover:text-[#00eeff] block md:hidden transition-all duration-500 z-50 focus:outline-none select-none tracking-tighter cursor-pointer"
          aria-label="Abrir menú de navegación"
        >
          <div className={`transition-all duration-300 ease-in-out transform ${isMenuOpen ? 'rotate-180 scale-110 text-[#00eeff]' : 'rotate-0'}`}>
            {isMenuOpen ? '{x}' : '</>'}
          </div>
        </button>

      </div>
    </header>
  );
}

Header.propTypes = {
  darkMode: PropTypes.bool.isRequired,
  toggleDarkMode: PropTypes.func.isRequired,
  isMenuOpen: PropTypes.bool.isRequired,
  toggleMenu: PropTypes.func.isRequired,
  closeMenu: PropTypes.func.isRequired,
};
