import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import CabeceraPedido from './CabeceraPedido'
import DatosEntregaPedido from './DatosEntregaPedido'
import LineaPedido from './LineaPedido'
import AccionesPedido from './AccionesPedido'
import DetalleFactura from './DetalleFactura'
import { volverAComprar } from '../../Redux/carritoSlice'

// Tarjeta de un pedido en "Mis Compras Realizadas"
const PedidoCard = ({ pedido, mostrarAviso }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [verFactura, setVerFactura] = useState(false)
  const factura = pedido.factura

  // Si se pudo agregar al menos un producto se va al carrito; los que fallaron se avisan allá
  const handleVolverAComprar = () => {
    dispatch(volverAComprar(pedido)).then((action) => {
      if (action.error) {
        mostrarAviso(action.payload, 'error')
        return
      }
      const { cantidad, fallidos } = action.payload
      // Si no se pudo agregar ninguno, se avisa acá y no se va al carrito
      if (fallidos.length === cantidad) {
        mostrarAviso(`No pudimos agregar: ${fallidos.join(', ')}.`, 'error')
        return
      }
      const aviso = fallidos.length === 0
        ? { mensaje: 'Agregamos los productos del pedido a tu carrito.', tipo: 'exito' }
        : { mensaje: `No pudimos agregar: ${fallidos.join(', ')}.`, tipo: 'error' }
      navigate('/carrito', { state: { aviso } })
    })
  }

  return (
    <article className="bg-surface-container-lowest border border-surface-variant rounded-xl shadow-sm overflow-hidden">
      <CabeceraPedido pedido={pedido} />
      <DatosEntregaPedido direccion={pedido.direccion} metodoPago={pedido.metodoPago} />

      <div className="p-space-md lg:p-space-lg flex flex-col gap-space-md">
        {pedido.items.map((item, index) => (
          <LineaPedido key={index} item={item} ultima={index === pedido.items.length - 1} />
        ))}
      </div>

      <AccionesPedido hayFactura={Boolean(factura)} verFactura={verFactura} onVerFactura={() => setVerFactura(!verFactura)} onVolverAComprar={handleVolverAComprar} />

      {verFactura && factura && <DetalleFactura factura={factura} />}
    </article>
  )
}

export default PedidoCard
