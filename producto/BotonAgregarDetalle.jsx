import Icono from '../comunes/Icono'
import { formatearPrecio } from '../../utils/formato'

// Botón grande "Añadir" del detalle. Después de agregar muestra "¡Agregado al Carrito!" un momento.
const BotonAgregarDetalle = ({ sinStock, agregado, total, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={sinStock}
      className={`flex-1 h-12 px-space-md rounded-xl font-title-md text-title-md flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-[0.98] text-on-primary-container disabled:bg-surface-container-highest disabled:text-on-surface-variant disabled:shadow-none ${agregado ? 'bg-emerald-700' : 'bg-primary-container hover:bg-primary'}`}
    >
      <Icono nombre={agregado ? 'check_circle' : 'shopping_cart_checkout'} className="text-xl" />
      <span className="text-[15px] sm:text-title-md">
        {sinStock ? 'Sin stock' : agregado ? '¡Agregado al Carrito!' : `Añadir • ${formatearPrecio(total)}`}
      </span>
    </button>
  )
}

export default BotonAgregarDetalle
