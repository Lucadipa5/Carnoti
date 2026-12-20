import Icono from '../comunes/Icono'
import AvatarUsuario from '../comunes/AvatarUsuario'

// Bienvenida del perfil: iniciales, nombre, usuario y acciones rápidas
const EncabezadoPerfil = ({ usuario, onPublicar, onCerrarSesion }) => {
  return (
    <div className="bg-surface-container-lowest border border-surface-variant rounded-xl p-space-md lg:p-space-lg shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
      <div className="flex items-center gap-space-md">
        <AvatarUsuario usuario={usuario} grande />
        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-headline-md text-headline-md text-on-surface tracking-tight leading-tight">
              {usuario.nombre ? `${usuario.nombre} ${usuario.apellido || ''}` : usuario.nombreUsuario}
            </h1>
            <span className="font-label-md text-label-md text-on-surface-variant">(@{usuario.nombreUsuario})</span>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
            Cuenta Unificada (Comprador y Vendedor)
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-space-sm self-stretch md:self-auto justify-start md:justify-end">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-label-sm text-label-sm border border-emerald-200">
          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" /> Cuenta Verificada SENASA
        </span>
        <button
          type="button"
          onClick={onPublicar}
          className="inline-flex items-center justify-center gap-1.5 px-space-md h-10 rounded-lg bg-primary-container hover:bg-primary text-on-primary-container font-title-md text-body-md transition-all shadow-sm"
        >
          <Icono nombre="add_circle" className="text-lg" /> Publicar Nuevo Corte
        </button>
        <button
          type="button"
          onClick={onCerrarSesion}
          className="inline-flex items-center justify-center gap-1.5 px-space-md h-10 rounded-lg border border-surface-variant hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors"
        >
          <Icono nombre="logout" className="text-lg" /> Cerrar sesión
        </button>
      </div>
    </div>
  )
}

export default EncabezadoPerfil
