import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Aviso from '../components/comunes/Aviso'
import EstadoVacio from '../components/comunes/EstadoVacio'
import ContenedorCentrado from '../components/comunes/ContenedorCentrado'
import EncabezadoPublicar from '../components/publicacion/EncabezadoPublicar'
import SeccionInfoCorte from '../components/publicacion/SeccionInfoCorte'
import SeccionPrecios from '../components/publicacion/SeccionPrecios'
import SeccionFotos from '../components/publicacion/SeccionFotos'
import SelloCarnoti from '../components/publicacion/SelloCarnoti'
import VistaPreviaCorte from '../components/publicacion/VistaPreviaCorte'
import BarraAccionesFija from '../components/publicacion/BarraAccionesFija'
import NotaPublicacion from '../components/publicacion/NotaPublicacion'
import BotonSecundario from '../components/publicacion/BotonSecundario'
import BotonGuardarBorrador from '../components/publicacion/BotonGuardarBorrador'
import BotonEnviar from '../components/publicacion/BotonEnviar'
import useAviso from '../hooks/useAviso'
import { guardarBorrador, publicarProducto } from '../Redux/productoSlice'
import { cargarCategorias } from '../Redux/categoriaSlice'

const MAX_FOTOS = 5
const MAX_NOMBRE = 70
const MAX_DESCRIPCION = 1000 // mismo largo que la columna en la base
const EXTENSIONES_FOTO_VALIDAS = /\.(png|jpg)$/i

const formularioVacio = {
  nombre: '',
  categoria: '',
  descripcion: '',
  precio: '',
  peso: '',
  stock: '',
  descuento: '',
  fotos: [],
}

const validar = (datos) => {
  const errores = {}
  if (datos.nombre.trim() === '') errores.nombre = 'Ingresá el nombre de la publicación.'
  if (datos.categoria === '') errores.categoria = 'Elegí una categoría.'
  if (datos.descripcion.trim() === '') errores.descripcion = 'Contá cómo es el corte.'
  if (!(Number(datos.precio) >= 100)) errores.precio = 'El precio mínimo es $ 100.'
  if (!(Number(datos.peso) >= 50)) errores.peso = 'Ingresá el peso en gramos.'
  if (!(Number(datos.stock) >= 1)) errores.stock = 'El stock debe ser al menos 1.'
  if (datos.descuento !== '' && (Number(datos.descuento) < 0 || Number(datos.descuento) > 90)) errores.descuento = 'El descuento va de 0 a 90%.'
  if (datos.fotos.length === 0) errores.fotos = 'Subí al menos una foto real del corte.'
  return errores
}

