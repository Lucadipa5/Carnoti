// Badge tipo píldora que se usa sobre las fotos de los productos
const estilos = {
  primary: 'bg-primary text-on-primary',
  tertiary: 'bg-tertiary text-on-tertiary',
  secondary: 'bg-secondary text-on-secondary',
  ambar: 'bg-tertiary-fixed text-on-tertiary-fixed-variant',
  claro: 'bg-surface-container-lowest/90 backdrop-blur-sm text-secondary',
}

const Etiqueta = ({ texto, estilo = 'claro', className = '' }) => {
  return (
    <span className={`${estilos[estilo]} font-label-sm text-label-sm uppercase px-2.5 py-0.5 rounded-full font-bold shadow-sm ${className}`}>
      {texto}
    </span>
  )
}

export default Etiqueta
