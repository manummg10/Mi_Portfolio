import { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaDownload } from 'react-icons/fa';

const GRUPOS = [
  { id: 'destacados', nombre: 'Destacados' },
  { id: 'webs', nombre: 'Webs' },
  { id: 'apps', nombre: 'Aplicaciones' },
  { id: 'juegos', nombre: 'Juegos' },
  { id: 'todos', nombre: 'Todos' },
];

export default function Proyectos() {
  // PROYECTOS EN PRODUCCIÓN + PERSONALES REALES
  // demo: web publicada (opcional) · repo: código en GitHub (opcional)
  const projectsData = [
    {
      id: 'koh-tao',
      grupos: ['destacados', 'webs'],
      title: 'Koh Tao Café · Cliente real',
      techs: ['React', 'Vite', 'Tailwind CSS', 'Cloudflare Pages', 'SEO'],
      desc: 'Web de una cafetería de El Ejido antes de su apertura. Página única en español e inglés con vídeo de portada, carta digital con categorías fijas y alérgenos, código QR para las mesas, oferta de empleo, mapa y animaciones al hacer scroll.',
      img: 'img/KohTao.jpg',
      demo: 'https://cafeteriakohtao.pages.dev/',
      repo: 'https://github.com/manummg10/cafeteria-koh-tao',
    },
    {
      id: 'pixelnova',
      grupos: ['destacados', 'webs'],
      title: 'PixelNova · Agencia web',
      techs: ['React', 'Vite', 'CSS3', 'Accesibilidad'],
      desc: 'Web de una agencia de diseño web con calculadora de presupuesto al momento (tipo de web, páginas, extras y plazo), asistente de chat que guía por la web, trabajos filtrables y formulario con validación campo a campo.',
      img: 'img/PixelNova.jpg',
      demo: 'https://pixelnova-agencia.netlify.app/',
      repo: 'https://github.com/manummg10/PixelNova',
    },
    {
      id: 'barflow',
      grupos: ['destacados', 'apps'],
      title: 'BarFlow',
      techs: ['JavaScript', 'HTML5', 'CSS3', 'localStorage'],
      desc: 'TPV para restaurantes con roles de sala, cocina y barra. Comandas por mesa, envío a cocina y barra con tablero de estados (pendiente, en preparación, listo), cobro con ticket y sincronización en tiempo real entre pestañas.',
      img: 'img/BarFlow.jpg',
      demo: 'https://barflow.netlify.app/',
    },
    {
      id: 'alma',
      grupos: ['destacados', 'apps'],
      title: 'ALMA · Finanzas con IA',
      techs: ['React', 'Tailwind CSS', 'ASP.NET Core', 'MySQL', 'IA (Llama)', 'PWA'],
      desc: 'Evolución de mi TFG MoneyMind. App de finanzas personales con cuentas, presupuestos, pagos recurrentes, metas de ahorro, modo viaje con cambio de divisa real, logros y un asistente con IA que registra gastos hablando. Publicada como demo: entras con una cuenta de ejemplo, sin registrarte.',
      img: 'img/ALMA.jpg',
      demo: 'https://almaia.netlify.app/login',
    },
    {
      id: 'manuflix',
      grupos: ['destacados', 'apps'],
      title: 'ManuFlix',
      techs: ['JavaScript', 'API TMDB', 'Netlify Functions', 'HTML5', 'CSS3'],
      desc: 'Plataforma de streaming estilo Netflix con catálogo real de películas obtenido de la API de TMDB a través de una Netlify Function que protege la clave. Incluye carruseles responsive y tráilers de YouTube en un modal.',
      img: 'img/ManuFlix.jpg',
      demo: 'https://manuflix.netlify.app/ManuFlix.html',
      repo: 'https://github.com/manummg10/-ManuFlix',
    },
    {
      id: 'restaurante-alma',
      grupos: ['webs'],
      title: 'Restaurante Alma',
      techs: ['HTML5', 'CSS3', 'JavaScript', 'localStorage'],
      desc: 'Web de un restaurante de cocina de autor con carta interactiva (fotos de cada plato y filtros por alérgenos), menú degustación, galería, reservas con disponibilidad por hora y estado «abierto ahora» según el horario real.',
      img: 'img/RestauranteAlma.jpg',
      demo: 'https://restaurante-alma.netlify.app/',
      repo: 'https://github.com/manummg10/Restaurante-Alma-con-javascript',
    },
    {
      id: 'pulso',
      grupos: ['webs'],
      title: 'PULSO Festival',
      techs: ['JavaScript', 'HTML5', 'CSS3', 'localStorage'],
      desc: 'Web de un festival de música electrónica con cuenta atrás, cartel interactivo, horarios por día y escenario con agenda personal que avisa de los solapes, galería con visor táctil y compra de entradas de demostración con código.',
      img: 'img/PulsoFestival.jpg',
      demo: 'https://pulso-festival.netlify.app/',
      repo: 'https://github.com/manummg10/Proyecto-Festival-de-Musica',
    },
    {
      id: 'pokemanu',
      grupos: ['destacados', 'apps'],
      title: 'PokeManu: Pokédex',
      techs: ['React', 'Vite', 'PokeAPI', 'localStorage'],
      desc: 'Pokédex con los 1025 Pokémon y 302 formas especiales. Buscador, filtros por tipo y generación, fichas con estadísticas, debilidades y evoluciones, creador de equipos con análisis y el minijuego «¿Quién es ese Pokémon?».',
      img: 'img/PokeManu.jpg',
      demo: 'https://pokemanu.netlify.app/',
      repo: 'https://github.com/manummg10/Api_Pokemon',
    },
    {
      id: 'podernet',
      grupos: ['apps'],
      title: 'PoderNet · Test de velocidad',
      techs: ['JavaScript', 'APIs REST', 'SVG', 'localStorage'],
      desc: 'Test de velocidad de internet que mide de verdad ping, jitter, bajada y subida contra los servidores de Cloudflare, con esfera en directo, «nivel de poder» de tu conexión, qué puedes hacer con ella e historial de pruebas con récord.',
      img: 'img/PoderNet.jpg',
      demo: 'https://podernet.netlify.app/',
      repo: 'https://github.com/manummg10/gokupower-site',
    },
    {
      id: 'tarjeta-digital',
      grupos: ['webs'],
      title: 'Tarjeta Digital',
      techs: ['HTML5', 'CSS3', 'JavaScript', 'Canvas'],
      desc: 'Mi tarjeta de presentación digital: contacto directo por WhatsApp, email o llamada, redes y portfolio, botón para guardar el contacto en la agenda (vCard), compartir y un código QR en el reverso con giro 3D.',
      img: 'img/TarjetaDigital.jpg',
      demo: 'https://tarjetdigital.netlify.app/',
      repo: 'https://github.com/manummg10/Tarjeta-Digital',
    },
    {
      id: 'wordle-java',
      grupos: ['juegos'],
      title: 'Juego Wordle utilizando Java',
      techs: ['Java', 'POO', 'Ficheros', 'Tests'],
      desc: 'Juego de adivinar palabras en la consola, hecho en Java con programación orientada a objetos. Tiene 502 palabras, colores en cada intento, un teclado que marca las letras usadas, estadísticas con rachas y un resultado con emojis para compartir. Se descarga como .jar y se juega con Java 11.',
      img: 'img/WordleJava.jpg',
      demo: 'https://github.com/manummg10/-Juego-Wordle-utilizando-Java/releases/latest',
      demoLabel: 'Descargar .jar',
      repo: 'https://github.com/manummg10/-Juego-Wordle-utilizando-Java',
    },
    {
      id: 'defensa-galactica',
      grupos: ['juegos'],
      title: 'Defensa Galáctica',
      techs: ['JavaScript', 'Canvas', 'Web Audio', 'HTML5'],
      desc: 'Juego de naves arcade en canvas, sin librerías: oleadas cada vez más difíciles, tres tipos de ovni, un jefe cada 5 oleadas, mejoras (triple disparo, escudo y vida), récord y controles táctiles para jugar en el móvil con el dedo.',
      img: 'img/DefensaGalactica.jpg',
      demo: 'https://defensa-galactica.netlify.app/',
      repo: 'https://github.com/manummg10/defensa-galactica',
    },
    {
      id: 'manurcado',
      grupos: ['juegos'],
      title: 'Manurcado',
      techs: ['JavaScript', 'SVG', 'CSS3', 'localStorage'],
      desc: 'El juego del ahorcado en español con estética retro: 194 palabras en 8 categorías, tres dificultades, tildes que no hacen trampa, pistas y letras a cambio de puntos, rachas, niveles y estadísticas guardadas en el navegador.',
      img: 'img/Manurcado.jpg',
      demo: 'https://manurcado.netlify.app/',
      repo: 'https://github.com/manummg10/Manurcado',
    },
  ];

  const [grupo, setGrupo] = useState('destacados');
  const visibles = projectsData.filter((p) => grupo === 'todos' || p.grupos.includes(grupo));

  return (
    <section
      id="projects"
      className="scroll-mt-20 px-4 sm:px-[9%] py-16 bg-portfolio-bgSecondary dark:bg-portfolio-darkBgSecondary text-portfolio-text dark:text-portfolio-darkText transition-colors duration-300"
    >
      {/* Título unificado */}
      <div className="flex flex-col items-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-portfolio-text dark:text-white relative pb-3 w-fit">
          Mis <span className="text-[#00eeff]">Proyectos</span>
          <span className="absolute bottom-0 left-0 w-full h-[3px] bg-[#00eeff] rounded-full shadow-[0_0_12px_#00eeff]"></span>
        </h2>
      </div>

      {/* Grupos: así no aparecen todos los proyectos de golpe */}
      <div role="group" aria-label="Filtrar proyectos" className="flex flex-wrap justify-center gap-2 mb-10">
        {GRUPOS.map((g) => {
          const total = projectsData.filter((p) => g.id === 'todos' || p.grupos.includes(g.id)).length;
          const activo = grupo === g.id;
          return (
            <button
              key={g.id}
              type="button"
              aria-pressed={activo}
              onClick={() => setGrupo(g.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border-2 transition-all duration-300 ${
                activo
                  ? 'bg-[#00eeff] border-[#00eeff] text-[#191d24] shadow-[0_0_1rem_rgba(0,238,255,0.45)]'
                  : 'border-portfolio-borderColor text-portfolio-text dark:text-portfolio-darkText hover:border-[#00eeff] hover:text-cyan-700 dark:hover:text-[#00eeff]'
              }`}
            >
              {g.nombre}
              <span className={`text-[11px] px-1.5 rounded-full ${activo ? 'bg-[#191d24]/15' : 'bg-black/5 dark:bg-white/10'}`}>{total}</span>
            </button>
          );
        })}
      </div>

      {/* Grid de Proyectos Adaptativo */}
      <div key={grupo} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {visibles.map((project, i) => {
          const enlacePrincipal = project.demo || project.repo;

          return (
            <article
              key={project.id}
              style={{ animationDelay: `${i * 70}ms` }}
              className="tarjeta-entra group flex flex-col rounded-2xl overflow-hidden border border-black/5 dark:border-white/5 bg-portfolio-bg dark:bg-portfolio-darkBg shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_1.5rem_rgba(0,238,255,0.2)]"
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
                      {project.demoLabel ? <FaDownload aria-hidden="true" /> : <FaExternalLinkAlt aria-hidden="true" />}{' '}
                      {project.demoLabel || 'Ver web'}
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
    </section>
  );
}
