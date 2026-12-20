import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { confirmarPedido } from './pedidoSlice'
import { cerrarSesion } from './usuarioSlice'

// Carrito: las líneas del carrito del usuario logueado. Absorbe lo que antes era
// detalleCarritoSlice (agregar, cambiar cantidad y quitar son operaciones sobre sus líneas).

const URL = import.meta.env.VITE_API_URL

// Cada thunk lleva try/catch: si Axios falla, el catch devuelve con rejectWithValue el mensaje
// que manda el ManejadorDeErrores del backend ({ mensaje }) o uno genérico si no hubo respuesta.
// Ese mensaje llega al reducer .rejected y al componente en action.payload.

export const cargarCarrito = createAsyncThunk('carrito/cargar', async (_, { getState, rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${URL}/carritos/mi-carrito`, {
      headers: { Authorization: `Bearer ${getState().usuario.token}` },
    })
    return data.detallesCarrito
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos cargar el carrito.')
  }
})

// Que haya sesión y que el corte no sea propio lo revisa el componente antes de despachar
// (y lo avisa con mostrarAviso)
export const agregarAlCarrito = createAsyncThunk('carrito/agregar', async ({ producto, cantidad = 1 }, { getState, rejectWithValue }) => {
  try {
    const { data } = await axios.post(`${URL}/detallesCarrito/generarDetalleCarrito`, { idProducto: producto.id, cantidad }, {
      headers: { Authorization: `Bearer ${getState().usuario.token}` },
    })
    return data
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos agregar el producto al carrito.')
  }
})

export const cambiarCantidad = createAsyncThunk('carrito/cambiarCantidad', async ({ detalleId, cantidad }, { getState, rejectWithValue }) => {
  try {
    const { data } = await axios.put(`${URL}/detallesCarrito/cambiarCantidad/${detalleId}`, { cantidad }, {
      headers: { Authorization: `Bearer ${getState().usuario.token}` },
    })
    return data
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos actualizar la cantidad.')
  }
})

export const quitarDelCarrito = createAsyncThunk('carrito/quitar', async (detalleId, { getState, rejectWithValue }) => {
  try {
    await axios.delete(`${URL}/detallesCarrito/eliminarDetalleCarrito/${detalleId}`, {
      headers: { Authorization: `Bearer ${getState().usuario.token}` },
    })
    return detalleId
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos quitar el producto del carrito.')
  }
})

// Vuelve a agregar los productos de un pedido anterior. Van de a uno (todos tocan el mismo
// carrito) y se junta cuáles fallaron y por qué (sin stock, pausados, etc.): el motivo llega
// en el payload del agregarAlCarrito rechazado. El componente decide qué avisar.
export const volverAComprar = createAsyncThunk('carrito/volverAComprar', async (pedido, { dispatch, rejectWithValue }) => {
  try {
    const items = pedido.items.filter((item) => item.productoId)
    let fallidos = []
    for (const item of items) {
      const resultado = await dispatch(agregarAlCarrito({ producto: { id: item.productoId }, cantidad: item.cantidad }))
      if (resultado.error) fallidos = [...fallidos, `${item.nombre} (${resultado.payload})`]
    }
    return { cantidad: items.length, fallidos }
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos volver a agregar los productos.')
  }
})

const carritoSlice = createSlice({
  name: 'carrito',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(cargarCarrito.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(cargarCarrito.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(cargarCarrito.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(agregarAlCarrito.pending, (state) => {
        state.loading = true
        state.error = null
      })
      // Si el producto ya estaba, el backend suma la cantidad en la misma línea
      .addCase(agregarAlCarrito.fulfilled, (state, action) => {
        state.loading = false
        const index = state.items.findIndex((item) => item.id === action.payload.id)
        if (index !== -1) state.items[index] = action.payload
        else state.items = [...state.items, action.payload]
      })
      .addCase(agregarAlCarrito.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(cambiarCantidad.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(cambiarCantidad.fulfilled, (state, action) => {
        state.loading = false
        const index = state.items.findIndex((item) => item.id === action.payload.id)
        if (index !== -1) state.items[index] = action.payload
      })
      .addCase(cambiarCantidad.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(quitarDelCarrito.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(quitarDelCarrito.fulfilled, (state, action) => {
        state.loading = false
        state.items = state.items.filter((item) => item.id !== action.payload)
      })
      .addCase(quitarDelCarrito.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Las líneas ya se actualizaron con cada agregarAlCarrito.fulfilled
      .addCase(volverAComprar.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(volverAComprar.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(volverAComprar.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Al confirmar el pedido el backend vacía el carrito
      .addCase(confirmarPedido.fulfilled, (state) => {
        state.items = []
      })
      .addCase(cerrarSesion, (state) => {
        state.items = []
        state.loading = false
        state.error = null
      })
  },
})

export default carritoSlice.reducer
