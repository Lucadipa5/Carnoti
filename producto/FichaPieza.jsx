import Icono from '../comunes/Icono'
import { formatearPeso } from '../../utils/formato'

// Stock disponible y peso exacto de la pieza
const FichaPieza = ({ stock, peso }) => {
  return (
    <div className="flex flex-col gap-space-sm p-space-md bg-surface-container-low rounded-xl border border-surface-container">
      <div className="flex items-center justify-between flex-wrap gap-1">
        <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Especificación de la Pieza</span>
        <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
          <Icono nombre="check_circle" className="text-xs" />
          En stock: {stock} piezas disponibles
        </span>
      </div>
      <div className="flex items-baseline justify-between mt-1 flex-wrap gap-2">
        <div className="flex flex-col">
          <span className="font-label-sm text-xs text-on-surface-variant">Peso exacto garantizado</span>
          <span className="font-headline-md text-headline-md text-secondary font-bold">
            {peso.toLocaleString('es-AR')}g <span className="text-body-md font-normal text-on-surface-variant">({formatearPeso(peso)} aprox.)</span>
          </span>
        </div>
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
          <Icono nombre="scale" className="text-xs" />
          Corte Único en Balanza
        </span>
      </div>
    </div>
  )
}

export default FichaPieza
