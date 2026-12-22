import { useState, useEffect } from 'react';
import Header from './components/Header';
import SobreMi from './components/SobreMi';
import Experiencia from './components/Experiencia';
import Stack from './components/Stack';
import Educacion from './components/Educacion';
import Proyectos from './components/Proyectos';
import Certificaciones from './components/Certificaciones';
import Contacto from './components/Contacto';
import WhatsappFlotante from './components/WhatsappFlotante';

function App() {
  // Estado para el modo oscuro, inicializado desde localStorage o por defecto true (oscuro)
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('theme');
    return savedMode ? savedMode === 'dark' : true;
  });

  // Estado para controlar si el menú móvil está abierto
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Efecto para añadir/quitar la clase 'dark' al elemento HTML principal
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Funciones de control
  const toggleDarkMode = () => setDarkMode(!darkMode);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen bg-portfolio-bg dark:bg-portfolio-darkBg text-portfolio-text dark:text-portfolio-darkText transition-colors duration-300 font-sans selection:bg-portfolio-accent selection:text-portfolio-darkBg">
      
      {/* Cabecera global */}
      <Header 
        darkMode={darkMode} 
        toggleDarkMode={toggleDarkMode} 
        isMenuOpen={isMenuOpen}
        toggleMenu={toggleMenu}
        closeMenu={closeMenu}
      />
      
      {/* Contenido Principal de las secciones */}
      <main className="pt-24 md:pt-28"> 
    <SobreMi />
    <Experiencia />
    <Stack />
    <Educacion />
    <Proyectos />
    <Certificaciones />
    <Contacto />
    <WhatsappFlotante />
      </main>
    </div>
  );
}

export default App;