import { iniciales } from '../../utils/formato'

// Círculo con las iniciales del usuario. Chico en el header, grande en el perfil.
const AvatarUsuario = ({ usuario, grande = false }) => {
  const clase = grande
    ? 'w-16 h-16 rounded-full bg-primary text-on-primary font-title-md text-2xl flex items-center justify-center shadow-sm shrink-0'
    : 'w-8 h-8 rounded-full bg-primary text-on-primary font-label-md text-label-md flex items-center justify-center'

  return <span className={clase}>{iniciales(usuario.nombre || usuario.nombreUsuario, usuario.apellido)}</span>
}

export default AvatarUsuario
