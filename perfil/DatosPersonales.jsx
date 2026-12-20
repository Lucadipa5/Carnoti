import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Icono from '../comunes/Icono'
import EncabezadoDatos from './EncabezadoDatos'
import CampoDato from './CampoDato'
import CambiarClave from './CambiarClave'
import { actualizarDireccion } from '../../Redux/usuarioSlice'

// Solo la dirección se puede modificar: es lo único que acepta el backend
const campos = [
  { nombre: 'nombre', titulo: 'Nombre' },
  { nombre: 'apellido', titulo: 'Apellido' },
  { nombre: 'nombreUsuario', titulo: 'Nombre de Usuario' },
  { nombre: 'email', titulo: 'Correo Electrónico', type: 'email' },
  { nombre: 'dni', titulo: 'Documento Nacional de Identidad (DNI)' },
  { nombre: 'direccion', titulo: 'Dirección habitual de entrega', ancho: true, editable: true },
]

// Pestaña "Mis Datos Personales": muestra los datos y permite editarlos
const DatosPersonales = ({ mostrarAviso }) => {
  const dispatch = useDispatch()
  const usuario = useSelector((state) => state.usuario.actual)
  const [editando, setEditando] = useState(false)
  const [datos, setDatos] = useState(usuario)

  const handleChange = (e) => { setDatos({ ...datos, [e.target.name]: e.target.value }) }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(actualizarDireccion(datos.direccion)).then((action) => {
      if (action.error) {
        mostrarAviso(action.payload, 'error')
        return
      }
      mostrarAviso('Tus datos fueron actualizados.')
      setEditando(false)
    })
  }

  const cancelar = () => {
    setDatos(usuario)
    setEditando(false)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface-container-lowest border border-surface-variant rounded-xl p-space-md md:p-space-lg shadow-sm">
      <EncabezadoDatos editando={editando} onEditar={() => setEditando(true)} onCancelar={cancelar} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg py-space-lg border-b border-surface-variant">
        {campos.map((campo) => (
          <CampoDato
            key={campo.nombre}
            campo={campo}
            editando={editando}
            valor={datos[campo.nombre]}
            texto={campo.nombre === 'nombreUsuario' ? `@${usuario.nombreUsuario}` : usuario[campo.nombre] || '—'}
            onChange={handleChange}
          />
        ))}
        <div className="flex flex-col gap-1 md:col-span-2">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Rol en la Plataforma</span>
          <span className="font-title-md text-title-md text-on-surface flex items-center gap-2">
            <Icono nombre="store" className="text-primary text-base" /> Cliente Comprador y Vendedor Artesanal
          </span>
        </div>
      </div>

      <CambiarClave mostrarAviso={mostrarAviso} />
    </form>
  )
}

export default DatosPersonales
