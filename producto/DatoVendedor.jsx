import Icono from '../comunes/Icono'

// Dato chico de la tarjeta del vendedor (vendedor, categoría, control sanitario)
const DatoVendedor = ({ icono, color, titulo, texto }) => {
  return (
    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-surface-container-low">
      <Icono nombre={icono} className={`${color} text-xl`} />
      <div className="flex flex-col">
        <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-wider">{titulo}</span>
        <span className="font-label-md text-label-md text-on-surface">{texto}</span>
      </div>
    </div>
  )
}

export default DatoVendedor
