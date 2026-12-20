import Icono from './Icono'

const Paginacion = ({ paginaActual, totalPaginas, cambiarPagina }) => {
  if (totalPaginas <= 1) return null

  let paginas = []
  for (let i = 1; i <= totalPaginas; i++) paginas = [...paginas, i]

  return (
    <nav aria-label="Paginación de resultados" className="flex items-center justify-center gap-space-xs py-space-md select-none">
      <button
        type="button"
        onClick={() => cambiarPagina(paginaActual - 1)}
        disabled={paginaActual === 1}
        className="px-3 py-2 rounded text-on-surface-variant hover:text-secondary font-label-md text-label-md flex items-center gap-1 transition-colors disabled:opacity-40"
      >
        <Icono nombre="chevron_left" className="text-[16px]" />
        Anterior
      </button>
      {paginas.map((pagina) => (
        <button
          key={pagina}
          type="button"
          onClick={() => cambiarPagina(pagina)}
          aria-current={pagina === paginaActual ? 'page' : undefined}
          className={`w-9 h-9 rounded-lg flex items-center justify-center font-label-md text-label-md transition-colors ${pagina === paginaActual ? 'bg-secondary text-on-secondary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high'}`}
        >
          {pagina}
        </button>
      ))}
      <button
        type="button"
        onClick={() => cambiarPagina(paginaActual + 1)}
        disabled={paginaActual === totalPaginas}
        className="px-3 py-2 rounded text-secondary hover:text-on-secondary-container font-label-md text-label-md flex items-center gap-1 transition-colors disabled:opacity-40"
      >
        Siguiente
        <Icono nombre="chevron_right" className="text-[16px]" />
      </button>
    </nav>
  )
}

export default Paginacion
