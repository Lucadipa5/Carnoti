import Icono from '../comunes/Icono'

// Descripción que escribió el vendedor
const DescripcionCorte = ({ texto }) => {
  return (
    <div className="flex flex-col gap-1.5">
      <h4 className="font-title-md text-title-md text-secondary flex items-center gap-1.5">
        <Icono nombre="description" className="text-primary text-base" />
        Descripción del Corte
      </h4>
      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">{texto}</p>
    </div>
  )
}

export default DescripcionCorte
