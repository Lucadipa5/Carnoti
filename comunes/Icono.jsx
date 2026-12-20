// Ícono de Material Symbols. "relleno" muestra la versión rellena del ícono
const Icono = ({ nombre, className = '', relleno = false }) => {
  return (
    <span className={`material-symbols-outlined ${relleno ? 'icono-relleno' : ''} ${className}`} aria-hidden="true">
      {nombre}
    </span>
  )
}

export default Icono
