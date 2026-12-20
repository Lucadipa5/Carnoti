import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { cerrarSesion } from './usuarioSlice'

// Pedido: las compras del usuario y, para el ADMIN, todos los pedidos. Absorbe lo que antes eran
// detallePedidoSlice, facturaSlice, envioSlice y pagoSlice: el backend manda las líneas, la factura,
// el envío y el pago adentro de cada pedido, así que no son estados separados.
// Se guardan los pedidos tal como llegan; el formato para mostrarlos está en utils/pedidos.js.

const URL = import.meta.env.VITE_API_URL
const TODOS = 'size=1000'

// Cada thunk lleva try/catch: si Axios falla, el catch devuelve con rejectWithValue el mensaje
// que manda el ManejadorDeErrores del backend ({ mensaje }) o uno genérico si no hubo respuesta.
// Ese mensaje llega al reducer .rejected y al componente en action.payload.

export const cargarPedidos = createAsyncThunk('pedidos/cargarMios', async (_, { getState, rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${URL}/pedidos/mis-pedidos?${TODOS}`, {
      headers: { Authorization: `Bearer ${getState().usuario.token}` },
    })
    return data.content
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos cargar tus pedidos.')
  }
})

// Panel de ADMIN: todos los pedidos
export const cargarTodosLosPedidos = createAsyncThunk('pedidos/cargarTodos', async (_, { getState, rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${URL}/pedidos?${TODOS}`, {
      headers: { Authorization: `Bearer ${getState().usuario.token}` },
    })
    return data.content
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos cargar los pedidos.')
  }
})

// El backend arma el pedido con el carrito: líneas, factura, envío y pago, y vacía el carrito
export const confirmarPedido = createAsyncThunk('pedidos/confirmar', async ({ direccion, aclaraciones, metodoPago }, { getState, rejectWithValue }) => {
  try {
    const { data } = await axios.post(`${URL}/pedidos/generarPedido`, {
      metodoPago,
      direccion: aclaraciones ? `${direccion} (${aclaraciones})` : direccion,
    }, {
      headers: { Authorization: `Bearer ${getState().usuario.token}` },
    })
    return data
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos confirmar el pedido.')
  }
})

// Envío: el ADMIN carga la fecha de llegada (hoy, en hora local; toISOString usaría UTC
// y después de las 21 h en Argentina daría el día siguiente)
export const marcarEntregado = createAsyncThunk('pedidos/marcarEntregado', async (envioId, { getState, rejectWithValue }) => {
  const hoy = new Date().toLocaleDateString('en-CA')
  try {
    const { data } = await axios.put(`${URL}/envio/actualizarEnvio/${envioId}?fechaLlegada=${hoy}`, null, {
      headers: { Authorization: `Bearer ${getState().usuario.token}` },
    })
    return data
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos actualizar el envío.')
  }
})

const pedidoSlice = createSlice({
  name: 'pedidos',
  // Cada lista tiene su loading y error; los de arriba son los de las acciones
  // sobre un pedido (confirmarlo, marcarlo como entregado)
  initialState: {
    mios: { items: [], loading: false, error: null },
    todos: { items: [], loading: false, error: null },
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(cargarPedidos.pending, (state) => {
        state.mios.loading = true
        state.mios.error = null
      })
      .addCase(cargarPedidos.fulfilled, (state, action) => {
        state.mios.loading = false
        state.mios.items = action.payload
      })
      .addCase(cargarPedidos.rejected, (state, action) => {
        state.mios.loading = false
        state.mios.error = action.payload
      })
      .addCase(cargarTodosLosPedidos.pending, (state) => {
        state.todos.loading = true
        state.todos.error = null
      })
      .addCase(cargarTodosLosPedidos.fulfilled, (state, action) => {
        state.todos.loading = false
        state.todos.items = action.payload
      })
      .addCase(cargarTodosLosPedidos.rejected, (state, action) => {
        state.todos.loading = false
        state.todos.error = action.payload
      })
      .addCase(confirmarPedido.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(confirmarPedido.fulfilled, (state, action) => {
        state.loading = false
        state.mios.items = [...state.mios.items, action.payload]
      })
      .addCase(confirmarPedido.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(marcarEntregado.pending, (state) => {
        state.loading = true
        state.error = null
      })
      // El backend devuelve el envío actualizado: se reemplaza adentro del pedido que lo contiene
      .addCase(marcarEntregado.fulfilled, (state, action) => {
        state.loading = false
        const index = state.todos.items.findIndex((pedido) => pedido.envio?.id === action.payload.id)
        if (index !== -1) {
          const pedido = state.todos.items[index]
          state.todos.items[index] = { ...pedido, envio: { ...pedido.envio, ...action.payload } }
        }
      })
      .addCase(marcarEntregado.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(cerrarSesion, (state) => {
        state.mios = { items: [], loading: false, error: null }
        state.todos = { items: [], loading: false, error: null }
        state.loading = false
        state.error = null
      })
  },
})

export default pedidoSlice.reducer
