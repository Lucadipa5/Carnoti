import BotonAdmin from './BotonAdmin'
import PildoraEstado from './PildoraEstado'

// Un usuario en el panel, con el botón para darlo de baja o reactivarlo
const FilaUsuario = ({ usuario, onCambiarEstado }) => {
  // Los administradores no se pueden dar de baja entre sí (ni a sí mismos)
  const esAdministrador = usuario.role === 'ADMIN'
  const bloqueado = esAdministrador && usuario.autorizado

  return (
    <li className="px-space-md py-space-sm flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
      <div className="flex flex-col min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-title-md text-body-lg text-on-surface">@{usuario.nombreUsuario}</span>
          {esAdministrador && <PildoraEstado texto="Admin" color="bg-secondary-fixed text-on-secondary-fixed-variant" />}
          <PildoraEstado
            texto={usuario.autorizado ? 'Activo' : 'Dado de baja'}
            color={usuario.autorizado ? 'bg-emerald-100 text-emerald-800' : 'bg-error-container text-on-error-container'}
          />
        </div>
        <span className="font-body-md text-body-md text-on-surface-variant truncate">
          {[usuario.nombre, usuario.apellido].filter(Boolean).join(' ')} • {usuario.email} • DNI {usuario.dni}
        </span>
      </div>
      <BotonAdmin
        onClick={onCambiarEstado}
        disabled={bloqueado}
        title={bloqueado ? 'No se puede dar de baja a un administrador' : undefined}
        icono={usuario.autorizado ? 'block' : 'check_circle'}
        texto={usuario.autorizado ? 'Dar de baja' : 'Reactivar'}
        color={usuario.autorizado ? 'bg-error-container text-on-error-container hover:opacity-90' : 'bg-emerald-700 hover:bg-emerald-800 text-white'}
      />
    </li>
  )
}

export default FilaUsuario
