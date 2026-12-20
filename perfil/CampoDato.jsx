// Un dato del usuario. Si se está editando y el campo es editable muestra un input; si no, el texto.
const CampoDato = ({ campo, editando, valor, texto, onChange }) => {
  return (
    <div className={`flex flex-col gap-1 ${campo.ancho ? 'md:col-span-2' : ''}`}>
      <label htmlFor={`dato-${campo.nombre}`} className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">{campo.titulo}</label>
      {editando && campo.editable ? (
        <input
          id={`dato-${campo.nombre}`}
          name={campo.nombre}
          type={campo.type || 'text'}
          value={valor || ''}
          onChange={onChange}
          className="w-full bg-surface-container-low rounded-lg px-3 py-2 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/30"
        />
      ) : (
        <span className="font-title-md text-title-md text-on-surface break-words">{texto}</span>
      )}
    </div>
  )
}

export default CampoDato
