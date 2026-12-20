import Icono from '../comunes/Icono'

// Pie de la tarjeta del pedido: garantía de frío, ver factura y volver a comprar
const AccionesPedido = ({ hayFactura, verFactura, onVerFactura, onVolverAComprar }) => {
  return (
    <div className="bg-surface-container-low px-space-md lg:px-space-lg py-space-sm border-t border-surface-variant flex flex-col sm:flex-row items-center justify-between gap-space-sm">
      <span className="text-on-surface-variant font-label-md text-label-md flex items-center gap-1.5">
        <Icono nombre="verified" className="text-base text-emerald-600" />
        Garantía de frío SENASA 0° - 2°C
      </span>
      <div className="flex items-center gap-space-sm w-full sm:w-auto">
        <button
          type="button"
          onClick={onVerFactura}
          disabled={!hayFactura}
          className="flex-1 sm:flex-initial h-10 px-space-md rounded-lg bg-surface-container-lowest border border-surface-variant hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors flex items-center justify-center gap-1.5 disabled:opacity-40"
        >
          <Icono nombre="description" className="text-base" /> {verFactura ? 'Ocultar Factura' : 'Ver Factura'}
        </button>
        <button
          type="button"
          onClick={onVolverAComprar}
          className="flex-1 sm:flex-initial h-10 px-space-lg rounded-lg bg-primary-container hover:bg-primary text-on-primary-container font-title-md text-body-md transition-all flex items-center justify-center gap-2 shadow-sm"
        >
          <Icono nombre="replay" className="text-base" /> Volver a Comprar
        </button>
      </div>
    </div>
  )
}

export default AccionesPedido
