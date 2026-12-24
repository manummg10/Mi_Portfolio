import {
    SiReact, SiTailwindcss, SiNodedotjs, SiDotnet, SiSpringboot,
    SiMysql, SiMariadb, SiSqlite, SiVite, SiSass, SiPwa, SiMeta,
    SiNpm, SiNetlify, SiCloudflare
} from 'react-icons/si';
import { FaJava, FaHtml5, FaCss3Alt, FaJsSquare, FaGitAlt, FaGithub } from 'react-icons/fa';
import { BiCodeAlt, BiServer, BiData, BiWrench, BiTrendingUp } from 'react-icons/bi';
import { TbBrandCSharp, TbBrandVisualStudio, TbBrandVscode, TbApi } from 'react-icons/tb';

export default function Stack() {
    const categorias = [
        {
            titulo: 'Frontend',
            IconCat: BiCodeAlt,
            tecnologias: [
                { name: 'React', Icon: SiReact, color: '#61DAFB' },
                { name: 'Vite', Icon: SiVite, color: '#646CFF' },
                { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#38BDF8' },
                { name: 'JavaScript', Icon: FaJsSquare, color: '#F7DF1E' },
                { name: 'HTML5', Icon: FaHtml5, color: '#E34F26' },
                { name: 'CSS3', Icon: FaCss3Alt, color: '#1572B6' },
                { name: 'Sass', Icon: SiSass, color: '#CC6699' },
                { name: 'PWA', Icon: SiPwa, color: '#A35BFF' },
            ]
        },
        {
            titulo: 'Backend, APIs e IA',
            IconCat: BiServer,
            tecnologias: [
                { name: 'C#', Icon: TbBrandCSharp, color: '#239120' },
                { name: '.NET', Icon: SiDotnet, color: '#8C6CF0' },
                { name: 'Node.js', Icon: SiNodedotjs, color: '#339933' },
                { name: 'FastReport', Icon: BiTrendingUp, color: '#FF5733' },
                { name: 'Java', Icon: FaJava, color: '#E76F51' },
                { name: 'Spring Boot', Icon: SiSpringboot, color: '#6DB33F' },
                { name: 'APIs REST', Icon: TbApi, color: '#00B3B3' },
                { name: 'IA (Llama)', Icon: SiMeta, color: '#0081FB' },
            ]
        },
        {
            titulo: 'Bases de Datos',
            IconCat: BiData,
            tecnologias: [
                { name: 'MySQL', Icon: SiMysql, color: '#5E9BD1' },
                { name: 'MariaDB', Icon: SiMariadb, color: '#C0765A' },
                { name: 'SQLite', Icon: SiSqlite, color: '#44A8E0' },
            ]
        },
        {
            titulo: 'Herramientas y Despliegue',
            IconCat: BiWrench,
            tecnologias: [
                { name: 'Git', Icon: FaGitAlt, color: '#F05032' },
                { name: 'GitHub', Icon: FaGithub, color: '#8B949E' },
                { name: 'Visual Studio', Icon: TbBrandVisualStudio, color: '#9B6BDF' },
                { name: 'VS Code', Icon: TbBrandVscode, color: '#2F9BF0' },
                { name: 'npm', Icon: SiNpm, color: '#CB3837' },
                { name: 'Netlify', Icon: SiNetlify, color: '#32C9BE' },
                { name: 'Cloudflare Pages', Icon: SiCloudflare, color: '#F38020' },
            ]
        }
    ];

    return (
        <section
            id="skills"
            /* RESPONSIVE & ACCESIBILIDAD: Corregido el scroll-mt para coordinarse con el Header flotante */
            className="scroll-mt-20 py-16 px-4 sm:px-[9%] bg-portfolio-bg dark:bg-portfolio-darkBg transition-colors duration-300"
        >
            {/* CABECERA PRINCIPAL CENTRADA */}
            <div className="text-center flex flex-col items-center mb-12">
                {/* Corregido: Cambiado inline-block y w-auto por w-fit */}
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 relative pb-3 w-fit text-portfolio-text dark:text-white">
                    Stack Tecnológico
                    <span className="absolute bottom-0 left-0 w-full h-[3px] bg-[#00eeff] shadow-[0_0_10px_#00eeff]"></span>
                </h2>
            </div>


            {/* CONTENEDOR DE CATEGORÍAS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto w-full">
                {categorias.map((cat) => {
                    const IconoCategoria = cat.IconCat;
                    return (
                        <div
                            key={cat.titulo}
                            className="p-5 sm:p-6 rounded-2xl bg-portfolio-bg dark:bg-[#242a36] border border-portfolio-borderColor shadow-sm transition-all duration-300 flex flex-col gap-5"
                        >
                            {/* Título de la subsección con icono */}
                            <h3 className="text-lg sm:text-xl font-bold text-portfolio-text dark:text-white border-b border-portfolio-borderColor pb-3 flex items-center gap-3">
                                <IconoCategoria className="text-xl sm:text-2xl text-[#00eeff]" />
                                {cat.titulo}
                            </h3>

                            {/* Cuadrícula de Tecnologías */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                                {cat.tecnologias.map((tech) => {
                                    const IconoTech = tech.Icon;
                                    return (
                                        <div
                                            key={tech.name}
                                            style={{ '--tech-color': tech.color }}
                                            className="flex flex-col items-center justify-center gap-2 p-3 sm:p-5 rounded-xl bg-portfolio-bgSecondary dark:bg-[#191d24] border border-portfolio-borderColor transition-all duration-300 hover:border-[var(--tech-color)] hover:shadow-[0_0_15px_var(--tech-color)] group/tech cursor-default text-center min-h-[105px] sm:min-h-[115px]"
                                        >
                                            <IconoTech
                                                className="text-3xl sm:text-4xl transition-transform duration-300 group-hover/tech:scale-110"
                                                style={{ color: tech.color }}
                                            />

                                            <span className="text-[11px] sm:text-sm font-semibold text-portfolio-text dark:text-portfolio-darkText transition-colors duration-300 group-hover/tech:text-[var(--tech-color)] break-words max-w-full">
                                                {tech.name}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
