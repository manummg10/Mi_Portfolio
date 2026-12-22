import { useState, useCallback, useMemo } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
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

  // PROYECTOS EN PRODUCCIÓN + PERSONALES REALES
  // demo: web publicada (opcional) · repo: código en GitHub (opcional)
  const projectsData = [
    {
      id: 'barflow',
      title: 'BarFlow',
      techs: ['React', 'CSS', 'JavaScript'],
      desc: 'Sistema TPV integral para restaurantes. Permite la autenticación por roles (camarero, cocina, barra), control interactivo de mesas, categorización de productos y procesamiento dinámico de comandas en tiempo real.',
      img: 'img/BarFlow.PNG',
      demo: 'https://barflow.netlify.app/',
    },
    {
      id: 'moneymind',
      title: 'MoneyMind',
      techs: ['React', 'Tailwind CSS', 'JavaScript'],
      desc: 'Proyecto de Fin de Grado (TFG). Aplicación web orientada a la gestión y optimización financiera personal, diseñada con una interfaz limpia e interactiva para mejorar el control de presupuestos y objetivos de ahorro.',
      img: 'img/moneymind.PNG',
      demo: 'https://moneymindopti.netlify.app/',
    },
    {
      id: 'manuflix',
      title: 'ManuFlix',
      techs: ['JavaScript', 'API TMDB', 'Netlify Functions', 'HTML5', 'CSS3'],
      desc: 'Plataforma de streaming estilo Netflix con catálogo real de películas obtenido de la API de TMDB a través de una Netlify Function que protege la clave. Incluye carruseles responsive y tráilers de YouTube en un modal.',
      img: 'img/ManuFlix.jpg',
      demo: 'https://manuflix.netlify.app/ManuFlix.html',
      repo: 'https://github.com/manummg10/-ManuFlix',
    },
    {
      id: 'restaurante-alma',
      title: 'Restaurante Alma',
      techs: ['HTML5', 'CSS3', 'JavaScript'],
      desc: 'Página web tipo landing page diseñada para representar visualmente a un restaurante moderno y elegante, ofreciendo una navegación clara y responsive.',
      img: 'img/Restaurante Alma.jpg',
      demo: 'https://restaurante-alma.netlify.app/',
      repo: 'https://github.com/manummg10/Restaurante-Alma-con-javascript',
    },
    {
      id: 'pokemanu',
      title: 'PokeManu: Explorador de Pokémon',
      techs: ['React', 'Vite', 'JavaScript', 'CSS3'],
      desc: 'Aplicación interactiva que consume la API de Pokémon para mostrar información detallada. Permite buscar, filtrar y navegar usando componentes React, hooks y manejo de datos externos.',
      img: 'img/PokeManu.jpg',
      demo: 'https://pokemanu.netlify.app/',
      repo: 'https://github.com/manummg10/Api_Pokemon',
    },
    {
      id: 'tarjeta-digital',
      title: 'Tarjeta Digital',
      techs: ['HTML5', 'CSS3', 'JavaScript'],
      desc: 'Una tarjeta de presentación digital interactiva. Muestra de forma compacta y profesional la información personal o de contacto de un usuario (versión web responsive).',
      img: 'img/TARJETA.jpg',
      demo: 'https://tarjetdigital.netlify.app/',
      repo: 'https://github.com/manummg10/Tarjeta-Digital',
    },
    {
      id: 'wordle-java',
      title: 'Juego Wordle utilizando Java',
      techs: ['Java', 'POO', 'Ficheros', 'Eclipse'],
      desc: 'Versión en consola del clásico juego Wordle desarrollado en Java. El jugador debe adivinar una palabra secreta en varios intentos, aplicando bases de programación orientada a objetos.',
      img: 'img/juego-Wordle-utilizando-Java.jpg',
      repo: 'https://github.com/manummg10/-Juego-Wordle-utilizando-Java',
    },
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
        {projectsData.map((project) => {
          const enlacePrincipal = project.demo || project.repo;

          return (
            <article
              key={project.id}
              className="group flex flex-col rounded-2xl overflow-hidden border border-black/5 dark:border-white/5 bg-portfolio-bg dark:bg-portfolio-darkBg shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_1.5rem_rgba(0,238,255,0.2)]"
            >
              {/* Imagen del proyecto: siempre con la misma proporción */}
              <a
                href={enlacePrincipal}
                target="_blank"
                rel="noopener noreferrer"
                className="block aspect-video overflow-hidden bg-[#15191e]"
                aria-label={`Abrir ${project.title}`}
              >
                <img
                  src={project.img}
                  alt={`Captura del proyecto ${project.title}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </a>

              {/* Información: siempre visible, también en escritorio */}
              <div className="flex flex-col flex-grow p-5">
                <h3 className="text-lg sm:text-xl font-bold mb-3 text-portfolio-text dark:text-white">
                  {project.title}
                </h3>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.techs.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded border bg-cyan-50 text-cyan-800 border-cyan-200 dark:bg-[#00eeff]/15 dark:text-[#00eeff] dark:border-[#00eeff]/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <p className="text-sm text-portfolio-textMuted dark:text-portfolio-darkTextMuted leading-relaxed mb-5 flex-grow">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-3">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#00eeff] text-[#191d24] font-bold text-xs rounded-full hover:shadow-[0_0_1rem_#00eeff] transition-all duration-300"
                    >
                      <FaExternalLinkAlt aria-hidden="true" /> Ver web
                    </a>
                  )}
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border-2 border-cyan-600 text-cyan-700 dark:border-[#00eeff] dark:text-[#00eeff] font-bold text-xs rounded-full hover:bg-[#00eeff] hover:text-[#191d24] hover:border-[#00eeff] transition-all duration-300"
                    >
                      <FaGithub aria-hidden="true" /> Código
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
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
