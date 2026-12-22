import { useState, useEffect } from 'react';

export default function Certificaciones() {
  const [activeModalImg, setActiveModalImg] = useState(null);

  const cursosData = [
    
    {
      id: 'accenture-ti',
      titulo: 'Certificación Integral en Programación, Java y TI',
      entidad: 'Accenture (88h)',
      desc: 'Formación estructurada desde fundamentos de lógica y desarrollo orientado a objetos con ecosistema Java.',
      img: '/img/20 cursos.jpg',
      link: null
    },
    {
      id: 'openwebinars-react',
      titulo: 'React (Fundamentos, Conceptos Avanzados y Performance)',
      entidad: 'OpenWebinars',
      desc: 'Estudio de la arquitectura basada en componentes, hooks globales, optimizaciones del Virtual DOM y renderizado.',
      img: '/img/Fundamentos React.jpg',
      link: 'https://openwebinars.net/@gV6zDKGV/'
    },
    {
      id: 'microsoft-azure-ai',
      titulo: 'Microsoft Certified: Azure AI Fundamentals',
      entidad: 'Microsoft (Credly)',
      desc: 'Demostración de conocimientos en cargas de trabajo de IA común y servicios e implementaciones de Azure cloud.',
      img: '/img/Azure.jpg',
      link: 'https://www.credly.com/users/manuel-moraira-garcia'
    },
    {
      id: 'mainjobs-ia',
      titulo: 'Revoluciona tu Trabajo con IA',
      entidad: 'MainJobs (150 horas)',
      desc: 'Uso de inteligencia artificial aplicada, automatización de tareas de oficina complejos y prompts avanzados.',
      img: '/img/MainJobs.jpg',
      link: null
    },
    {
      id: 'coursera-ciber',
      titulo: 'Certificado de Ciberseguridad de Google',
      entidad: 'Coursera (Google)',
      desc: 'Identificación de vulnerabilidades informáticas, redes defensivas, herramientas SIEM y modelado de ciberamenazas.',
      img: '/img/imagen ciberseguridad.jpg',
      link: 'https://www.credly.com/users/manuel-moraira-garcia'
    },
    {
      id: 'accenture-gcloud-ciber',
      titulo: '2ª Edición Ciberseguridad Google Cloud',
      entidad: 'Accenture, Google Cloud & ManpowerGroup (280h)',
      desc: 'Formación avanzada en despliegues e infraestructuras de seguridad dedicadas a entornos en la nube.',
      img: '/img/2ª Edición Ciberseguridad Google Cloud.png',
      link: null
    },
    {
      id: 'openwebinars-odoo',
      titulo: 'Curso de Odoo',
      entidad: 'OpenWebinars',
      desc: 'Introducción práctica a la configuración y customización de módulos en uno de los ERP de código abierto más demandados.',
      img: '/img/Curso de Odoo.jpg',
      link: null
    }
  ];

  // Control del scroll y del cierre mediante teclado (Escape)
  useEffect(() => {
    const manejarTeclaEscape = (evento) => {
      if (evento.key === 'Escape') setActiveModalImg(null);
    };

    if (activeModalImg) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', manejarTeclaEscape);
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', manejarTeclaEscape);
    };
  }, [activeModalImg]);

  return (
    <section
      id="certifi"
      /* RESPONSIVE & ACCESIBILIDAD: Corregido scroll-mt y padding adaptable en móvil */
      className="scroll-mt-20 py-16 px-4 sm:px-[9%] bg-portfolio-bg dark:bg-portfolio-darkBg text-portfolio-text dark:text-portfolio-darkText transition-colors duration-300"
    >
      {/* Corregido: Enuelto en un contenedor flex centrado con margen inferior */}
      <div className="flex flex-col items-center mb-12">
        {/* Corregido: Añadido relative, pb-3 y w-fit para que la caja mida solo lo que ocupa el texto */}
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-portfolio-text dark:text-white relative pb-3 w-fit">
          Cursos y <span className="text-[#00eeff]">Certificaciones</span>
          {/* Añadida la línea de neón cian que se acopla milimétricamente al ancho de la frase */}
          <span className="absolute bottom-0 left-0 w-full h-[3px] bg-[#00eeff] rounded-full shadow-[0_0_12px_#00eeff]"></span>
        </h2>
      </div>


      {/* Grid Responsivo */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cursosData.map((curso) => (
          <div
            key={curso.id}
            className="p-6 bg-portfolio-bgSecondary dark:bg-portfolio-darkBgSecondary rounded-xl shadow-md border border-black/5 dark:border-white/5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_1.5rem_rgba(0,238,255,0.1)]"
          >
            <div className="flex-1 flex flex-col">
              <h3 className="text-lg font-bold leading-snug text-portfolio-text dark:text-portfolio-darkText">
                {curso.titulo}
              </h3>
              <span className="text-xs font-semibold text-[#00eeff] block mt-1 mb-3">
                {curso.entidad}
              </span>
              {curso.desc && (
                <p className="text-sm text-portfolio-textMuted dark:text-portfolio-darkTextMuted mb-4 transition-colors duration-300">
                  {curso.desc}
                </p>
              )}
            </div>

            <div className="mt-4 pt-2 border-t border-black/5 dark:border-white/5">
              {curso.link ? (
                <a
                  href={curso.link}
                  target="_blank"
                  rel="noreferrer"
                  className="block overflow-hidden rounded-lg group"
                >
                  <img
                    src={curso.img}
                    alt={curso.titulo}
                    className="w-full h-40 object-cover rounded-lg border border-black/10 dark:border-white/10 group-hover:scale-105 transition-transform duration-300"
                  />
                </a>
              ) : (
                <button
                  onClick={() => setActiveModalImg(curso.img)}
                  className="w-full overflow-hidden rounded-lg group block text-left focus:outline-none focus:ring-2 focus:ring-[#00eeff] focus:ring-offset-2 dark:focus:ring-offset-[#191d24]"
                  aria-label={`Ampliar imagen del certificado de ${curso.titulo}`}
                >
                  <img
                    src={curso.img}
                    alt={curso.titulo}
                    className="w-full h-40 object-cover rounded-lg border border-black/10 dark:border-white/10 cursor-zoom-in group-hover:opacity-90 group-hover:scale-102 transition-all duration-300"
                  />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal de Imagen Ampliada Accesible */}
      {activeModalImg && (
        <div
          className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 backdrop-blur-sm cursor-zoom-out animate-fadeIn"
          onClick={() => setActiveModalImg(null)}
        >
          <div className="relative max-w-4xl max-h-[85vh] cursor-default" onClick={(e) => e.stopPropagation()}>
            <button
              className="absolute -top-12 right-0 md:-right-12 text-white hover:text-[#00eeff] text-3xl transition-colors cursor-pointer focus:outline-none"
              onClick={() => setActiveModalImg(null)}
              aria-label="Cerrar modal"
            >
              <i className="bx bx-x"></i>
            </button>
            <img
              src={activeModalImg}
              alt="Certificado ampliado"
              className="rounded-lg object-contain max-h-[85vh] mx-auto shadow-2xl border border-white/10"
            />
          </div>
        </div>
      )}
    </section>
  );
}