const PublicarCorte = () => {
  const dispatch = useDispatch()
  const usuario = useSelector((state) => state.usuario.actual)
  const { items: categorias, loading: cargandoCategorias } = useSelector((state) => state.categorias)
  const borrador = useSelector((state) => state.productos.borrador)
  const { aviso, mostrarAviso, cerrarAviso } = useAviso()
  // useNavigate: cancelar o publicar navegan después de validar/guardar los datos
  const navigate = useNavigate()
  // El borrador no guarda las fotos (no son serializables): se vuelven a elegir
  const [datos, setDatos] = useState({ ...formularioVacio, ...borrador })
  // loading de productos: true mientras publicarProducto está en curso (.pending)
  const publicando = useSelector((state) => state.productos.loading)

  // Las categorías del selector las pide esta vista
  useEffect(() => {
    dispatch(cargarCategorias())
  }, [dispatch])
  const [errores, setErrores] = useState({})
  const [guardado, setGuardado] = useState(false)

  useEffect(() => {
    if (!guardado) return
    const timer = setTimeout(() => setGuardado(false), 2000)
    return () => clearTimeout(timer)
  }, [guardado])

  if (!usuario) {
    return (
      <ContenedorCentrado>
        <EstadoVacio
          icono="storefront"
          titulo="Ingresá para vender en Carnoti"
          texto="Para publicar tus cortes necesitás una cuenta. Registrarte es gratis y lleva menos de 5 minutos."
          textoBoton="Ingresar o registrarme"
          onClick={() => navigate('/auth', { state: { volverA: '/publicar' } })}
        />
      </ContenedorCentrado>
    )
  }

  const cambiar = (campo, valor) => {
    setDatos({ ...datos, [campo]: valor })
    setErrores({ ...errores, [campo]: '' })
  }

  const handleChange = (e) => { cambiar(e.target.name, e.target.value) }

  // Cada etiqueta rápida se puede insertar una sola vez en la descripción
  const agregarEtiqueta = (texto) => {
    if (datos.descripcion.includes(texto)) return
    const nueva = datos.descripcion.trim() === '' ? texto : `${datos.descripcion.trim()} ${texto}`
    if (nueva.length > MAX_DESCRIPCION) return
    cambiar('descripcion', nueva)
  }

  const handleFotos = (e) => {
    const seleccionados = Array.from(e.target.files)
    const archivosValidos = seleccionados.filter((archivo) => EXTENSIONES_FOTO_VALIDAS.test(archivo.name))
    const archivos = archivosValidos.slice(0, MAX_FOTOS - datos.fotos.length)
    const nuevas = archivos.map((archivo) => ({
      file: archivo,
      url: URL.createObjectURL(archivo),
      nombre: archivo.name,
      tamano: `${(archivo.size / (1024 * 1024)).toFixed(1)} MB`,
    }))
    cambiar('fotos', [...datos.fotos, ...nuevas])
    setErrores({ ...errores, fotos: archivosValidos.length !== seleccionados.length ? 'Solo se permiten archivos PNG o JPG.' : '' })
    e.target.value = ''
  }

  const quitarFoto = (indice) => {
    const nuevas = [...datos.fotos]
    nuevas.splice(indice, 1)
    cambiar('fotos', nuevas)
  }

  const handleGuardarBorrador = () => {
    dispatch(guardarBorrador(datos))
    setGuardado(true)
  }

  const handleCancelar = () => {
    dispatch(guardarBorrador(null))
    navigate('/catalogo')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nuevosErrores = validar(datos)
    setErrores(nuevosErrores)
    if (Object.keys(nuevosErrores).length > 0) return
    dispatch(publicarProducto(datos)).then((action) => {
      if (action.error) {
        mostrarAviso(action.payload, 'error')
        return
      }
      // El corte quedó publicado; si alguna foto falló, se avisa en el detalle
      const { producto, errorFotos } = action.payload
      const aviso = errorFotos
        ? { mensaje: `El corte se publicó, pero falló una foto: ${errorFotos}`, tipo: 'error' }
        : { mensaje: '¡Corte publicado con éxito! Ya está disponible en el mostrador digital.', tipo: 'exito' }
      navigate(`/producto/${producto.id}`, { state: { aviso } })
    })
  }

  const hayErrores = Object.values(errores).some((error) => error)

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col w-full">
      <EncabezadoPublicar hayBorrador={Boolean(borrador)} onVolver={() => navigate('/catalogo')} />

      <div className="max-w-7xl mx-auto w-full px-margin md:px-margin-desktop pb-space-xl flex flex-col lg:flex-row gap-space-lg items-start">
        <div className="flex-1 w-full flex flex-col gap-space-lg min-w-0">
          <SeccionInfoCorte
            datos={datos}
            errores={errores}
            categorias={categorias}
            cargandoCategorias={cargandoCategorias}
            onChange={handleChange}
            onAgregarEtiqueta={agregarEtiqueta}
            maxNombre={MAX_NOMBRE}
            maxDescripcion={MAX_DESCRIPCION}
          />
          <SeccionPrecios datos={datos} errores={errores} onChange={handleChange} />
          <SeccionFotos fotos={datos.fotos} maximo={MAX_FOTOS} error={errores.fotos} onSubir={handleFotos} onQuitar={quitarFoto} />
        </div>

        {/* Columna derecha: vista previa */}
        <aside className="w-full lg:w-96 flex flex-col gap-space-lg lg:sticky lg:top-32">
          <SelloCarnoti />
          <VistaPreviaCorte datos={datos} vendedor={`@${usuario.nombreUsuario}`} />
        </aside>
      </div>

      <BarraAccionesFija>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-space-md">
          <NotaPublicacion hayErrores={hayErrores} />
          <div className="flex flex-wrap items-center gap-space-sm w-full md:w-auto justify-end">
            <BotonSecundario texto="Cancelar" onClick={handleCancelar} />
            <BotonGuardarBorrador guardado={guardado} onClick={handleGuardarBorrador} />
            <BotonEnviar icono="check_circle" relleno texto="Publicar Corte de Carne" textoCargando="Publicando..." cargando={publicando} />
          </div>
        </div>
      </BarraAccionesFija>
      <Aviso aviso={aviso} onCerrar={cerrarAviso} />
    </form>
  )
}

export default PublicarCorte
