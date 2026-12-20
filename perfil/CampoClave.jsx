// Input de contraseña del cambio de clave
const CampoClave = ({ id, texto, valor, onCambiar }) => {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">{texto}</label>
      <input
        id={id}
        type="password"
        autoComplete="new-password"
        value={valor}
        onChange={(e) => onCambiar(e.target.value)}
        className="w-full bg-surface-container-lowest rounded-lg px-3 py-2 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/30"
      />
    </div>
  )
}

export default CampoClave
