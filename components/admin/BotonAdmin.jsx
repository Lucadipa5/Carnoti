import Icono from '../comunes/Icono'

// Botón chico del panel de administración. "color" trae las clases de color de cada acción.
const BotonAdmin = ({ icono, texto, color, ...props }) => {
  return (
    <button
      type="button"
      className={`h-9 px-space-md rounded-lg font-label-md text-label-md transition-colors flex items-center gap-1.5 shrink-0 disabled:opacity-40 ${color}`}
      {...props}
    >
      <Icono nombre={icono} className="text-lg" />
      {texto}
    </button>
  )
}

export default BotonAdmin
