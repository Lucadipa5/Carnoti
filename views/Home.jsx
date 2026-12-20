import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import HeroInicio from '../components/inicio/HeroInicio'
import CarruselDestacados from '../components/inicio/CarruselDestacados'
import ComoFunciona from '../components/inicio/ComoFunciona'
import BannerVendedores from '../components/inicio/BannerVendedores'
import Aviso from '../components/comunes/Aviso'
import useAviso from '../hooks/useAviso'
import { cargarCatalogo } from '../Redux/productoSlice'

const Home = () => {
  const dispatch = useDispatch()
  const { items: productos, loading, error } = useSelector((state) => state.productos.catalogo)
  const { aviso, mostrarAviso, cerrarAviso } = useAviso()
  const comoFuncionaRef = useRef(null)
  // useNavigate: los botones y las tarjetas navegan desde manejadores de click
  const navigate = useNavigate()
  // useLocation: leemos el #ancla de la URL para saber si hay que bajar a una sección
  const { hash } = useLocation()

  // Los destacados salen del catálogo: lo pide esta vista, que es la que lo muestra
  useEffect(() => {
    dispatch(cargarCatalogo())
  }, [dispatch])

  // Si venimos del link "¿Cómo Funciona?" (/#como-funciona) bajamos hasta esa sección
  useEffect(() => {
    if (hash === '#como-funciona' && comoFuncionaRef.current) {
      comoFuncionaRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [hash])

  return (
    <div className="flex flex-col w-full">
      <HeroInicio onExplorar={() => navigate('/catalogo')} onVender={() => navigate('/publicar')} />
      <CarruselDestacados productos={productos} loading={loading} error={error} mostrarAviso={mostrarAviso} onVerCatalogo={() => navigate('/catalogo')} />
      <ComoFunciona seccionRef={comoFuncionaRef} />
      <BannerVendedores onVender={() => navigate('/publicar')} />
      <Aviso aviso={aviso} onCerrar={cerrarAviso} />
    </div>
  )
}

export default Home
