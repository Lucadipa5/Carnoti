import Icono from '../comunes/Icono'
import SelectorCantidad from '../comunes/SelectorCantidad'
import BotonAgregarDetalle from './BotonAgregarDetalle'

// Cantidad, "Añadir" y "Comprar ahora" del detalle del corte
const AccionesCompra = ({ cantidad, onCambiarCantidad, stock, agregado, total, onAgregar, onComprarAhora }) => {
  const sinStock = stock === 0

  return (
    <div className="flex flex-col gap-space-sm pt-space-xs">
      <div className="flex items-center gap-space-sm">
        <SelectorCantidad cantidad={cantidad} onCambiar={onCambiarCantidad} maximo={Math.max(stock, 1)} grande />
        <BotonAgregarDetalle sinStock={sinStock} agregado={agregado} total={total} onClick={onAgregar} />
      </div>
      <button
        type="button"
        onClick={onComprarAhora}
        disabled={sinStock}
        className="w-full h-11 px-space-md border-2 border-secondary hover:bg-secondary-fixed/30 text-secondary rounded-xl font-label-md text-label-md flex items-center justify-center gap-2 transition-colors disabled:opacity-40"
      >
        <Icono nombre="local_shipping" className="text-lg" />
        Comprar Ahora con Despacho Refrigerado Express
      </button>
    </div>
  )
}

export default AccionesCompra
