import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import EncabezadoCatalogo from '../components/catalogo/EncabezadoCatalogo'
import ChipBusqueda from '../components/catalogo/ChipBusqueda'
import FiltrosCatalogo from '../components/catalogo/FiltrosCatalogo'
import GrillaProductos from '../components/producto/GrillaProductos'
import Paginacion from '../components/comunes/Paginacion'
import EstadoVacio from '../components/comunes/EstadoVacio'
import MensajeCargando from '../components/comunes/MensajeCargando'
import MensajeError from '../components/comunes/MensajeError'
import { precioFinal, nombreVendedor, categoriaProducto, tieneCategoria } from '../utils/formato'
import { cargarCatalogo } from '../Redux/productoSlice'
import { cargarCategorias } from '../Redux/categoriaSlice'

const POR_PAGINA = 8

const filtrosVacios = {
  busqueda: '',
  categoria: '',
  soloOfertas: false,
  precioMin: '',
  precioMax: '',
}

const ordenar = (lista, orden) => {
  const copia = [...lista]
  if (orden === 'menor') copia.sort((a, b) => precioFinal(a) - precioFinal(b))
  if (orden === 'mayor') copia.sort((a, b) => precioFinal(b) - precioFinal(a))
  if (orden === 'descuento') copia.sort((a, b) => (b.descuento || 0) - (a.descuento || 0))
  // Relevancia: dejamos el orden en que vienen del backend
  return copia
}

// Filtros que pueden llegar en la URL (ej: /catalogo?categoria=Cerdo&soloOfertas=true)
const leerFiltrosDeUrl = (search) => {
  const params = new URLSearchParams(search)
  return {
    busqueda: params.get('busqueda') || '',
    categoria: params.get('categoria') || '',
    soloOfertas: params.get('soloOfertas') === 'true',
  }
}

const Catalogo = () => {
  const dispatch = useDispatch()
  const { items: productos, loading, error } = useSelector((state) => state.productos.catalogo)
  const categorias = useSelector((state) => state.categorias.items)

  // El catálogo y las categorías (para los filtros) los pide la vista que los muestra
  useEffect(() => {
    dispatch(cargarCatalogo())
    dispatch(cargarCategorias())
  }, [dispatch])
  // useLocation: leemos los parámetros de búsqueda de la URL para los filtros iniciales
  const location = useLocation()
  const [filtros, setFiltros] = useState(() => ({ ...filtrosVacios, ...leerFiltrosDeUrl(location.search) }))
  const [orden, setOrden] = useState('relevantes')
  const [pagina, setPagina] = useState(1)

  const cambiarFiltro = (nombre, valor) => {
    setFiltros((anteriores) => ({ ...anteriores, [nombre]: valor }))
    setPagina(1)
  }

  const limpiarFiltros = () => {
    setFiltros(filtrosVacios)
    setPagina(1)
  }

  // Aplicamos los filtros sobre la lista de productos
  const texto = filtros.busqueda.toLowerCase()
  const filtrados = productos.filter((producto) => {
    if (texto && !`${producto.nombre} ${nombreVendedor(producto)} ${categoriaProducto(producto)}`.toLowerCase().includes(texto)) return false
    if (filtros.categoria && !tieneCategoria(producto, filtros.categoria)) return false
    if (filtros.soloOfertas && !producto.descuento) return false
    if (filtros.precioMin !== '' && precioFinal(producto) < Number(filtros.precioMin)) return false
    if (filtros.precioMax !== '' && precioFinal(producto) > Number(filtros.precioMax)) return false
    return true
  })

  const ordenados = ordenar(filtrados, orden)
  const totalPaginas = Math.ceil(ordenados.length / POR_PAGINA)
  const visibles = ordenados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA)

  const categoriasConCantidad = categorias.map((categoria) => ({
    ...categoria,
    cantidad: productos.filter((producto) => tieneCategoria(producto, categoria.nombre)).length,
  }))

  let titulo = 'Todos los Cortes'
  if (filtros.categoria) titulo = filtros.categoria
  if (filtros.soloOfertas && !filtros.categoria) titulo = 'Ofertas de la Semana'
  if (filtros.busqueda) titulo = `Resultados para “${filtros.busqueda}”`

  return (
    <div className="max-w-7xl mx-auto w-full px-margin md:px-margin-desktop py-space-md">
      <EncabezadoCatalogo titulo={titulo} cantidad={filtrados.length} orden={orden} onOrdenar={setOrden} />

      {filtros.busqueda && <ChipBusqueda texto={filtros.busqueda} onQuitar={() => cambiarFiltro('busqueda', '')} />}

      <div className="flex flex-col lg:flex-row gap-gutter-desktop items-start">
        <FiltrosCatalogo filtros={filtros} cambiarFiltro={cambiarFiltro} categorias={categoriasConCantidad} limpiarFiltros={limpiarFiltros} />

        <div className="flex-1 w-full flex flex-col gap-space-xl">
          {loading && productos.length === 0 ? (
            <MensajeCargando texto="Cargando catálogo..." />
          ) : error ? (
            <MensajeError texto={error} />
          ) : visibles.length === 0 ? (
            <EstadoVacio
              icono="search_off"
              titulo="No encontramos cortes"
              texto="Probá con otra búsqueda o quitá algunos filtros para ver más resultados."
              textoBoton="Limpiar filtros"
              onClick={limpiarFiltros}
            />
          ) : (
            <GrillaProductos productos={visibles} />
          )}
          <Paginacion paginaActual={pagina} totalPaginas={totalPaginas} cambiarPagina={setPagina} />
        </div>
      </div>
    </div>
  )
}

export default Catalogo
