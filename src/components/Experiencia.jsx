import { useMemo } from 'react';

export default function Experiencia() {
    const experienciaData = useMemo(() => [
        // Dentro de tu archivo Experiencia.jsx, actualiza el bloque de QUATUOR SOFTWARE:
        {
            id: 'quatuor-software',
            puesto: 'Desarrollador de Software',
            empresa: 'GABINETE TÉCNICO DE PROGRAMACIÓN, S.L. (QUATUOR SOFTWARE)',
            periodo: 'Marzo 2026 - Actualidad',
            ubicacion: 'Lleida, Cataluña, España (Presencial)',
            detalles: [
                'Desarrollo y optimización de plataformas de gestión empresarial y aplicaciones web robustas integrando interfaces de usuario con React y empaquetado ultra-rápido con Vite.',
                'Diseño y despliegue de Backoffices complejos y paneles de administración privados con sistemas avanzados de autenticación, gestión de roles y control de permisos de usuario.',
                'Arquitectura y programación de aplicaciones internas de auditoría avanzada con múltiples módulos y vistas navegables para el control operativo de grandes cuentas industriales.',
                'Integración de servicios backend robustos en C# (.NET Core) y Node.js para conectar flujos masivos de datos con bases de datos relacionales en entornos de producción real.',
                'Desarrollo de módulos de analítica y reportería automatizada mediante FastReport para agilizar los flujos fiscales y de auditoría de clientes críticos del sector logístico.'
            ],
            destacado: true
        },
        {
            id: 'transicion-tech',
            puesto: 'Transición al Sector Tecnológico | Desarrollo de Software',
            empresa: 'Profesional Independiente / Formación Intensiva',
            periodo: 'Enero 2025 - Marzo 2026',
            ubicacion: 'Formación y Proyectos Prácticos',
            detalles: [
                'Desarrollo intensivo de competencias en programación orientada a objetos (Java) y diseño de bases de datos relacionales SQL.',
                'Construcción de interfaces dinámicas en el frontend aplicando estándares modernos con HTML5, CSS3 y JavaScript.',
                'Especialización complementaria en Inteligencia Artificial aplicada: Creación de asistentes virtuales, diseño de prompts avanzados y automatización de procesos empresariales eficientes.'
            ],
            destacado: false
        },
        {
            id: 'jefe-sala',
            puesto: 'Jefe de Sala y Barista',
            empresa: 'INICIATIVAS DE ADQUISICIÓN ONSITE S.L.L.(Cafeteria LA VENIA)',
            periodo: 'Mayo 2014 - Enero 2025 (10 años 8 meses)',
            ubicacion: 'El Ejido, Almería, España',
            detalles: [
                'Liderazgo y coordinación directa de un equipo de 8 personas, garantizando la eficiencia operativa bajo entornos de alta presión y optimizando los procesos diarios (competencias directamente aplicables a la gestión de proyectos de desarrollo).',
                'Implementación de mejoras en flujos de trabajo que incrementaron la tasa de satisfacción del cliente en un +40%, demostrando un fuerte enfoque en la calidad de entrega y resultados.',
                'Resolución ágil de incidencias críticas en vivo y gestión de atención al público, desarrollando una alta capacidad analítica transferible al desarrollo colaborativo de software.'
            ],
            destacado: false
        },
        {
            id: 'diseno-freelance',
            puesto: 'Diseñador Gráfico de Logos Freelance',
            empresa: 'Moraira. Art',
            periodo: 'Enero 2020 - Julio 2021',
            ubicacion: 'El Ejido, Almería, España',
            detalles: [
                'Gestión completa de más de 15 proyectos independientes de identidad visual desde la toma de requerimientos del cliente hasta el despliegue final.',
                'Manejo profesional de herramientas de la suite de Adobe (Illustrator, Photoshop, After Effects) para el diseño de interfaces creativas y maquetación limpia en el frontend.',
                'Especialización en el análisis de necesidades del usuario y atención al detalle, garantizando aplicaciones de software centradas totalmente en el usuario (UI/UX).'
            ],
            destacado: false
        }
    ], []);

    return (
        <section
            id="experience"
            className="scroll-mt-20 px-4 sm:px-[9%] py-16 bg-portfolio-bgSecondary dark:bg-portfolio-darkBgSecondary text-portfolio-text dark:text-portfolio-darkText transition-colors duration-300"
        >
            {/* Título de la sección */}
            <div className="text-center flex flex-col items-center mb-12">
                {/* Corregido: Se eliminan inline-block y w-auto, y se añade w-fit */}
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 relative pb-3 w-fit text-portfolio-text dark:text-white">
                    Experiencia <span className="text-[#00eeff]">Laboral</span>
                    <span className="absolute bottom-0 left-0 w-full h-[3px] bg-[#00eeff] shadow-[0_0_10px_#00eeff]"></span>
                </h2>
            </div>

            {/* Listado en Stack Vertical */}
            <div className="max-w-4xl mx-auto w-full flex flex-col gap-6">
                {experienciaData.map((exp) => (
                    <div
                        key={exp.id}
                        className={`p-6 sm:p-8 rounded-2xl bg-portfolio-bg dark:bg-[#242a36] border transition-all duration-300 flex flex-col gap-4 hover:shadow-[0_0_1.5rem_rgba(0,238,255,0.15)] ${exp.destacado
                            ? 'border-[#00eeff]/40 shadow-[0_0_15px_rgba(0,238,255,0.05)]'
                            : 'border-portfolio-borderColor shadow-sm opacity-90 hover:opacity-100'
                            }`}
                    >
                        {/* Cabecera de la Tarjeta */}
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 border-b border-portfolio-borderColor pb-4">
                            <div>
                                <h3 className="text-xl font-bold text-portfolio-text dark:text-white">
                                    {exp.puesto}
                                </h3>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-1">
                                    <span className={`text-base font-semibold ${exp.destacado ? 'text-[#00eeff] drop-shadow-[0_0_5px_rgba(0,238,255,0.2)]' : 'text-portfolio-textMuted dark:text-portfolio-darkTextMuted'}`}>
                                        {exp.empresa}
                                    </span>
                                    <span className="hidden sm:inline text-portfolio-borderColor">|</span>
                                    <span className="text-xs text-portfolio-textMuted/80 dark:text-portfolio-darkTextMuted/70 italic">
                                        {exp.ubicacion}
                                    </span>
                                </div>
                            </div>
                            <span className="text-xs sm:text-sm font-bold text-portfolio-textMuted dark:text-portfolio-darkTextMuted bg-portfolio-bgSecondary dark:bg-[#191d24] px-3 py-1 rounded-full border border-portfolio-borderColor self-start md:self-center shrink-0">
                                {exp.periodo}
                            </span>
                        </div>

                        {/* Detalles / Logros en Viñetas */}
                        <ul className="flex flex-col gap-3 text-sm sm:text-base text-portfolio-textMuted dark:text-portfolio-darkTextMuted leading-relaxed pl-2">
                            {exp.detalles.map((detalle, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <span className="text-[#00eeff] mt-1.5 flex-shrink-0 text-xs">⚡</span>
                                    <p>{detalle}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}
