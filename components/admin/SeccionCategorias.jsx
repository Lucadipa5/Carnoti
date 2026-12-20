import EstadoVacio from '../comunes/EstadoVacio'
import FormularioCategoria from './FormularioCategoria'
import ListaAdmin from './ListaAdmin'

// Pestaña de categorías: el alta arriba y la lista abajo
const SeccionCategorias = ({ categorias, nuevaCategoria, onCambiar, onCrear }) => {
  return (
    <div className="flex flex-col gap-space-md max-w-2xl">
      <FormularioCategoria valor={nuevaCategoria} onCambiar={onCambiar} onCrear={onCrear} />
      {categorias.length === 0 ? (
        <EstadoVacio icono="category" titulo="Todavía no hay categorías" texto="Creá al menos una: sin categorías nadie puede publicar cortes." />
      ) : (
        <ListaAdmin>
          {categorias.map((categoria) => (
            <li key={categoria.id} className="px-space-md py-space-sm flex items-center justify-between font-body-md text-body-md text-on-surface">
              {categoria.nombre}
              <span className="font-label-sm text-label-sm text-on-surface-variant">#{categoria.id}</span>
            </li>
          ))}
        </ListaAdmin>
      )}
    </div>
  )
}

export default SeccionCategorias
