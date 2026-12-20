import BotonModo from './BotonModo'

// Elige entre el formulario de registro y el de login
const SelectorModo = ({ modo, onCambiar }) => {
  return (
    <div className="w-full bg-surface-container-low p-1.5 rounded-lg flex items-center justify-between gap-1 mb-space-lg" role="tablist">
      <BotonModo icono="person_add" texto="Registrarse" activo={modo === 'registro'} onClick={() => onCambiar('registro')} />
      <BotonModo icono="login" texto="Iniciar Sesión" activo={modo === 'login'} onClick={() => onCambiar('login')} />
    </div>
  )
}

export default SelectorModo
