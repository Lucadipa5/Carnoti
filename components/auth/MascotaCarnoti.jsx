import Icono from '../comunes/Icono'
import imagenes from '../../data/imagenes'

// Mascota de la marca en un círculo, con el sello "Tradición 1928"
const MascotaCarnoti = () => {
  return (
    <div className="relative group mb-space-md">
      <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-primary to-secondary opacity-30 group-hover:opacity-60 transition duration-500 blur-sm" />
      <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden shadow-2xl bg-surface-container-lowest p-1.5 flex items-center justify-center">
        <img src={imagenes.mascota} alt="Mascota de Carnoti" className="w-full h-full object-contain rounded-full" />
      </div>
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-secondary text-on-secondary px-space-sm py-space-xs rounded-full shadow-md flex items-center gap-space-xs">
        <Icono nombre="verified" className="text-[16px] text-tertiary-fixed" />
        <span className="font-label-sm text-label-sm uppercase tracking-wider">Tradición 1928</span>
      </div>
    </div>
  )
}

export default MascotaCarnoti
