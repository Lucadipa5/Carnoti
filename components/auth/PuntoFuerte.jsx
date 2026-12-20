import Icono from '../comunes/Icono'

// Un punto fuerte de la plataforma con su ícono (columna de marca del login)
const PuntoFuerte = ({ icono, fondo, titulo, texto }) => {
  return (
    <div className="flex items-center gap-space-sm p-space-sm rounded-lg bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
      <div className={`w-9 h-9 rounded-full ${fondo} flex items-center justify-center flex-shrink-0`}>
        <Icono nombre={icono} className="text-[18px]" />
      </div>
      <div className="flex flex-col text-left">
        <span className="font-label-md text-label-md text-on-surface">{titulo}</span>
        <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">{texto}</span>
      </div>
    </div>
  )
}

export default PuntoFuerte
