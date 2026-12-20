import EstadoVacio from '../comunes/EstadoVacio'
import MensajeCargando from '../comunes/MensajeCargando'
import MensajeError from '../comunes/MensajeError'
import PedidoCard from './PedidoCard'

// Pestaña "Mis Compras Realizadas": los pedidos ya vienen con el formato de las tarjetas
const MisCompras = ({ pedidos, loading, error, onIrCatalogo, mostrarAviso }) => {
  return (
    <div className="flex flex-col gap-space-md">
      {loading && pedidos.length === 0 ? (
        <MensajeCargando texto="Cargando tus compras..." />
      ) : error ? (
        <MensajeError texto={error} />
      ) : pedidos.length === 0 ? (
        <EstadoVacio icono="receipt_long" titulo="Todavía no hiciste compras" texto="Cuando confirmes tu primer pedido lo vas a ver acá." textoBoton="Ir al catálogo" onClick={onIrCatalogo} />
      ) : (
        pedidos.map((pedido) => <PedidoCard key={pedido.id} pedido={pedido} mostrarAviso={mostrarAviso} />)
      )}
    </div>
  )
}

export default MisCompras
