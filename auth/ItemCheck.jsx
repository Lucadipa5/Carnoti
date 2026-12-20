import Icono from '../comunes/Icono'

// Texto corto con un tilde adelante (beneficios del registro)
const ItemCheck = ({ texto }) => {
  return (
    <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-on-surface-variant">
      <Icono nombre="check_circle" className="text-[16px] text-primary" />
      {texto}
    </div>
  )
}

export default ItemCheck
