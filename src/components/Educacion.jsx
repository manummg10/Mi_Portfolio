import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

function Educacion() {
  const [visibleCerts, setVisibleCerts] = useState({});
  const [animar, setAnimar] = useState(false);
  const seccionRef = useRef(null);

  const educationData = [
    {
      id: 'dam',
      date: '2024 . 2026',
      title: 'MEDAC, Instituto oficial de Formación Profesional',
      desc: 'Grado Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)',
      img: 'img/Titulo Dam.png',
      alt: 'Grado Superior (DAM)'
    },
    {
      id: 'hotr',
      date: '2023 . 2024',
      title: 'Instituto Andaluz de Cualificaciones Profesionales (IACP)',
      desc: 'CERTIFICADO PROFESIONAL de Servicios de Restaurante (HOTR0608)',
      img: 'img/certificado de profesionalidad.jpg',
      alt: 'CERTIFICADO PROFESIONAL de Servicios de Restaurante (HOTR0608)'
    },
    {
      id: 'uned',
      date: '2022 . 2023',
      title: 'Universidad Nacional de Educación a Distancia (UNED)',
      desc: 'Acceso a la universidad para mayores de 25 años',
      img: 'img/acceso a la universidad.jpg',
      alt: 'Acceso universidad'
    },
    {
      id: 'eso',
      date: '2014 . 2015',
      title: 'Instituto de Educación Secundaria (IES) Murgi',
      desc: 'Título de graduado en educación secundaria obligatoria',
      img: 'img/graduado de la eso.jpg',
      alt: 'Certificado ESO'
    }
  ];

  useEffect(() => {
    const el = seccionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimar(true);
        }
      },
      { threshold: 0.15 } // Un umbral ligeramente menor asegura que la animación inicie fluidamente en móviles cortos
    );

    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  const toggleCertificado = (id) => {
    setVisibleCerts((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section
      id="education"
      ref={seccionRef}
      /* RESPONSIVE & ACCESIBILIDAD: Corregido el scroll-mt para coordinarse con tu Header fijo */
      className="scroll-mt-20 px-4 sm:px-[9%] py-16 bg-portfolio-bg dark:bg-portfolio-darkBg text-portfolio-text dark:text-portfolio-darkText transition-colors duration-300 relative overflow-hidden"
    >
      {/* Título con línea de neón */}
      <div className="flex flex-col items-center mb-12">
        {/* Corregido: Añadido relative, pb-3, w-fit y eliminado flex/gap-2 que estiraban el contenedor */}
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-portfolio-text dark:text-white relative pb-3 w-fit">
          Educación
          {/* La línea ahora está dentro, es absolute, mide w-full (el 100% de la palabra) y mantiene tu brillo */}
          <span className="absolute bottom-0 left-0 w-full h-[3px] bg-[#00eeff] rounded-full shadow-[0_0_12px_#00eeff]"></span>
        </h2>
      </div>


      {/* Contenedor de la línea de tiempo */}
      <div className="max-w-4xl mx-auto relative border-l-2 border-[#00eeff]/30 md:border-l-0">

        {/* Línea central animada (Escritorio) */}
        <div
          className={`hidden md:block absolute top-4 bottom-4 left-1/2 w-[2px] bg-[#00eeff] -translate-x-1/2 z-0 shadow-[0_0_8px_#00eeff] transition-all duration-[1500ms] ease-out ${animar ? 'h-[calc(100%-2rem)] opacity-100' : 'h-0 opacity-0'
            }`}
        />

        {educationData.map((item, index) => {
          const isEven = index % 2 === 0;
          const isVisible = !!visibleCerts[item.id];

          return (
            <div
              key={item.id}
              className={`mb-12 relative flex flex-col md:grid md:grid-cols-[1fr_auto_1fr] items-start pl-6 md:pl-0 transition-all duration-1000 ease-out transform ${animar ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Columna Izquierda (Escritorio - Tarjetas Impares) */}
              <div className="hidden md:block w-full">
                {!isEven && (
                  <div className="pr-12 text-right">
                    <span className="text-sm font-bold text-[#00eeff] mb-2 block drop-shadow-[0_0_5px_rgba(0,238,255,0.3)]">{item.date}</span>
                    <CardBox item={item} isVisible={isVisible} toggleCertificado={toggleCertificado} textAlignment="md:text-right" />
                  </div>
                )}
              </div>

              {/* Columna Central: El Punto */}
              <div className="absolute left-[-9px] top-2 md:relative md:left-auto md:top-auto md:flex md:items-center md:justify-center z-10 md:w-10 md:h-10 md:mt-2">
                <div className={`w-4 h-4 bg-[#191d24] border-2 border-[#00eeff] rounded-full shadow-[0_0_10px_#00eeff] transition-all duration-500 ${animar ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 200 + 100}ms` }}
                />
              </div>

              {/* Columna Derecha (Móvil muestra todo, Escritorio solo Pares) */}
              <div className="w-full md:pl-12 text-left">
                {isEven ? (
                  <>
                    <span className="text-sm font-bold text-[#00eeff] mb-2 block drop-shadow-[0_0_5px_rgba(0,238,255,0.3)]">{item.date}</span>
                    <CardBox item={item} isVisible={isVisible} toggleCertificado={toggleCertificado} textAlignment="text-left" />
                  </>
                ) : (
                  <div className="block md:hidden">
                    <span className="text-sm font-bold text-[#00eeff] mb-2 block drop-shadow-[0_0_5px_rgba(0,238,255,0.3)]">{item.date}</span>
                    <CardBox item={item} isVisible={isVisible} toggleCertificado={toggleCertificado} textAlignment="text-left" />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// Subcomponente con PropTypes declarados para evitar errores de compilación
function CardBox({ item, isVisible, toggleCertificado, textAlignment }) {
  return (
    <div className={`w-full p-5 sm:p-6 bg-portfolio-bgSecondary dark:bg-portfolio-darkBgSecondary border border-black/5 dark:border-white/5 rounded-2xl shadow-sm hover:shadow-[0_0_1.5rem_rgba(0,238,255,0.15)] transition-all duration-300 ${textAlignment}`}>
      <h3 className="text-base sm:text-lg font-bold mb-2 text-portfolio-text dark:text-white">
        {item.title}
      </h3>
      <p className="text-xs sm:text-sm text-portfolio-textMuted dark:text-portfolio-darkTextMuted mb-4 leading-relaxed">
        {item.desc}
      </p>

      <button
        onClick={() => toggleCertificado(item.id)}
        className="px-4 py-1.5 bg-[#00eeff] text-[#191d24] font-bold text-xs rounded-full hover:shadow-[0_0_1rem_#00eeff] transition-all duration-300 transform active:scale-95 cursor-pointer"
      >
        {isVisible ? 'Ocultar certificado' : 'Ver certificado'}
      </button>

      {/* Ajustado el max-h a 380px para acelerar la animación de cierre y evitar el lag visual */}
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isVisible ? 'max-h-[380px] mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
        <img
          src={item.img}
          alt={item.alt}
          className="max-w-full h-auto max-h-[320px] object-contain rounded-xl border border-black/10 dark:border-white/10 mx-auto"
        />
      </div>
    </div>
  );
}

// Validación estricta exigida por React/ESLint
CardBox.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    desc: PropTypes.string.isRequired,
    img: PropTypes.string.isRequired,
    alt: PropTypes.string.isRequired,
  }).isRequired,
  isVisible: PropTypes.bool.isRequired,
  toggleCertificado: PropTypes.func.isRequired,
  textAlignment: PropTypes.string.isRequired,
};

export default Educacion;
