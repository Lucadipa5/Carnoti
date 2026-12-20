import { useState } from 'react'
import { useDispatch } from 'react-redux'
import CampoTexto from '../comunes/CampoTexto'
import EncabezadoFormulario from './EncabezadoFormulario'
import ItemCheck from './ItemCheck'
import BotonSubmitAuth from './BotonSubmitAuth'
import NotaCuentaUnificada from './NotaCuentaUnificada'
import CambiarModo from './CambiarModo'
import { registrarse } from '../../Redux/usuarioSlice'

const datosVacios = {
  nombreUsuario: '',
  dni: '',
  nombre: '',
  apellido: '',
  email: '',
  contraseña: '',
  direccion: '',
}

const beneficios = ['Cortes premium madurados', 'Precios directos de carnicero', 'Envíos fríos en el día']

const validar = (datos) => {
  const errores = {}
  if (datos.nombreUsuario.trim() === '') errores.nombreUsuario = 'Elegí un nombre de usuario.'
  if (!/^\d{7,8}$/.test(datos.dni)) errores.dni = 'El DNI debe tener 7 u 8 números, sin puntos.'
  if (!/^\S+@\S+\.\S+$/.test(datos.email)) errores.email = 'Ingresá un email válido.'
  if (datos.contraseña.length < 8) errores.contraseña = 'La contraseña debe tener al menos 8 caracteres.'
  if (datos.direccion.trim() === '') errores.direccion = 'Ingresá una dirección de entrega.'
  return errores
}

const FormularioRegistro = ({ onSuccess, mostrarAviso, irALogin }) => {
  const dispatch = useDispatch()
  const [datos, setDatos] = useState(datosVacios)
  const [errores, setErrores] = useState({})

  const handleChange = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value })
    setErrores({ ...errores, [e.target.name]: '' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nuevosErrores = validar(datos)
    setErrores(nuevosErrores)
    if (Object.keys(nuevosErrores).length > 0) return
    // La contraseña no se guarda en el estado del usuario
    const { contraseña, ...perfil } = datos
    dispatch(registrarse({ perfil, contraseña })).then((action) => {
      if (action.error) mostrarAviso(action.payload, 'error')
      else onSuccess('¡Tu cuenta fue creada con éxito!')
    })
  }

  return (
    <section>
      <EncabezadoFormulario
        icono="stars"
        antetitulo="Nuevo Miembro Carnoti"
        colorAntetitulo="text-tertiary-container"
        titulo="Crear Cuenta en Carnoti"
        texto="Comprá y vendé los mejores cortes de carne artesanal en un solo lugar."
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-xs bg-surface-container-low p-space-sm rounded-lg mb-space-md">
        {beneficios.map((beneficio) => (
          <ItemCheck key={beneficio} texto={beneficio} />
        ))}
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-space-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
          <CampoTexto id="nombreUsuario" name="nombreUsuario" label="Nombre de usuario" icono="alternate_email" requerido value={datos.nombreUsuario} onChange={handleChange} placeholder="p. ej. hugo_carnicero" autoComplete="username" error={errores.nombreUsuario} />
          <CampoTexto id="dni" name="dni" label="DNI / Documento" icono="badge" requerido inputMode="numeric" value={datos.dni} onChange={handleChange} placeholder="Número sin puntos" error={errores.dni} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
          <CampoTexto id="nombre" name="nombre" label="Nombre" icono="person" opcional value={datos.nombre} onChange={handleChange} placeholder="Tu nombre" autoComplete="given-name" />
          <CampoTexto id="apellido" name="apellido" label="Apellido" icono="badge" opcional value={datos.apellido} onChange={handleChange} placeholder="Tu apellido" autoComplete="family-name" />
        </div>
        <CampoTexto id="email" name="email" type="email" label="Correo electrónico" icono="mail" requerido value={datos.email} onChange={handleChange} placeholder="ejemplo@carnoti.com" autoComplete="email" error={errores.email} />
        <CampoTexto id="contraseña-registro" name="contraseña" type="password" label="Contraseña" icono="lock" requerido value={datos.contraseña} onChange={handleChange} placeholder="Mínimo 8 caracteres" autoComplete="new-password" error={errores.contraseña} />
        <CampoTexto id="direccion-registro" name="direccion" label="Dirección de entrega" icono="local_shipping" requerido value={datos.direccion} onChange={handleChange} placeholder="Calle, número, piso y depto / Código postal" autoComplete="street-address" error={errores.direccion} />

        <div className="pt-space-xs">
          <BotonSubmitAuth texto="Crear Cuenta" icono="arrow_forward" />
        </div>

        <NotaCuentaUnificada />

        <CambiarModo pregunta="¿Ya tenés una cuenta?" textoBoton="Iniciar Sesión" onClick={irALogin} className="pt-space-xs" />
      </form>
    </section>
  )
}

export default FormularioRegistro
