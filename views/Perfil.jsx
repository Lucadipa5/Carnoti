import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Aviso from '../components/comunes/Aviso'
import EstadoVacio from '../components/comunes/EstadoVacio'
import ContenedorCentrado from '../components/comunes/ContenedorCentrado'
import BarraTabs from '../components/comunes/BarraTabs'
import EncabezadoPerfil from '../components/perfil/EncabezadoPerfil'
import MisCompras from '../components/perfil/MisCompras'
import MisPublicaciones from '../components/perfil/MisPublicaciones'
import DatosPersonales from '../components/perfil/DatosPersonales'
import useAviso from '../hooks/useAviso'
import { mapearPedido } from '../utils/pedidos'
import { cerrarSesion } from '../Redux/usuarioSlice'
import { cargarPedidos } from '../Redux/pedidoSlice'
import { cargarMisProductos } from '../Redux/productoSlice'

const pestañas = [
  { id: 'compras', texto: 'Mis Compras Realizadas', icono: 'receipt_long' },
  { id: 'publicaciones', texto: 'Mis Publicaciones (Panel Vendedor)', icono: 'storefront' },
  { id: 'datos', texto: 'Mis Datos Personales', icono: 'person' },
]

const Perfil = () => {
  const dispatch = useDispatch()
  const usuario = useSelector((state) => state.usuario.actual)
  const pedidosDelBackend = useSelector((state) => state.pedidos.mios)
  const misProductos = useSelector((state) => state.productos.mios)
  const { aviso, mostrarAviso, cerrarAviso } = useAviso()
  // El store guarda los pedidos como llegan; acá se pasan al formato de las tarjetas
  const pedidos = pedidosDelBackend.items.map(mapearPedido)
  // Se puede llegar con una pestaña elegida (ej: al terminar de editar una publicación)
  const location = useLocation()
  const [pestaña, setpestaña] = useState(location.state?.pestaña || 'compras')
  // useNavigate: cerrar sesión o volver a comprar navegan después de ejecutar su lógica
  const navigate = useNavigate()

  // Sus compras y sus publicaciones las pide esta vista, que es la que las muestra (solo con sesión)
  useEffect(() => {
    if (!usuario) return
    dispatch(cargarPedidos())
    dispatch(cargarMisProductos())
  }, [dispatch, usuario])

  if (!usuario) {
    return (
      <ContenedorCentrado>
        <EstadoVacio
          icono="lock"
          titulo="Ingresá a tu cuenta"
          texto="Para ver tus compras, tus ventas y tus datos personales necesitás iniciar sesión."
          textoBoton="Iniciar sesión"
          onClick={() => navigate('/auth', { state: { volverA: '/perfil' } })}
        />
      </ContenedorCentrado>
    )
  }

  const handleCerrarSesion = () => {
    dispatch(cerrarSesion())
    navigate('/', { state: { aviso: { mensaje: 'Cerraste sesión.', tipo: 'exito' } } })
  }

  return (
    <div className="w-full px-margin lg:px-margin-desktop py-space-md lg:py-space-lg">
      <div className="max-w-7xl mx-auto flex flex-col gap-space-lg">
        <EncabezadoPerfil usuario={usuario} onPublicar={() => navigate('/publicar')} onCerrarSesion={handleCerrarSesion} />

        <BarraTabs tabs={pestañas} activa={pestaña} onCambiar={setpestaña} />

        {pestaña === 'compras' && (
          <MisCompras
            pedidos={pedidos}
            loading={pedidosDelBackend.loading}
            error={pedidosDelBackend.error}
            onIrCatalogo={() => navigate('/catalogo')}
            mostrarAviso={mostrarAviso}
          />
        )}

        {pestaña === 'publicaciones' && (
          <MisPublicaciones
            productos={misProductos.items}
            loading={misProductos.loading}
            error={misProductos.error}
            onPublicar={() => navigate('/publicar')}
          />
        )}

        {pestaña === 'datos' && <DatosPersonales mostrarAviso={mostrarAviso} />}
      </div>
      <Aviso aviso={aviso} onCerrar={cerrarAviso} />
    </div>
  )
}

export default Perfil
