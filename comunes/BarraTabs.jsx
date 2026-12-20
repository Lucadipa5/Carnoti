import BotonTab from './BotonTab'

// Barra de pestañas. "tabs" es una lista de { id, texto, icono }; la vista guarda cuál está activa.
const BarraTabs = ({ tabs, activa, onCambiar }) => {
  return (
    <div className="border-b border-surface-variant flex items-center gap-space-md overflow-x-auto bg-surface-container-lowest px-space-md rounded-t-xl" role="tablist">
      {tabs.map((tab) => (
        <BotonTab key={tab.id} icono={tab.icono} texto={tab.texto} activa={activa === tab.id} onClick={() => onCambiar(tab.id)} />
      ))}
    </div>
  )
}

export default BarraTabs
