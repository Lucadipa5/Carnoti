// Columna angosta y centrada para las pantallas de un solo mensaje
// (cargando, "ingresá a tu cuenta", "no encontramos este corte"...)
const ContenedorCentrado = ({ children }) => {
  return <div className="max-w-3xl mx-auto px-margin py-space-xl">{children}</div>
}

export default ContenedorCentrado
