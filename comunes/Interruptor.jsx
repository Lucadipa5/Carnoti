// Interruptor (toggle switch) accesible: un checkbox nativo oculto con aspecto de switch
const Interruptor = ({ texto, activo, onCambiar, colorActivo = 'bg-secondary' }) => {
  return (
    <label className="flex items-center justify-between cursor-pointer select-none">
      <span className="font-label-md text-label-md text-on-surface">{texto}</span>
      <input type="checkbox" role="switch" aria-checked={activo} className="sr-only peer" checked={activo} onChange={(e) => onCambiar(e.target.checked)} />
      <span aria-hidden="true" className={`relative w-9 h-5 rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-secondary/40 ${activo ? colorActivo : 'bg-surface-container-highest'}`}>
        <span className={`absolute top-[2px] left-[2px] bg-white rounded-full h-4 w-4 transition-transform ${activo ? 'translate-x-4' : ''}`} />
      </span>
    </label>
  )
}

export default Interruptor
