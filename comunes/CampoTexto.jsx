import { useState } from 'react'
import Icono from './Icono'
import ErrorCampo from './ErrorCampo'

// Input con label, ícono a la izquierda y mensaje de error.
// Si es de tipo password agrega el botón para mostrar/ocultar.
const CampoTexto = ({ id, label, icono, type = 'text', requerido = false, opcional = false, error, ...props }) => {
  const [mostrar, setMostrar] = useState(false)
  const esPassword = type === 'password'

  return (
    <div>
      <label htmlFor={id} className="block font-label-sm text-label-sm text-on-surface mb-1">
        {label} {requerido && <span className="text-primary">*</span>}
        {opcional && <span className="text-on-surface-variant text-[11px] font-normal">(Opcional)</span>}
      </label>
      <div className="relative flex items-center">
        <Icono nombre={icono} className="absolute left-3 text-[18px] text-on-surface-variant" />
        <input
          id={id}
          type={esPassword && mostrar ? 'text' : type}
          aria-invalid={error ? 'true' : 'false'}
          className={`w-full bg-surface-container-low rounded-lg pl-10 ${esPassword ? 'pr-10' : 'pr-3'} py-2.5 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 shadow-sm transition-all ${error ? 'ring-2 ring-error/60 focus:ring-error/60' : 'focus:ring-secondary/30'}`}
          {...props}
        />
        {esPassword && (
          <button
            type="button"
            onClick={() => setMostrar(!mostrar)}
            aria-label={mostrar ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            className="absolute right-3 text-on-surface-variant hover:text-on-surface"
          >
            <Icono nombre={mostrar ? 'visibility_off' : 'visibility'} className="text-[18px]" />
          </button>
        )}
      </div>
      <ErrorCampo texto={error} className="mt-1" />
    </div>
  )
}

export default CampoTexto
