import Icono from './Icono'

// Una pestaña de la barra de pestañas (perfil y panel de administración)
const BotonTab = ({ icono, texto, activa, onClick }) => {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={activa}
      onClick={onClick}
      className={`py-space-md px-space-sm font-title-md text-body-md border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${activa ? 'text-primary border-primary' : 'text-on-surface-variant hover:text-on-surface border-transparent'}`}
    >
      <Icono nombre={icono} className="text-lg" /> {texto}
    </button>
  )
}

export default BotonTab
