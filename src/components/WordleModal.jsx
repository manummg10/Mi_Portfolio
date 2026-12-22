import { useEffect } from 'react';
import PropTypes from 'prop-types';

export default function WordleModal({ 
  isOpen, 
  onClose, 
  palabraSecreta, 
  intentos, 
  intentoActual, 
  juegoTerminado, 
  resultadoMensaje, 
  setIntentos, 
  setIntentoActual, 
  setJuegoTerminado, 
  iniciarJuego 
}) {
  
  // Manejador de teclado para jugar
  useEffect(() => {
    if (!isOpen || juegoTerminado || !palabraSecreta) return;

    const manejarTeclado = (e) => {
      const tecla = e.key.toUpperCase();

      if (tecla === 'ENTER') {
        const palabraActual = intentos[intentoActual];
        if (palabraActual.length < 5) return;

        if (palabraActual === palabraSecreta) {
          setJuegoTerminado(true);
          return;
        }

        if (intentoActual === 5) {
          setJuegoTerminado(true);
          return;
        }

        setIntentoActual((prev) => prev + 1);
      }

      if (tecla === 'BACKSPACE') {
        setIntentos((prev) => {
          const copia = [...prev];
          copia[intentoActual] = copia[intentoActual].slice(0, -1);
          return copia;
        });
      }

      if (/^[A-Z]$/.test(tecla) && intentos[intentoActual].length < 5) {
        setIntentos((prev) => {
          const copia = [...prev];
          copia[intentoActual] += tecla;
          return copia;
        });
      }
    };

    window.addEventListener('keydown', manejarTeclado);
    return () => window.removeEventListener('keydown', manejarTeclado);
  }, [isOpen, intentos, intentoActual, palabraSecreta, juegoTerminado, setIntentos, setIntentoActual, setJuegoTerminado]);

  const obtenerClaseCelda = (letra, celdaIdx, filaIdx) => {
    if (filaIdx >= intentoActual) return 'bg-transparent border-portfolio-borderColor'; 

    if (palabraSecreta[celdaIdx] === letra) {
      return 'bg-[#25D366] text-white border-[#25D366]'; 
    }
    if (palabraSecreta.includes(letra)) {
      return 'bg-amber-500 text-white border-amber-500'; 
    }
    return 'bg-slate-600 text-white border-slate-600 dark:bg-slate-700'; 
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-950/85 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
      <div 
        className="w-full max-w-md bg-portfolio-bg dark:bg-[#242a36] border border-portfolio-borderColor rounded-2xl p-6 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-portfolio-text dark:text-white text-2xl hover:text-[#00eeff] transition-colors cursor-pointer"
          aria-label="Cerrar juego"
        >
          ✕
        </button>

        <h3 className="text-xl font-bold text-center mb-1 text-portfolio-text dark:text-white">
          Wordle Dev Edition ⌨️
        </h3>
        <p className="text-xs text-center text-portfolio-textMuted dark:text-portfolio-darkTextMuted mb-6">
          Adivina la palabra de 5 letras del stack técnico (Escribe y pulsa Enter)
        </p>

        <div className="flex flex-col gap-2 mb-6 max-w-[280px] mx-auto">
          {intentos.map((intento, filaIdx) => (
            <div key={filaIdx} className="grid grid-cols-5 gap-2">
              {Array(5).fill('').map((_, celdaIdx) => {
                const letra = intento[celdaIdx] || '';
                return (
                  <div
                    key={celdaIdx}
                    className={`w-12 h-12 flex items-center justify-center text-lg font-bold border-2 rounded-lg uppercase select-none transition-all duration-300 ${obtenerClaseCelda(letra, celdaIdx, filaIdx)} text-portfolio-text dark:text-white`}
                  >
                    {letra}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {juegoTerminado && (
          <div className="text-center p-4 bg-portfolio-bgSecondary dark:bg-[#191d24] rounded-xl border border-portfolio-borderColor animate-fadeIn flex flex-col items-center gap-3">
            <p className="font-bold text-sm text-portfolio-text dark:text-white">{resultadoMensaje}</p>
            <button
              onClick={iniciarJuego}
              className="px-5 py-2 bg-[#00eeff] text-[#191d24] font-bold text-xs rounded-full hover:shadow-[0_0_1rem_#00eeff] transition-all duration-300 cursor-pointer"
            >
              Jugar de nuevo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

WordleModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  palabraSecreta: PropTypes.string.isRequired,
  intentos: PropTypes.arrayOf(PropTypes.string).isRequired,
  intentoActual: PropTypes.number.isRequired,
  juegoTerminado: PropTypes.bool.isRequired,
  resultadoMensaje: PropTypes.string.isRequired,
  setIntentos: PropTypes.func.isRequired,
  setIntentoActual: PropTypes.func.isRequired,
  setJuegoTerminado: PropTypes.func.isRequired,
  iniciarJuego: PropTypes.func.isRequired,
};
