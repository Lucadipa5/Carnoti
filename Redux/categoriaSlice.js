import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

const URL = import.meta.env.VITE_API_URL
const TODOS = 'size=1000'

// Cada thunk lleva try/catch: si Axios falla, el catch devuelve con rejectWithValue el mensaje
// que manda el ManejadorDeErrores del backend ({ mensaje }) o uno genérico si no hubo respuesta.
// Ese mensaje llega al reducer .rejected y al componente en action.payload.

export const cargarCategorias = createAsyncThunk('categorias/cargar', async (_, { rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${URL}/categorias?${TODOS}`)
    return data.content
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos cargar las categorías.')
  }
})

// Solo ADMIN. El backend rechaza nombres vacíos o repetidos (sin importar mayúsculas).
export const crearCategoria = createAsyncThunk('categorias/crear', async (nombre, { getState, rejectWithValue }) => {
  try {
    const { data } = await axios.post(`${URL}/categorias/generarCategoria`, { nombre: nombre.trim() }, {
      headers: { Authorization: `Bearer ${getState().usuario.token}` },
    })
    return data
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos crear la categoría.')
  }
})

const categoriaSlice = createSlice({
  name: 'categorias',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(cargarCategorias.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(cargarCategorias.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(cargarCategorias.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(crearCategoria.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(crearCategoria.fulfilled, (state, action) => {
        state.loading = false
        state.items = [...state.items, action.payload]
      })
      .addCase(crearCategoria.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export default categoriaSlice.reducer
