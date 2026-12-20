// Etiqueta redonda de estado (Admin, Activo, Dado de baja, Entregado...)
const PildoraEstado = ({ texto, color }) => {
  return <span className={`px-2 py-0.5 rounded-full font-label-sm text-label-sm ${color}`}>{texto}</span>
}

export default PildoraEstado
