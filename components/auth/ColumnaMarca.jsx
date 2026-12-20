import Icono from '../comunes/Icono'
import MascotaCarnoti from './MascotaCarnoti'
import PuntoFuerte from './PuntoFuerte'

const puntosFuertes = [
  { icono: 'verified_user', fondo: 'bg-secondary-fixed text-on-secondary-fixed', titulo: 'Plataforma 100% Verificada', texto: 'Frigoríficos y productores homologados' },
  { icono: 'severe_cold', fondo: 'bg-surface-container-highest text-primary', titulo: 'Garantía de Cadena de Frío', texto: 'Monitoreo isotérmico permanente 0°-4°C' },
  { icono: 'handshake', fondo: 'bg-tertiary-fixed text-on-tertiary-fixed', titulo: 'Venta y Compra Directa', texto: 'Sin intermediarios, maduración certificada' },
]

// Columna izquierda de la pantalla de ingreso: mascota, lema y puntos fuertes
const ColumnaMarca = () => {
  return (
    <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left lg:pt-space-md">
      <MascotaCarnoti />
      <div className="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-surface-container-low text-secondary mb-space-sm shadow-sm">
        <Icono nombre="storefront" className="text-[16px]" />
        <span className="font-label-sm text-label-sm uppercase tracking-wider">Mercado de Maestros Carniceros</span>
      </div>
      <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-secondary leading-tight mb-space-xs">
        Carnicería <span className="font-headline-md italic font-normal text-primary">en su máxima expresión</span>
      </h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mb-space-lg">
        Un punto de encuentro directo entre pasturas seleccionadas, carniceros expertos y gourmets exigentes.
      </p>
      <div className="w-full max-w-md grid grid-cols-1 gap-space-sm mb-space-lg">
        {puntosFuertes.map((punto) => (
          <PuntoFuerte key={punto.titulo} icono={punto.icono} fondo={punto.fondo} titulo={punto.titulo} texto={punto.texto} />
        ))}
      </div>
    </div>
  )
}

export default ColumnaMarca
