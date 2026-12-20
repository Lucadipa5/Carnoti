import Icono from '../comunes/Icono'

// Reemplaza a los botones de compra cuando el corte es del propio usuario
const AvisoCortePropio = ({ onEditar }) => {
  return (
    <div className="p-space-md bg-surface-container-low rounded-xl flex items-start gap-space-sm">
      <Icono nombre="storefront" className="text-secondary text-xl mt-0.5" />
      <div className="flex flex-col gap-1">
        <span className="font-label-md text-label-md text-on-surface">Este corte lo publicaste vos</span>
        <span className="font-body-md text-body-md text-on-surface-variant">No podés comprar tus propias publicaciones, pero podés editarla o pausarla.</span>
        <button type="button" onClick={onEditar} className="self-start mt-1 font-label-md text-label-md text-secondary hover:text-on-secondary-container transition-colors">
          Editar publicación
        </button>
      </div>
    </div>
  )
}

export default AvisoCortePropio
