// Mensaje rojo debajo de un campo con error. Si no hay error no muestra nada.
const ErrorCampo = ({ texto, className = '' }) => {
  if (!texto) return null
  return <span className={`block font-label-sm text-[12px] text-error ${className}`}>{texto}</span>
}

export default ErrorCampo
