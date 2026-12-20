import Icono from '../comunes/Icono'

// Título de "Mis Datos Personales" con los botones para editar, guardar o cancelar
const EncabezadoDatos = ({ editando, onEditar, onCancelar }) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-space-sm pb-space-md border-b border-surface-variant">
      <div className="flex flex-col">
        <h3 className="font-title-md text-title-md text-on-surface">Información del Usuario</h3>
        <p className="font-body-md text-body-md text-on-surface-variant">Solo se puede modificar la dirección de entrega.</p>
      </div>
      {editando ? (
        <div className="flex items-center gap-space-sm">
          <button type="button" onClick={onCancelar} className="px-space-md h-10 rounded-lg border border-surface-variant hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors">
            Cancelar
          </button>
          <button type="submit" className="px-space-md h-10 rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md transition-colors flex items-center gap-2">
            <Icono nombre="save" className="text-base" /> Guardar
          </button>
        </div>
      ) : (
        <button type="button" onClick={onEditar} className="px-space-md h-10 rounded-lg border border-surface-variant hover:bg-surface-container text-on-surface font-title-md text-body-md transition-colors flex items-center gap-2">
          <Icono nombre="edit" className="text-base" /> Editar mis datos
        </button>
      )}
    </div>
  )
}

export default EncabezadoDatos
