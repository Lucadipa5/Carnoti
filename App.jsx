import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './components/layout/Header'
import Nav from './components/layout/Nav'
import Footer from './components/layout/Footer'
import AppRoutes from './routes/AppRoutes'

// Layout principal: cabecera, navegación, vista de la ruta actual y pie.
// No pide datos: cada componente carga lo que usa.
function App() {
  // useLocation: hace falta saber cuándo cambia la URL para volver arriba
  // (salvo que apunte a una sección con #ancla) y para reiniciar la vista.
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0)
  }, [location.pathname, location.search, location.hash])

  return (
    <div className="min-h-screen flex flex-col bg-canvas scroll-mt-0">
      <Header />
      <Nav />
      {/* La key reinicia el estado de la vista cada vez que cambia la URL (ej: una nueva búsqueda) */}
      <main key={location.pathname + location.search} className="flex-1 w-full">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  )
}

export default App
