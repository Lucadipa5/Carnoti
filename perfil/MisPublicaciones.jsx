import EstadoVacio from '../comunes/EstadoVacio'
import MensajeCargando from '../comunes/MensajeCargando'
import MensajeError from '../comunes/MensajeError'
import GrillaProductos from '../producto/GrillaProductos'

// Pestaña "Mis Publicaciones": cada tarjeta abre el editor de esa publicación
const MisPublicaciones = ({ productos, loading, error, onPublicar }) => {
  return (
    <div className="flex flex-col gap-space-md">
      {loading && productos.length === 0 ? (
        <MensajeCargando texto="Cargando tus publicaciones..." />
      ) : error ? (
        <MensajeError texto={error} />
      ) : productos.length === 0 ? (
        <EstadoVacio icono="storefront" titulo="Todavía no publicaste cortes" texto="Cuando publiques un corte lo vas a ver acá, en tu panel de vendedor." textoBoton="Publicar un corte" onClick={onPublicar} />
      ) : (
        <GrillaProductos productos={productos} editar />
      )}
    </div>
  )
}

export default MisPublicaciones
