import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Aviso from '../components/comunes/Aviso'
import EstadoVacio from '../components/comunes/EstadoVacio'
import ContenedorCentrado from '../components/comunes/ContenedorCentrado'
import BarraTabs from '../components/comunes/BarraTabs'
import MensajeCargando from '../components/comunes/MensajeCargando'
import MensajeError from '../components/comunes/MensajeError'
import SeccionCategorias from '../components/admin/SeccionCategorias'
import ListaAdmin from '../components/admin/ListaAdmin'
import FilaUsuario from '../components/admin/FilaUsuario'
import FilaPedidoAdmin from '../components/admin/FilaPedidoAdmin'
import GrillaProductos from '../components/producto/GrillaProductos'
import useAviso from '../hooks/useAviso'
import { mapearPedido } from '../utils/pedidos'
import { cargarCategorias, crearCategoria } from '../Redux/categoriaSlice'
import { cargarTodosLosPedidos, marcarEntregado } from '../Redux/pedidoSlice'
import { cargarTodosLosProductos } from '../Redux/productoSlice'
import { cambiarEstadoUsuario, cargarUsuarios } from '../Redux/usuarioSlice'

const pestañas = [
  { id: 'categorias', texto: 'Categorías', icono: 'category' },
  { id: 'usuarios', texto: 'Usuarios', icono: 'group' },
  { id: 'pedidos', texto: 'Pedidos y envíos', icono: 'local_shipping' },
  { id: 'publicaciones', texto: 'Publicaciones', icono: 'storefront' },
]

// Panel de administración: solo lo ve un usuario con rol ADMIN
const Admin = () => {
  const dispatch = useDispatch()
  const usuario = useSelector((state) => state.usuario.actual)
  const listas = {
    categorias: useSelector((state) => state.categorias),
    usuarios: useSelector((state) => state.usuario.todos),
    pedidos: useSelector((state) => state.pedidos.todos),
    publicaciones: useSelector((state) => state.productos.todos),
  }
  const categorias = listas.categorias.items
  const usuariosAdmin = listas.usuarios.items
  const productosAdmin = listas.publicaciones.items
  // El store guarda los pedidos como llegan; acá se pasan al formato que muestra el panel
  const pedidosAdmin = listas.pedidos.items.map(mapearPedido)
  const esAdmin = usuario?.role === 'ADMIN'
  const navigate = useNavigate()
  const [pestaña, setpestaña] = useState('categorias')
  const [nuevaCategoria, setNuevaCategoria] = useState('')
  const { aviso, mostrarAviso, cerrarAviso } = useAviso()
  const listaActual = listas[pestaña]

  // Trae los datos frescos al entrar al panel y en cada cambio de pestaña,
  // así un pedido o un usuario nuevo aparece sin tener que recargar la página
  useEffect(() => {
    if (!esAdmin) return
    if (pestaña === 'categorias') dispatch(cargarCategorias())
    if (pestaña === 'usuarios') dispatch(cargarUsuarios())
    if (pestaña === 'pedidos') dispatch(cargarTodosLosPedidos())
    if (pestaña === 'publicaciones') dispatch(cargarTodosLosProductos())
  }, [dispatch, esAdmin, pestaña])

  if (!esAdmin) {
    return (
      <ContenedorCentrado>
        <EstadoVacio icono="lock" titulo="Sección solo para administradores" texto="Tu cuenta no tiene permisos para ver el panel de administración." textoBoton="Volver al inicio" onClick={() => navigate('/')} />
      </ContenedorCentrado>
    )
  }

  const handleCrearCategoria = (e) => {
    e.preventDefault()
    if (nuevaCategoria.trim() === '') return
    dispatch(crearCategoria(nuevaCategoria)).then((action) => {
      if (action.error) {
        mostrarAviso(action.payload, 'error')
        return
      }
      mostrarAviso(`Creaste la categoría "${action.payload.nombre}".`)
      setNuevaCategoria('')
    })
  }

  const handleCambiarEstado = (usuarioElegido) => {
    const autorizado = !usuarioElegido.autorizado
    dispatch(cambiarEstadoUsuario({ usuario: usuarioElegido, autorizado })).then((action) => {
      if (action.error) mostrarAviso(action.payload, 'error')
      else mostrarAviso(autorizado ? `Reactivaste a @${usuarioElegido.nombreUsuario}.` : `Diste de baja a @${usuarioElegido.nombreUsuario}.`)
    })
  }

  const handleMarcarEntregado = (pedido) => {
    dispatch(marcarEntregado(pedido.envioId)).then((action) => {
      if (action.error) mostrarAviso(action.payload, 'error')
      else mostrarAviso(`El pedido #${pedido.id} quedó como entregado.`)
    })
  }

  return (
    <div className="w-full px-margin lg:px-margin-desktop py-space-md lg:py-space-lg">
      <div className="max-w-7xl mx-auto flex flex-col gap-space-lg">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline-md text-headline-md text-on-surface tracking-tight">Panel de administración</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Categorías, usuarios, pedidos y publicaciones de todo Carnoti.</p>
        </div>

        <BarraTabs tabs={pestañas} activa={pestaña} onCambiar={setpestaña} />

        {/* Categorías comparte loading y error entre cargar y crear: si falla crear una
            (ej: nombre repetido) se avisa con el Aviso y la lista sigue a la vista */}
        {listaActual.loading && listaActual.items.length === 0 ? (
          <MensajeCargando />
        ) : listaActual.error && listaActual.items.length === 0 ? (
          <MensajeError texto={listaActual.error} />
        ) : (
          <>
            {pestaña === 'categorias' && (
              <SeccionCategorias categorias={categorias} nuevaCategoria={nuevaCategoria} onCambiar={setNuevaCategoria} onCrear={handleCrearCategoria} />
            )}

            {pestaña === 'usuarios' && (
              <ListaAdmin>
                {usuariosAdmin.map((u) => (
                  <FilaUsuario key={u.id} usuario={u} onCambiarEstado={() => handleCambiarEstado(u)} />
                ))}
              </ListaAdmin>
            )}

            {pestaña === 'pedidos' && (
              pedidosAdmin.length === 0 ? (
                <EstadoVacio icono="receipt_long" titulo="Todavía no hay pedidos" texto="Cuando alguien compre, el pedido va a aparecer acá." />
              ) : (
                <ListaAdmin>
                  {pedidosAdmin.map((pedido) => (
                    <FilaPedidoAdmin key={pedido.id} pedido={pedido} onMarcarEntregado={() => handleMarcarEntregado(pedido)} />
                  ))}
                </ListaAdmin>
              )
            )}

            {pestaña === 'publicaciones' && (
              productosAdmin.length === 0 ? (
                <EstadoVacio icono="storefront" titulo="Todavía no hay publicaciones" texto="Cuando alguien publique un corte, lo vas a poder administrar desde acá." />
              ) : (
                <GrillaProductos productos={productosAdmin} editar />
              )
            )}
          </>
        )}
      </div>
      <Aviso aviso={aviso} onCerrar={cerrarAviso} />
    </div>
  )
}

export default Admin
