import Icono from '../comunes/Icono'

// Botón que envía el formulario de login o de registro
const BotonSubmitAuth = ({ texto, icono }) => {
  return (
    <button
      type="submit"
      className="w-full py-3.5 px-space-md rounded-lg bg-primary-container hover:bg-primary text-on-primary font-title-md text-title-md shadow-md hover:shadow-lg active:scale-[0.99] transition-all flex items-center justify-center gap-space-xs"
    >
      {texto}
      <Icono nombre={icono} className="text-[20px]" />
    </button>
  )
}

export default BotonSubmitAuth
