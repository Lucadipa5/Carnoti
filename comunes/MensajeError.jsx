// Error al cargar una lista (el error del slice). Si no hay error no muestra nada.
const MensajeError = ({ texto }) => {
  if (!texto) return null
  return <p className="font-body-md text-body-md text-error" role="alert">{texto}</p>
}

export default MensajeError
