import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Aviso from '../components/comunes/Aviso'
import EstadoVacio from '../components/comunes/EstadoVacio'
import ContenedorCentrado from '../components/comunes/ContenedorCentrado'
import MensajeCargando from '../components/comunes/MensajeCargando'
import GaleriaFotos from '../components/producto/GaleriaFotos'
import TarjetaVendedor from '../components/producto/TarjetaVendedor'
import CompromisoPesoJusto from '../components/producto/CompromisoPesoJusto'
import EncabezadoDetalle from '../components/producto/EncabezadoDetalle'
import PrecioDetalle from '../components/producto/PrecioDetalle'
import FichaPieza from '../components/producto/FichaPieza'
import DescripcionCorte from '../components/producto/DescripcionCorte'
import AvisoCortePropio from '../components/producto/AvisoCortePropio'
import AccionesCompra from '../components/producto/AccionesCompra'
import GarantiaCadenaFrio from '../components/producto/GarantiaCadenaFrio'
import Recomendados from '../components/producto/Recomendados'
import useAviso from '../hooks/useAviso'
import { precioFinal, nombreVendedor, categoriaProducto } from '../utils/formato'
import { agregarAlCarrito } from '../Redux/carritoSlice'
import { cargarCatalogo } from '../Redux/productoSlice'

const DetalleProducto = () => {
  const dispatch = useDispatch()
  const { items: productos, loading, error } = useSelector((state) => state.productos.catalogo)
  const usuario = useSelector((state) => state.usuario.actual)
  const { aviso, mostrarAviso, cerrarAviso } = useAviso()
  // El id del corte viene en la URL (/producto/:id)
  const { id } = useParams()
  const producto = productos.find((p) => p.id === Number(id))
  // useNavigate: "Comprar ahora" y los botones de la vista navegan solo
  // después de ejecutar lógica (ej: agregar al carrito con éxito).
  const navigate = useNavigate()
  const [fotoActual, setFotoActual] = useState(0)
  const [cantidad, setCantidad] = useState(1)
  const [agregado, setAgregado] = useState(false)

  // El producto sale del catálogo (lo pide esta vista; también trae los recomendados)
  useEffect(() => {
    dispatch(cargarCatalogo())
  }, [dispatch])

  // El cartel de "¡Agregado!" vuelve al texto original después de un momento
  useEffect(() => {
    if (!agregado) return
    const timer = setTimeout(() => setAgregado(false), 1800)
    return () => clearTimeout(timer)
  }, [agregado])

  if (!producto && loading) {
    return (
      <ContenedorCentrado>
        <MensajeCargando texto="Cargando corte..." centrado />
      </ContenedorCentrado>
    )
  }

  // Si el catálogo no se pudo cargar, se muestra el motivo (no es que el corte no exista)
  if (!producto && error) {
    return (
      <ContenedorCentrado>
        <EstadoVacio icono="cloud_off" titulo="No pudimos mostrar este corte" texto={error} textoBoton="Volver al catálogo" onClick={() => navigate('/catalogo')} />
      </ContenedorCentrado>
    )
  }

  if (!producto) {
    return (
      <ContenedorCentrado>
        <EstadoVacio icono="search_off" titulo="No encontramos este corte" texto="Puede que haya sido dado de baja por el vendedor." textoBoton="Volver al catálogo" onClick={() => navigate('/catalogo')} />
      </ContenedorCentrado>
    )
  }

  const final = precioFinal(producto)
  const sinStock = producto.stock === 0
  const esPropio = usuario?.id != null && producto.usuarioPublicador?.id === usuario.id
  const precioKg = Math.round((final / producto.peso) * 1000)
  const recomendados = productos.filter((p) => p.id !== producto.id && categoriaProducto(p) !== categoriaProducto(producto)).slice(0, 4)

  // Los cortes propios no muestran los botones de compra: acá solo falta revisar la sesión
  const handleAgregar = () => {
    if (!usuario) {
      mostrarAviso('Ingresá a tu cuenta para agregar productos al carrito.', 'error')
      return
    }
    dispatch(agregarAlCarrito({ producto, cantidad })).then((action) => {
      if (action.error) mostrarAviso(action.payload, 'error')
      else setAgregado(true)
    })
  }

  const handleComprarAhora = () => {
    if (!usuario) {
      mostrarAviso('Ingresá a tu cuenta para agregar productos al carrito.', 'error')
      return
    }
    dispatch(agregarAlCarrito({ producto, cantidad })).then((action) => {
      if (action.error) mostrarAviso(action.payload, 'error')
      else navigate('/carrito')
    })
  }

  return (
    <div className="flex flex-col w-full">
      <div className="max-w-7xl mx-auto w-full px-margin lg:px-margin-desktop pt-space-lg pb-space-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-start">
          {/* COLUMNA IZQUIERDA: fotos y vendedor */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col gap-space-lg">
            <GaleriaFotos producto={producto} fotoActual={fotoActual} onElegir={setFotoActual} />
            <TarjetaVendedor producto={producto} onVerCortes={() => navigate(`/catalogo?busqueda=${encodeURIComponent(nombreVendedor(producto))}`)} />
            <CompromisoPesoJusto />
          </div>

          {/* COLUMNA DERECHA: info y compra */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col gap-space-lg lg:sticky lg:top-32">
            <div className="bg-surface-container-lowest p-space-md lg:p-space-lg rounded-2xl shadow-sm flex flex-col gap-space-md">
              <EncabezadoDetalle nombre={producto.nombre} sinStock={sinStock} />
              <PrecioDetalle producto={producto} final={final} cantidad={cantidad} precioKg={precioKg} />
              <FichaPieza stock={producto.stock} peso={producto.peso} />
              <DescripcionCorte texto={producto.descripcion} />

              {/* Compra: los cortes propios no se pueden comprar */}
              {esPropio ? (
                <AvisoCortePropio onEditar={() => navigate(`/mis-publicaciones/${producto.id}`)} />
              ) : (
                <AccionesCompra
                  cantidad={cantidad}
                  onCambiarCantidad={setCantidad}
                  stock={producto.stock}
                  agregado={agregado}
                  total={final * cantidad}
                  onAgregar={handleAgregar}
                  onComprarAhora={handleComprarAhora}
                />
              )}

              <GarantiaCadenaFrio />
            </div>
          </div>
        </div>

        {recomendados.length > 0 && <Recomendados productos={recomendados} mostrarAviso={mostrarAviso} />}
      </div>
      <Aviso aviso={aviso} onCerrar={cerrarAviso} />
    </div>
  )
}

export default DetalleProducto
