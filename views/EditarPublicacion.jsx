import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Aviso from '../components/comunes/Aviso'
import EstadoVacio from '../components/comunes/EstadoVacio'
import ContenedorCentrado from '../components/comunes/ContenedorCentrado'
import MensajeCargando from '../components/comunes/MensajeCargando'
import EncabezadoEdicion from '../components/publicacion/EncabezadoEdicion'
import SeccionValoresVenta from '../components/publicacion/SeccionValoresVenta'
import SeccionFormulario from '../components/publicacion/SeccionFormulario'
import CampoDescripcion from '../components/publicacion/CampoDescripcion'
import VistaPreviaCorte from '../components/publicacion/VistaPreviaCorte'
import ValoresPublicados from '../components/publicacion/ValoresPublicados'
import BarraAccionesFija from '../components/publicacion/BarraAccionesFija'
import BotonSecundario from '../components/publicacion/BotonSecundario'
import BotonEnviar from '../components/publicacion/BotonEnviar'
import useAviso from '../hooks/useAviso'
import { imagenProducto, categoriaProducto } from '../utils/formato'
import { cargarMisProductos, cargarTodosLosProductos, editarPublicacion, pausarPublicacion } from '../Redux/productoSlice'

const datosDelProducto = (producto) => ({
  precio: String(producto.precio),
  descuento: String(producto.descuento || 0),
  stock: String(producto.stock),
  descripcion: producto.descripcion || '',
})

const validar = (datos) => {
  const errores = {}
  if (datos.descripcion.trim() === '') errores.descripcion = 'Contá cómo es el corte.'
  if (!(Number(datos.precio) >= 100)) errores.precio = 'El precio mínimo es $ 100.'
  if (datos.stock === '' || !(Number(datos.stock) >= 0)) errores.stock = 'El stock no puede ser negativo.'
  if (datos.descuento === '' || Number(datos.descuento) < 0 || Number(datos.descuento) > 90) errores.descuento = 'El descuento va de 0 a 90%.'
  return errores
}

