import Icono from '../comunes/Icono'
import InsigniaStock from './InsigniaStock'

// Insignias, nombre del corte y cadena de frío (arriba de la columna de compra)
const EncabezadoDetalle = ({ nombre, sinStock }) => {
  return (
    <>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
          Corte Premium Seleccionado
        </div>
        <InsigniaStock sinStock={sinStock} />
      </div>

      <div>
        <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-secondary-container leading-tight tracking-tight">{nombre}</h1>
      </div>

      <div className="flex items-center gap-space-md pb-space-sm border-b border-surface-container flex-wrap">
        <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
          <Icono nombre="ac_unit" className="text-sm text-emerald-700" />
          Cadena de Frío 0°C a 2°C
        </span>
      </div>
    </>
  )
}

export default EncabezadoDetalle
