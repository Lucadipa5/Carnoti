import Icono from '../comunes/Icono'

// Una de las dos opciones del selector "Registrarse / Iniciar Sesión"
const BotonModo = ({ icono, texto, activo, onClick }) => {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={activo}
      onClick={onClick}
      className={`w-1/2 py-2.5 rounded-md font-label-md text-label-md transition-all flex items-center justify-center gap-space-xs ${activo ? 'bg-primary text-on-primary shadow-sm font-bold' : 'text-on-surface-variant hover:text-on-surface font-semibold'}`}
    >
      <Icono nombre={icono} className="text-[18px]" />
      {texto}
    </button>
  )
}

export default BotonModo