// Vista de editor: el vendedor administra una de sus publicaciones
const EditarPublicacion = () => {
  const dispatch = useDispatch()
  const usuario = useSelector((state) => state.usuario.actual)
  // loading de productos: hay una acción en curso sobre la publicación (guardar o pausar)
  const { mios, todos, loading: guardando } = useSelector((state) => state.productos)
  const esAdmin = usuario?.role === 'ADMIN'
  const { aviso, mostrarAviso, cerrarAviso } = useAviso()
  // El id de la publicación viene en la URL (/mis-publicaciones/:id)
  const { id } = useParams()
  // Primero en las publicaciones propias; un ADMIN también puede editar las de cualquiera
  const producto = mios.items.find((p) => p.id === Number(id)) || (esAdmin ? todos.items.find((p) => p.id === Number(id)) : undefined)
  const cargando = mios.loading || (esAdmin && todos.loading)
  const navigate = useNavigate()

  // Las publicaciones propias (y, si es ADMIN, todas) las pide esta vista, solo con sesión
  useEffect(() => {
    if (!usuario) return
    dispatch(cargarMisProductos())
    if (esAdmin) dispatch(cargarTodosLosProductos())
  }, [dispatch, usuario, esAdmin])
  const [datos, setDatos] = useState(null)
  const [errores, setErrores] = useState({})

  // Cuando llega la publicación, el formulario arranca con sus valores.
  // Depende solo del id: así pausar o recargar la lista no borra lo que estás editando.
  useEffect(() => {
    if (producto) setDatos(datosDelProducto(producto))
  }, [producto?.id])

  if (!usuario) {
    return (
      <ContenedorCentrado>
        <EstadoVacio icono="lock" titulo="Ingresá a tu cuenta" texto="Para editar tus publicaciones necesitás iniciar sesión." textoBoton="Iniciar sesión" onClick={() => navigate('/auth', { state: { volverA: `/mis-publicaciones/${id}` } })} />
      </ContenedorCentrado>
    )
  }

  if (!producto && cargando) {
    return (
      <ContenedorCentrado>
        <MensajeCargando texto="Cargando publicación..." centrado />
      </ContenedorCentrado>
    )
  }

  if (!producto || !datos) {
    return (
      <ContenedorCentrado>
        <EstadoVacio icono="search_off" titulo="No encontramos esta publicación" texto="Puede que no sea tuya o que todavía se esté cargando." textoBoton="Volver a mis publicaciones" onClick={() => navigate('/perfil', { state: { pestaña: 'publicaciones' } })} />
      </ContenedorCentrado>
    )
  }

  const cambiar = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value })
    setErrores({ ...errores, [e.target.name]: '' })
  }

  const handleGuardar = (e) => {
    e.preventDefault()
    const nuevosErrores = validar(datos)
    setErrores(nuevosErrores)
    if (Object.keys(nuevosErrores).length > 0) return
    const cambios = {
      precio: Number(datos.precio),
      descuento: Number(datos.descuento),
      stock: Number(datos.stock),
      descripcion: datos.descripcion.trim(),
    }
    const hayCambios = cambios.precio !== producto.precio || cambios.descripcion !== producto.descripcion
      || cambios.stock !== producto.stock || cambios.descuento !== (producto.descuento || 0)
    if (!hayCambios) {
      volver({ mensaje: 'No había cambios para guardar.', tipo: 'exito' })
      return
    }
    // Guardado: vuelve a la lista de publicaciones. Si falló, se queda para corregir.
    dispatch(editarPublicacion({ producto, cambios })).then((action) => {
      if (action.error) {
        mostrarAviso(action.payload, 'error')
        return
      }
      volver({ mensaje: 'La publicación fue actualizada.', tipo: 'exito' })
    })
  }

  const handleDescartar = () => {
    setDatos(datosDelProducto(producto))
    setErrores({})
  }

  const handlePausar = () => {
    const pausado = !producto.pausado
    dispatch(pausarPublicacion({ producto, pausado })).then((action) => {
      if (action.error) mostrarAviso(action.payload, 'error')
      else mostrarAviso(pausado ? 'Pausaste la publicación. Ya no aparece en el catálogo.' : 'La publicación está activa otra vez.')
    })
  }

  // Un ADMIN puede estar editando la publicación de otro vendedor: vuelve a su panel
  const rutaVolver = esAdmin && producto.usuarioPublicador?.id !== usuario.id ? '/admin' : '/perfil'
  // En el perfil abre directo la pestaña de publicaciones
  const volver = (avisoAlVolver) => navigate(rutaVolver, {
    state: rutaVolver === '/perfil' ? { pestaña: 'publicaciones', aviso: avisoAlVolver } : { aviso: avisoAlVolver },
  })
  const foto = imagenProducto(producto)
  const vistaPrevia = {
    ...datos,
    nombre: producto.nombre,
    categoria: categoriaProducto(producto),
    peso: producto.peso,
    fotos: foto ? [{ url: foto }] : [],
  }

  return (
    <form onSubmit={handleGuardar} noValidate className="flex flex-col w-full">
      <EncabezadoEdicion
        producto={producto}
        textoVolver={rutaVolver === '/admin' ? 'Volver al panel de administración' : 'Volver a mis publicaciones'}
        onVolver={() => volver()}
        ocupado={guardando}
        onVerEnTienda={() => navigate(`/producto/${producto.id}`)}
        onPausar={handlePausar}
      />

      <div className="max-w-7xl mx-auto w-full px-margin md:px-margin-desktop pb-space-xl flex flex-col lg:flex-row gap-space-lg items-start">
        <div className="flex-1 w-full flex flex-col gap-space-lg min-w-0">
          <SeccionValoresVenta datos={datos} errores={errores} onChange={cambiar} />

          <SeccionFormulario icono="restaurant" colorIcono="bg-primary-fixed text-on-primary-fixed" fase="Detalle del Corte" titulo="Descripción">
            <CampoDescripcion id="editar-descripcion" valor={datos.descripcion} onChange={cambiar} error={errores.descripcion} filas={5} maximo={1000} />
          </SeccionFormulario>
        </div>

        <aside className="w-full lg:w-96 flex flex-col gap-space-lg lg:sticky lg:top-32">
          <VistaPreviaCorte datos={vistaPrevia} vendedor={`@${producto.usuarioPublicador?.nombreUsuario || usuario.nombreUsuario}`} />
          <ValoresPublicados producto={producto} />
        </aside>
      </div>

      <BarraAccionesFija>
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-end gap-space-sm">
          <BotonSecundario texto="Descartar cambios" onClick={handleDescartar} />
          <BotonEnviar icono="save" texto="Guardar cambios" textoCargando="Guardando..." cargando={guardando} />
        </div>
      </BarraAccionesFija>
      <Aviso aviso={aviso} onCerrar={cerrarAviso} />
    </form>
  )
}

export default EditarPublicacion
