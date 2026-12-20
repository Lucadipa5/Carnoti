import { useState } from 'react'
import { useDispatch } from 'react-redux'
import Icono from '../comunes/Icono'
import CampoClave from './CampoClave'
import { cambiarContraseña } from '../../Redux/usuarioSlice'

// Cambio de contraseña del perfil: se abre con un botón y valida antes de mandarla al backend
const CambiarClave = ({ mostrarAviso }) => {
  const dispatch = useDispatch()
  const [cambiandoClave, setCambiandoClave] = useState(false)
  const [clave, setClave] = useState('')
  const [claveConfirm, setClaveConfirm] = useState('')
  const [errorClave, setErrorClave] = useState('')

  const cancelarClave = () => {
    setCambiandoClave(false)
    setClave('')
    setClaveConfirm('')
    setErrorClave('')
  }

  const guardarClave = () => {
    if (clave.length < 8) { setErrorClave('La contraseña debe tener al menos 8 caracteres.'); return }
    if (clave !== claveConfirm) { setErrorClave('Las contraseñas no coinciden.'); return }
    dispatch(cambiarContraseña(clave)).then((action) => {
      if (action.error) {
        mostrarAviso(action.payload, 'error')
        return
      }
      mostrarAviso('Tu contraseña fue actualizada.')
      cancelarClave()
    })
  }

  return (
    <div className="pt-space-md flex flex-col gap-space-md">
      <div className="flex flex-wrap items-center justify-between gap-space-md">
        <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1.5">
          <Icono nombre="lock" className="text-base text-primary" /> Tu contraseña se guarda encriptada en el servidor.
        </span>
        {!cambiandoClave && (
          <button type="button" onClick={() => setCambiandoClave(true)} className="px-space-md h-10 rounded-lg border border-surface-variant hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors flex items-center gap-2">
            <Icono nombre="lock_reset" className="text-base" /> Cambiar Contraseña
          </button>
        )}
      </div>

      {cambiandoClave && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md bg-surface-container-low rounded-lg p-space-md">
          <CampoClave id="nueva-clave" texto="Nueva contraseña" valor={clave} onCambiar={(valor) => { setClave(valor); setErrorClave('') }} />
          <CampoClave id="confirmar-clave" texto="Repetir contraseña" valor={claveConfirm} onCambiar={(valor) => { setClaveConfirm(valor); setErrorClave('') }} />
          {errorClave && <p className="md:col-span-2 font-label-sm text-label-sm text-error">{errorClave}</p>}
          <div className="md:col-span-2 flex items-center gap-space-sm justify-end">
            <button type="button" onClick={cancelarClave} className="px-space-md h-10 rounded-lg border border-surface-variant hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors">Cancelar</button>
            <button type="button" onClick={guardarClave} className="px-space-md h-10 rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md transition-colors flex items-center gap-2">
              <Icono nombre="save" className="text-base" /> Guardar contraseña
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default CambiarClave
