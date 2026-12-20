import BotonAdmin from './BotonAdmin'

// Alta de una categoría nueva
const FormularioCategoria = ({ valor, onCambiar, onCrear }) => {
  return (
    <form onSubmit={onCrear} className="bg-surface-container-lowest border border-surface-variant rounded-xl shadow-sm p-space-md flex flex-col sm:flex-row gap-space-sm">
      <label htmlFor="nueva-categoria" className="sr-only">Nombre de la categoría</label>
      <input
        id="nueva-categoria"
        type="text"
        value={valor}
        onChange={(e) => onCambiar(e.target.value)}
        placeholder="Nombre de la nueva categoría (ej: Cortes vacunos)"
        className="flex-1 h-10 px-space-md bg-surface-container-low border border-surface-container-high rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/40"
      />
      <BotonAdmin type="submit" icono="add" texto="Crear categoría" disabled={valor.trim() === ''} color="justify-center bg-primary-container hover:bg-primary text-on-primary-container" />
    </form>
  )
}

export default FormularioCategoria
