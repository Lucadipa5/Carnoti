import Icono from './Icono'

// Botones - / + con la cantidad en el medio
const SelectorCantidad = ({ cantidad, onCambiar, minimo = 1, maximo = 99, grande = false }) => {
  const alto = grande ? 'h-12' : 'h-10'

  return (
    <div className={`flex items-center bg-surface-container-low rounded-xl border border-surface-container-high p-1 ${alto}`}>
      <button
        type="button"
        aria-label="Disminuir cantidad"
        onClick={() => onCambiar(cantidad - 1)}
        disabled={cantidad <= minimo}
        className="w-9 h-full rounded-lg hover:bg-surface-container-lowest text-on-surface flex items-center justify-center transition-colors disabled:opacity-40 disabled:hover:bg-transparent"
      >
        <Icono nombre="remove" className="text-base" />
      </button>
      <span className="w-10 text-center font-title-md text-title-md text-on-surface select-none">{cantidad}</span>
      <button
        type="button"
        aria-label="Aumentar cantidad"
        onClick={() => onCambiar(cantidad + 1)}
        disabled={cantidad >= maximo}
        className="w-9 h-full rounded-lg hover:bg-surface-container-lowest text-on-surface flex items-center justify-center transition-colors disabled:opacity-40 disabled:hover:bg-transparent"
      >
        <Icono nombre="add" className="text-base" />
      </button>
    </div>
  )
}

export default SelectorCantidad
