import Icono from './Icono'

// Bloque para cuando no hay nada que mostrar (carrito vacío, sin resultados, etc.)
const EstadoVacio = ({ icono, titulo, texto, textoBoton, onClick }) => {
  return (
    <div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-xl flex flex-col items-center text-center gap-space-sm">
      <div className="w-16 h-16 rounded-full bg-primary-fixed text-primary flex items-center justify-center">
        <Icono nombre={icono} className="text-[32px]" />
      </div>
      <h2 className="font-headline-sm text-headline-sm text-on-surface">{titulo}</h2>
      <p className="font-body-md text-body-md text-on-surface-variant max-w-md">{texto}</p>
      {textoBoton && (
        <button
          type="button"
          onClick={onClick}
          className="mt-space-sm inline-flex items-center gap-space-sm bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md px-space-lg py-2.5 rounded-lg font-bold shadow-md transition-all active:scale-[0.98]"
        >
          {textoBoton}
          <Icono nombre="arrow_forward" className="text-[18px]" />
        </button>
      )}
    </div>
  )
}

export default EstadoVacio
