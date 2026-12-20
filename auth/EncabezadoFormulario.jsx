import Icono from '../comunes/Icono'

// Antetítulo con ícono, título y bajada de los formularios de login y registro
const EncabezadoFormulario = ({ icono, antetitulo, colorAntetitulo, titulo, texto }) => {
  return (
    <div className="mb-space-md">
      <div className={`inline-flex items-center gap-space-xs ${colorAntetitulo} font-label-sm text-label-sm uppercase tracking-wider mb-space-xs`}>
        <Icono nombre={icono} className="text-[15px]" />
        {antetitulo}
      </div>
      <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-secondary">{titulo}</h2>
      <p className="font-body-md text-body-md text-on-surface-variant mt-1">{texto}</p>
    </div>
  )
}

export default EncabezadoFormulario
