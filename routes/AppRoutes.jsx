import { Navigate, Route, Routes } from 'react-router-dom'
import Home from '../views/Home'
import Catalogo from '../views/Catalogo'
import DetalleProducto from '../views/DetalleProducto'
import Carrito from '../views/Carrito'
import Auth from '../views/Auth'
import Perfil from '../views/Perfil'
import PublicarCorte from '../views/PublicarCorte'
import EditarPublicacion from '../views/EditarPublicacion'
import Admin from '../views/Admin'

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/catalogo" element={<Catalogo />} />
    <Route path="/producto/:id" element={<DetalleProducto />} />
    <Route path="/carrito" element={<Carrito />} />
    <Route path="/auth" element={<Auth />} />
    <Route path="/perfil" element={<Perfil />} />
    <Route path="/publicar" element={<PublicarCorte />} />
    <Route path="/mis-publicaciones/:id" element={<EditarPublicacion />} />
    <Route path="/admin" element={<Admin />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
)

export default AppRoutes
