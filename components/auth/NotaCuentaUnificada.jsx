import Icono from '../comunes/Icono'

// Aclaración del registro: una misma cuenta sirve para comprar y para vender
const NotaCuentaUnificada = () => {
  return (
    <div className="p-space-sm rounded-lg bg-surface-container-high/60 flex items-start gap-space-xs">
      <Icono nombre="info" className="text-[18px] text-tertiary flex-shrink-0 mt-0.5" />
      <p className="font-body-md text-body-md text-on-surface-variant">
        <span className="font-bold text-on-surface">Cuenta unificada:</span> Comprá cortes y publicá tus lotes como vendedor artesanal verificado.
      </p>
    </div>
  )
}

export default NotaCuentaUnificada
