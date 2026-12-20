import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Aviso from '../components/comunes/Aviso'
import EstadoVacio from '../components/comunes/EstadoVacio'
import MensajeCargando from '../components/comunes/MensajeCargando'
import EncabezadoCarrito from '../components/carrito/EncabezadoCarrito'
import CabeceraItems from '../components/carrito/CabeceraItems'
import ItemCarrito from '../components/carrito/ItemCarrito'
import ListaGarantias from '../components/carrito/ListaGarantias'
import SugerenciasCarrito from '../components/carrito/SugerenciasCarrito'
import ResumenCompra from '../components/carrito/ResumenCompra'
import useAviso from '../hooks/useAviso'
import { precioFinal, tieneCategoria } from '../utils/formato'
import { agregarAlCarrito, cargarCarrito } from '../Redux/carritoSlice'
import { confirmarPedido } from '../Redux/pedidoSlice'
import { cargarCatalogo } from '../Redux/productoSlice'

const Carrito = () => {
  const dispatch = useDispatch()
  const { items, loading } = useSelector((state) => state.carrito)
  const productos = useSelector((state) => state.productos.catalogo.items)
  const usuario = useSelector((state) => state.usuario.actual)
  const { aviso, mostrarAviso, cerrarAviso } = useAviso()
  // useNavigate: la confirmación del pedido decide a dónde ir según la lógica
  // (sin sesión → login, pedido confirmado → perfil), por eso es programática.
  const navigate = useNavigate()
  const [checkout, setCheckout] = useState({
    direccion: usuario ? usuario.direccion : '',
    aclaraciones: '',
    metodoPago: 'transferencia',
  })
  const [error, setError] = useState('')

  // El carrito (solo con sesión) y el catálogo (para saber qué sigue disponible y sugerir acompañamientos)
  useEffect(() => {
    if (usuario) dispatch(cargarCarrito())
    dispatch(cargarCatalogo())
  }, [dispatch, usuario])

  // Las sugerencias solo aparecen con productos en el carrito (o sea, con sesión);
  // igual se revisa que el acompañamiento no sea del propio usuario
  const agregarSugerido = (producto) => {
    if (producto.usuarioPublicador?.id === usuario?.id) {
      mostrarAviso('No podés comprar un corte que publicaste vos.', 'error')
      return
    }
    dispatch(agregarAlCarrito({ producto })).then((action) => {
      if (action.error) mostrarAviso(action.payload, 'error')
      else mostrarAviso(`${producto.nombre} se agregó al carrito.`)
    })
  }

  const cambiarCheckout = (campo, valor) => {
    setCheckout({ ...checkout, [campo]: valor })
    setError('')
  }

  const subtotal = items.reduce((total, item) => total + precioFinal(item.producto) * item.cantidad, 0)
  const cantidadPiezas = items.reduce((total, item) => total + item.cantidad, 0)

  // Sugerimos acompañamientos que todavía no están en el carrito
  const sugeridos = productos
    .filter((p) => tieneCategoria(p, 'Acompañamientos') && p.stock > 0 && !items.some((item) => item.producto.id === p.id))
    .slice(0, 2)

  // El catálogo solo trae lo que está a la venta: si un producto del carrito no está ahí,
  // se pausó, se agotó o su vendedor fue dado de baja. Se avisa antes de confirmar.
  const problemaDe = (item) => {
    if (productos.length === 0) return '' // todavía se está cargando el catálogo
    const enCatalogo = productos.find((p) => p.id === item.producto.id)
    if (!enCatalogo) return 'Ya no está disponible: sacalo del carrito para continuar.'
    if (enCatalogo.stock < item.cantidad) return `Solo quedan ${enCatalogo.stock} ${enCatalogo.stock === 1 ? 'unidad' : 'unidades'}: bajá la cantidad.`
    return ''
  }
  const hayProblemas = items.some((item) => problemaDe(item))

  // metodoPago llega aparte cuando se paga con tarjeta: ahí se guarda 'debito' o 'credito'
  const confirmar = (total, metodoPago = checkout.metodoPago) => {
    if (!usuario) {
      // Guardamos la ruta previa para volver al carrito después de ingresar
      navigate('/auth', { state: { volverA: '/carrito' } })
      return
    }
    if (checkout.direccion.trim() === '') {
      setError('Ingresá una dirección de entrega para continuar.')
      return
    }
    if (hayProblemas) {
      setError('Hay productos del carrito que ya no se pueden comprar. Revisalos antes de confirmar.')
      return
    }
    dispatch(confirmarPedido({ ...checkout, metodoPago })).then((action) => {
      if (action.error) {
        mostrarAviso(action.payload, 'error')
        return
      }
      navigate('/perfil', {
        state: { aviso: { mensaje: `¡Pedido #${action.payload.id} confirmado! Te avisamos cuando salga el despacho.`, tipo: 'exito' } },
      })
    })
  }

  return (
    <div className="flex flex-col w-full max-w-7xl mx-auto py-6 pb-16">
      <EncabezadoCarrito />

      <section className="w-full px-margin lg:px-margin-desktop">
        {loading && items.length === 0 ? (
          <MensajeCargando texto="Cargando tu carrito..." />
        ) : items.length === 0 ? (
          <EstadoVacio
            icono="shopping_bag"
            titulo="Tu carrito está vacío"
            texto="Todavía no agregaste ningún corte. Explorá el catálogo y elegí las mejores piezas para tu próximo asado."
            textoBoton="Explorar cortes"
            onClick={() => navigate('/catalogo')}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-start">
            <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-space-lg">
              <CabeceraItems cantidadPiezas={cantidadPiezas} />

              <div className="flex flex-col gap-space-md">
                {items.map((item) => (
                  <ItemCarrito key={item.producto.id} item={item} problema={problemaDe(item)} mostrarAviso={mostrarAviso} />
                ))}
              </div>

              <ListaGarantias />
              {sugeridos.length > 0 && <SugerenciasCarrito productos={sugeridos} onAgregar={agregarSugerido} />}
            </div>

            <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-32">
              <ResumenCompra subtotal={subtotal} checkout={checkout} cambiarCheckout={cambiarCheckout} confirmar={confirmar} usuario={usuario} error={error} />
            </aside>
          </div>
        )}
      </section>
      <Aviso aviso={aviso} onCerrar={cerrarAviso} />
    </div>
  )
}

export default Carrito
