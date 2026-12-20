import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Icono from '../components/comunes/Icono'
import Aviso from '../components/comunes/Aviso'
import ColumnaMarca from '../components/auth/ColumnaMarca'
import SelectorModo from '../components/auth/SelectorModo'
import FormularioLogin from '../components/auth/FormularioLogin'
import FormularioRegistro from '../components/auth/FormularioRegistro'
import useAviso from '../hooks/useAviso'

const Auth = ({ modoInicial = 'login' }) => {
  const [modo, setModo] = useState(modoInicial)
  // useLocation: leemos la ruta previa (guardada en el state al redirigir al login)
  // para devolver al usuario a donde estaba.
  const location = useLocation()
  // useNavigate: la redirección ocurre recién cuando el login/registro se completa
  const navigate = useNavigate()
  const { aviso, mostrarAviso, cerrarAviso } = useAviso()
  // El mensaje de bienvenida viaja a la vista de destino
  const despuesDeIngresar = (mensaje) => {
    navigate(location.state?.volverA || '/perfil', { replace: true, state: { aviso: { mensaje, tipo: 'exito' } } })
  }

  return (
    <div className="w-full overflow-hidden flex flex-col items-center px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl">
      <div className="relative w-full max-w-6xl mx-auto flex flex-col items-center">
        <div className="absolute -top-12 -left-12 w-96 h-96 rounded-full bg-secondary-fixed/40 blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/3 -right-16 w-80 h-80 rounded-full bg-primary-fixed/40 blur-3xl pointer-events-none -z-10" />

        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-start">
          <ColumnaMarca />

          {/* Tarjeta con los formularios */}
          <div className="lg:col-span-7 w-full">
            <div className="w-full bg-surface-container-lowest rounded-xl shadow-xl overflow-hidden relative">
              <div className="h-2 w-full bg-gradient-to-r from-primary via-tertiary to-secondary" />
              <div className="p-space-md sm:p-space-lg">
                <SelectorModo modo={modo} onCambiar={setModo} />

                {modo === 'login' ? (
                  <FormularioLogin onSuccess={despuesDeIngresar} mostrarAviso={mostrarAviso} irARegistro={() => setModo('registro')} />
                ) : (
                  <FormularioRegistro onSuccess={despuesDeIngresar} mostrarAviso={mostrarAviso} irALogin={() => setModo('login')} />
                )}
              </div>
              <div className="bg-surface-container-low px-space-md py-space-sm flex items-center justify-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm text-center">
                <Icono nombre="shield" className="text-[16px] text-tertiary" />
                Tus datos están protegidos bajo estrictos protocolos de seguridad y encriptación.
              </div>
            </div>
          </div>
        </div>
      </div>
      <Aviso aviso={aviso} onCerrar={cerrarAviso} />
    </div>
  )
}

export default Auth
