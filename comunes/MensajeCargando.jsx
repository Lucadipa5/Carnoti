// Texto que se muestra mientras una lista viene del backend (loading del slice en true)
const MensajeCargando = ({ texto = 'Cargando...', centrado = false }) => {
  return (
    <p className={`font-body-md text-body-md text-on-surface-variant ${centrado ? 'text-center' : ''}`} role="status">
      {texto}
    </p>
  )
}

export default MensajeCargando
