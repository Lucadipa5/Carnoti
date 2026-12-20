// Línea al pie del formulario para pasar al otro (ej: "¿Aún no tenés una cuenta? Registrate acá")
const CambiarModo = ({ pregunta, textoBoton, onClick, className = '' }) => {
  return (
    <p className={`text-center font-body-md text-body-md text-on-surface-variant ${className}`}>
      {pregunta}
      <button type="button" onClick={onClick} className="font-bold text-secondary hover:text-primary transition-colors ml-1 underline decoration-primary underline-offset-4">
        {textoBoton}
      </button>
    </p>
  )
}

export default CambiarModo
