import Icono from '../comunes/Icono'

// Garantía de peso justo que se muestra debajo de la tarjeta del vendedor
const CompromisoPesoJusto = () => {
  return (
    <div className="flex items-start gap-space-md p-space-md rounded-2xl bg-tertiary-fixed/20">
      <Icono nombre="verified_user" className="text-tertiary-container text-2xl mt-0.5" />
      <div className="flex flex-col">
        <h4 className="font-label-md text-label-md text-on-surface">Compromiso Peso Justo Carnoti</h4>
        <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
          Si la pieza pesada en balanza calibrada supera el peso solicitado, <strong>no abonás la diferencia</strong>. Si llegara a pesar menos, te reembolsamos de manera instantánea el gramaje faltante.
        </p>
      </div>
    </div>
  )
}

export default CompromisoPesoJusto
