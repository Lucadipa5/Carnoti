import { useEffect } from 'react'
import Icono from './Icono'

// Mensaje flotante temporal (reemplaza a alert). Se cierra solo a los 3 segundos.
// Cada vista lo recibe de useAviso: { aviso, onCerrar }.
const Aviso = ({ aviso, onCerrar }) => {
  useEffect(() => {
    if (!aviso) return
    const timer = setTimeout(onCerrar, 3000)
    return () => clearTimeout(timer)
  }, [aviso, onCerrar])

  if (!aviso) return null

  const esError = aviso.tipo === 'error'

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-2rem)] max-w-md" role="status">
      <div className={`flex items-center gap-space-sm px-space-md py-3 rounded-xl shadow-xl text-white ${esError ? 'bg-primary' : 'bg-inverse-surface'}`}>
        <Icono nombre={esError ? 'error' : 'check_circle'} className={esError ? 'text-white' : 'text-emerald-400'} relleno />
        <span className="font-label-md text-label-md flex-1">{aviso.mensaje}</span>
        <button type="button" onClick={onCerrar} aria-label="Cerrar aviso" className="opacity-70 hover:opacity-100">
          <Icono nombre="close" className="text-lg" />
        </button>
      </div>
    </div>
  )
}

export default Aviso
