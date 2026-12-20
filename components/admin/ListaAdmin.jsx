// Tarjeta con filas separadas por una línea (categorías, usuarios y pedidos del panel)
const ListaAdmin = ({ children }) => {
  return <ul className="bg-surface-container-lowest border border-surface-variant rounded-xl shadow-sm divide-y divide-surface-variant">{children}</ul>
}

export default ListaAdmin
