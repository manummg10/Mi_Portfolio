import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsappFlotante() {
  // CONFIGURACIÓN DE TU TELÉFONO Y MENSAJE
  const telefono = "34622516186"; // El número con el prefijo de España (34)
  const mensajePredeterminado = "¡Hola Manu! Me pongo en contacto contigo a través de tu portafolio web.";

  // CORRECCIÓN: Se añade el '/' y el '$' para renderizar bien la variable
  const urlWhatsapp = `https://wa.me/${telefono}?text=${encodeURIComponent(mensajePredeterminado)}`;


  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center justify-center group">
      
      {/* EFECTO DE PULSO RADIANTE */}
      <span className="absolute inline-flex h-14 w-14 rounded-full bg-[#25D366]/40 animate-ping opacity-75 pointer-events-none shadow-[0_0_15px_#25D366]"></span>
      
      {/* TEXTO FLOTANTE DE AYUDA */}
      <span className="absolute right-16 bg-[#191d24] dark:bg-[#242a36] text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl border border-portfolio-borderColor opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap translate-x-2 group-hover:translate-x-0">
        ¿Hablamos por WhatsApp? 💬
      </span>

      {/* EL BOTÓN PRINCIPAL */}
      <a
        href={urlWhatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-[0_0_0.5rem_rgba(37,211,102,0.5)] hover:shadow-[0_0_2rem_#25D366] transition-all duration-300 transform hover:scale-110 active:scale-95 cursor-pointer"
        aria-label="Contactar por WhatsApp"
      >
        <FaWhatsapp size={28} />
      </a>
      
    </div>
  );
}
