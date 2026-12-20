import { useState } from 'react'
import { useDispatch } from 'react-redux'
import CampoTexto from '../comunes/CampoTexto'
import EncabezadoFormulario from './EncabezadoFormulario'
import BotonSubmitAuth from './BotonSubmitAuth'
import CambiarModo from './CambiarModo'
import { iniciarSesion } from '../../Redux/usuarioSlice'

const FormularioLogin = ({ onSuccess, mostrarAviso, irARegistro }) => {
  const dispatch = useDispatch()
  const [datos, setDatos] = useState({ identificador: '', contraseña: '' })
  const [errores, setErrores] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setDatos({ ...datos, [name]: value })
    setErrores({ ...errores, [name]: '' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nuevosErrores = {}
    if (datos.identificador.trim() === '') nuevosErrores.identificador = 'Ingresá tu email.'
    if (datos.contraseña === '') nuevosErrores.contraseña = 'Ingresá tu contraseña.'
    setErrores(nuevosErrores)
    if (Object.keys(nuevosErrores).length > 0) return
    dispatch(iniciarSesion({ email: datos.identificador.trim(), contraseña: datos.contraseña })).then((action) => {
      if (action.error) mostrarAviso(action.payload, 'error')
      else onSuccess('¡Bienvenido de nuevo a Carnoti!')
    })
  }

  return (
    <section>
      <EncabezadoFormulario
        icono="lock_open"
        antetitulo="Panel Maestro"
        colorAntetitulo="text-secondary"
        titulo="Bienvenido a Carnoti"
        texto="Ingresá a tu cuenta para continuar con tus pedidos o gestionar tus cortes."
      />

      <form onSubmit={handleSubmit} noValidate className="space-y-space-md">
        <CampoTexto
          id="identificador"
          name="identificador"
          type="email"
          label="Email"
          icono="mail"
          requerido
          value={datos.identificador}
          onChange={handleChange}
          placeholder="correo@dominio.com"
          autoComplete="email"
          error={errores.identificador}
        />
        <CampoTexto
          id="contraseña-login"
          name="contraseña"
          type="password"
          label="Contraseña"
          icono="lock"
          requerido
          value={datos.contraseña}
          onChange={handleChange}
          placeholder="Tu contraseña secreta"
          autoComplete="current-password"
          error={errores.contraseña}
        />

        <BotonSubmitAuth texto="Ingresar" icono="login" />

        <CambiarModo pregunta="¿Aún no tenés una cuenta?" textoBoton="Registrate acá" onClick={irARegistro} />
      </form>
    </section>
  )
}

export default FormularioLogin
