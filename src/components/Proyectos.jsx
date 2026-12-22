import { useState, useCallback, useMemo } from 'react';
import WordleModal from './WordleModal'; 

export default function Proyectos() {
  const [modalWordleAbierto, setModalWordleAbierto] = useState(false);

  // ESTADOS DEL WORDLE ELEVADOS PARA EVITAR CASCADING RENDERS
  const PALABRAS = useMemo(() => ['REACT', 'VITES', 'STACK', 'NODES', 'CODES'], []);
  const [palabraSecreta, setPalabraSecreta] = useState('');
  const [intentos, setIntentos] = useState(Array(6).fill('')); 
  const [intentoActual, setIntentoActual] = useState(0);
  const [juegoTerminado, setJuegoTerminado] = useState(false);

  const iniciarJuegoWordle = useCallback(() => {
    const palabraAleatoria = PALABRAS[Math.floor(Math.random() * PALABRAS.length)];
    setPalabraSecreta(palabraAleatoria);
    setIntentos(Array(6).fill(''));
    setIntentoActual(0);
    setJuegoTerminado(false);
  }, [PALABRAS]);

  // Manejador del botón: Inicializa y abre al mismo tiempo de forma segura
  const abrirWordle = () => {
    iniciarJuegoWordle();
    setModalWordleAbierto(true);
  };

  const resultadoMensaje = useMemo(() => {
    if (!juegoTerminado) return '';
    if (intentos[intentoActual] === palabraSecreta) return '¡Felicidades! Has ganado 🏆';
    return `Fin del juego. La palabra era: ${palabraSecreta} 🤖`;
  }, [juegoTerminado, intentos, intentoActual, palabraSecreta]);

  // COMBINACIÓN FINAL: PROYECTOS EN PRODUCCIÓN + PERSONALES REALES
  const projectsData = [
    {
      id: 'barflow',
      title: 'BarFlow',
      techs: ['React', 'CSS', 'JavaScript'],
      desc: 'Sistema TPV integral para restaurantes. Permite la autenticación por roles (camarero, cocina, barra), control interactivo de mesas, categorización de productos y procesamiento dinámico de comandas en tiempo real.',
      img: 'img/BarFlow.png', 
      link: 'https://barflow.netlify.app/', 
      isCorporate: true
    },
    {
      id: 'moneymind',
      title: 'MoneyMind',
      techs: ['React', 'Tailwind CSS', 'JavaScript'],
      desc: 'Proyecto de Fin de Grado (TFG). Aplicación web orientada a la gestión y optimización financiera personal, diseñada con una interfaz limpia e interactiva para mejorar el control de presupuestos y objetivos de ahorro.',
      img: 'img/moneymind.png', 
      link: 'https://moneymindopti.netlify.app/', 
      isCorporate: false
    },
    {
      id: 'manuflix',
      title: 'ManuFlix',
      techs: ['HTML5', 'CSS3', 'JavaScript'],
      desc: 'Clon visual de la interfaz de la plataforma de streaming Netflix (versión web responsive), enfocado en el desarrollo detallado de estilos, maquetación y adaptabilidad móvil.',
      img: 'img/ManuFlix.jpg', 
      link: 'https://manuflix.netlify.app', 
      isCorporate: false
    },
    {
      id: 'restaurante-alma',
      title: 'Restaurante Alma',
      techs: ['HTML5', 'CSS3', 'JavaScript'],
      desc: 'Página web estática tipo landing page diseñada para representar visualmente a un restaurante moderno y elegante, ofreciendo una navegación clara y responsive.',
      img: 'img/Restaurante Alma.jpg', 
      link: 'https://restaurante-alma.netlify.app/', 
      isCorporate: false
    },
    {
      id: 'tarjeta-digital',
      title: 'Tarjeta Digital',
      techs: ['HTML5', 'CSS3', 'JavaScript'],
      desc: 'Una tarjeta de presentación digital interactiva. Muestra de forma compacta y profesional la información personal o de contacto de un usuario (versión web responsive).',
      img: 'img/TARJETA.jpg', 
      link: 'https://tarjetdigital.netlify.app/', 
      isCorporate: false
    },
    {
      id: 'wordle-java',
      title: 'Juego Wordle utilizando Java',
      techs: ['Java', 'SQL', 'Eclipse'],
      desc: 'Versión en consola del clásico juego Wordle desarrollado en Java. El jugador debe adivinar una palabra secreta en varios intentos, aplicando bases de programación orientada a objetos.',
      img: 'img/juego-Wordle-utilizando-Java.jpg', 
      link: 'https://github.com', 
      isCorporate: false
    },
    {
      id: 'pokemanu',
      title: 'PokeManu: Explorador de Pokémon',
      techs: ['React', 'JavaScript', 'HTML5', 'CSS3'],
      desc: 'Aplicación interactiva que consume la API de Pokémon para mostrar información detallada. Permite buscar, filtrar y navegar usando componentes React, hooks y manejo de datos externos.',
      img: 'img/PokeManu.jpg', 
      link: 'https://pokemanu.netlify.app/', 
      isCorporate: false
    }
  ];

  return (
    <section
      id="projects"
      className="scroll-mt-20 px-4 sm:px-[9%] py-16 bg-portfolio-bgSecondary dark:bg-portfolio-darkBgSecondary text-portfolio-text dark:text-portfolio-darkText transition-colors duration-300"
    >
      {/* Título unificado */}
      <div className="flex flex-col items-center mb-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-portfolio-text dark:text-white relative pb-3 w-fit">
          Mis <span className="text-[#00eeff]">Proyectos</span>
          <span className="absolute bottom-0 left-0 w-full h-[3px] bg-[#00eeff] rounded-full shadow-[0_0_12px_#00eeff]"></span>
        </h2>
      </div>

      {/* BOTÓN INTERACTIVO ÚNICO DEL WORDLE */}
      <div className="flex justify-center mb-12">
        <button
          onClick={abrirWordle}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#00eeff] text-[#191d24] font-bold text-sm rounded-full shadow-[0_0_0.5rem_rgba(0,238,255,0.3)] hover:shadow-[0_0_1.5rem_#00eeff] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          <span>Anímate a jugar a mi juego Wordle Dev 🎮</span>
        </button>
      </div>

      {/* Grid de Proyectos Adaptativo */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projectsData.map((project) => (
          <a
            key={project.id}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="relative rounded-2xl overflow-hidden shadow-lg group border border-black/5 dark:border-white/5 min-h-[25rem] md:h-80 lg:h-92 flex flex-col bg-portfolio-bg dark:bg-portfolio-darkBg transition-all duration-300 hover:shadow-[0_0_1.5rem_rgba(0,238,255,0.15)] block"
          >
            {/* Imagen del Proyecto */}
            <div className="w-full h-48 md:h-full bg-[#15191e] dark:bg-[#111418] flex items-center justify-center p-3 flex-shrink-0">
              <img
                src={project.img}
                alt={`Proyecto ${project.title}`}
                className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Panel de información responsivo */}
            <div className="w-full p-5 flex flex-col justify-end bg-gradient-to-t from-slate-950 via-slate-950/95 to-slate-900 md:absolute md:inset-0 md:bg-gradient-to-t md:from-slate-950/95 md:via-slate-900/90 md:to-slate-950/75 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 text-white flex-grow">

              <h3 className="text-lg sm:text-xl font-bold mb-2 flex items-center justify-between text-white flex-shrink-0">
                {project.title}
                <span
                  className="inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 bg-white/10 md:bg-white text-white md:text-slate-900 rounded-full text-lg md:group-hover:bg-[#00eeff] md:group-hover:text-[#191d24] md:group-hover:shadow-[0_0_1rem_#00eeff] transition-all duration-300"
                  aria-hidden="true"
                >
                  <i className={`bx ${project.isCorporate ? 'bx-link-external' : 'bxl-github'}`}></i>
                </span>
              </h3>

              {/* Etiquetas de Tecnologías */}
              <div className="flex flex-wrap gap-1.5 mb-3 flex-shrink-0">
                {project.techs.map((tech) => (
                  <span
                    key={tech}
                    className="text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 bg-[#00eeff]/20 text-[#00eeff] rounded border border-[#00eeff]/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Contenedor de la descripción */}
              <div className="md:max-h-32 overflow-y-auto pr-1 custom-scrollbar">
                <p className="text-xs sm:text-sm text-slate-300 md:text-slate-200 leading-relaxed PDF-text-fix">
                  {project.desc}
                </p>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* COMPONENTE MODAL INTERACTIVO DE WORDLE */}
      <WordleModal 
        isOpen={modalWordleAbierto} 
        onClose={() => setModalWordleAbierto(false)}
        palabraSecreta={palabraSecreta}
        intentos={intentos}
        setIntentos={setIntentos}
        intentoActual={intentoActual}
        setIntentoActual={setIntentoActual}
        juegoTerminado={juegoTerminado}
        setJuegoTerminado={setJuegoTerminado}
        resultadoMensaje={resultadoMensaje}
        reiniciarJuego={iniciarJuegoWordle}
      />
    </section>
  );
}
