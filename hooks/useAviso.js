import { useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

// Aviso flotante de cada vista. Lo maneja el componente: el mensaje de éxito lo arma él
// y el de error llega en el payload del thunk rechazado con rejectWithValue
// (dispatch(...).then((action) => { if (action.error) mostrarAviso(action.payload, 'error') })).
// Si la vista anterior navegó con { state: { aviso } } (ej: "Pedido confirmado" al ir al perfil),
// se muestra al llegar. Los componentes que no son una vista (ej: Header) pasan
// { desdeNavegacion: false } para no mostrar ese mismo aviso dos veces.
const useAviso = ({ desdeNavegacion = true } = {}) => {
  const location = useLocation()
  const navigate = useNavigate()
  const [aviso, setAviso] = useState(desdeNavegacion ? location.state?.aviso || null : null)

  // Se saca el aviso del historial para que no reaparezca al recargar o al volver atrás
  useEffect(() => {
    if (!desdeNavegacion || !location.state?.aviso) return
    const resto = { ...location.state }
    delete resto.aviso
    navigate(location.pathname + location.search, { replace: true, state: resto })
    // Solo al montar la vista
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // useCallback: mostrarAviso se usa como dependencia de useEffect (ej: en el Header);
  // si cambiara en cada render, esos efectos volverían a pedir los datos en loop
  const mostrarAviso = useCallback((mensaje, tipo = 'exito') => setAviso({ mensaje, tipo, id: Date.now() }), [])
  const cerrarAviso = useCallback(() => setAviso(null), [])

  return { aviso, mostrarAviso, cerrarAviso }
}

export default useAviso
