import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { cerrarSesion } from './usuarioSlice'

// Producto: el catálogo público, las publicaciones del usuario, todas las publicaciones
// (panel ADMIN) y el borrador de "Publicar". Absorbe lo que antes era catalogoSlice.

const URL = import.meta.env.VITE_API_URL
const TODOS = 'size=1000'

// Cada thunk lleva try/catch: si Axios falla, el catch devuelve con rejectWithValue el mensaje
// que manda el ManejadorDeErrores del backend ({ mensaje }) o uno genérico si no hubo respuesta.
// Ese mensaje llega al reducer .rejected y al componente en action.payload.

// Catálogo público: el backend solo trae lo que está a la venta
export const cargarCatalogo = createAsyncThunk('productos/cargarCatalogo', async (_, { rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${URL}/productos?${TODOS}`)
    return data.content
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos cargar el catálogo.')
  }
})

// Publicaciones del usuario logueado (incluye pausadas y sin stock)
export const cargarMisProductos = createAsyncThunk('productos/cargarMisProductos', async (_, { getState, rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${URL}/productos/mis-productos?${TODOS}`, {
      headers: { Authorization: `Bearer ${getState().usuario.token}` },
    })
    return data.content
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos cargar tus publicaciones.')
  }
})

// Panel de ADMIN: todas las publicaciones
export const cargarTodosLosProductos = createAsyncThunk('productos/cargarTodos', async (_, { getState, rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${URL}/productos/todos?${TODOS}`, {
      headers: { Authorization: `Bearer ${getState().usuario.token}` },
    })
    return data.content
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos cargar las publicaciones.')
  }
})

// Crea el producto y después sube las fotos (cada una es un registro distinto, por eso van en paralelo).
// Si falla la creación, el catch lo rechaza. Las fotos se esperan con allSettled: si una falla,
// el corte ya quedó publicado, así que se devuelve igual con el motivo de la foto.
export const publicarProducto = createAsyncThunk('productos/publicar', async (datos, { getState, rejectWithValue }) => {
  const { usuario, categorias } = getState()
  const categoria = categorias.items.find((item) => item.nombre === datos.categoria)
  let producto
  try {
    const respuesta = await axios.post(`${URL}/productos/generarProducto`, {
      nombre: datos.nombre.trim(),
      descripcion: datos.descripcion.trim(),
      peso: Number(datos.peso),
      precio: Number(datos.precio),
      stock: Number(datos.stock),
      descuento: Number(datos.descuento) || 0,
      categoriaId: categoria ? categoria.id : null,
    }, {
      headers: { Authorization: `Bearer ${usuario.token}` },
    })
    producto = respuesta.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos publicar el corte.')
  }
  const resultados = await Promise.allSettled(datos.fotos.filter((foto) => foto.file).map((foto) => {
    const formulario = new FormData()
    formulario.append('image', foto.file)
    if (foto.nombre) formulario.append('nombre', foto.nombre)
    return axios.post(`${URL}/productos/${producto.id}/imagenes`, formulario, {
      headers: { Authorization: `Bearer ${usuario.token}` },
    })
  }))
  const fotoFallida = resultados.find((resultado) => resultado.status === 'rejected')
  const errorFotos = fotoFallida ? fotoFallida.reason.response?.data?.mensaje || 'No pudimos subir la foto.' : null
  return { producto, errorFotos }
})

// Manda solo los campos que cambiaron, de a uno: todos guardan el mismo producto y el backend
// tiene control de concurrencia (@Version). En paralelo se pisarían y alguno fallaría con 409.
export const editarPublicacion = createAsyncThunk('productos/editar', async ({ producto, cambios }, { getState, rejectWithValue }) => {
  const token = getState().usuario.token
  let pedidos = []
  if (cambios.precio !== producto.precio) pedidos = [...pedidos, ['cambiarPrecio', { precio: cambios.precio }]]
  if (cambios.descripcion !== producto.descripcion) pedidos = [...pedidos, ['cambiarDescripcion', { descripcion: cambios.descripcion }]]
  if (cambios.stock !== producto.stock) pedidos = [...pedidos, ['cambiarStock', { stock: cambios.stock }]]
  if (cambios.descuento !== (producto.descuento || 0)) pedidos = [...pedidos, ['cambiarDescuento', { descuento: cambios.descuento }]]
  try {
    let actualizado = producto
    for (const [endpoint, datos] of pedidos) {
      const { data } = await axios.put(`${URL}/productos/${endpoint}/${producto.id}`, datos, {
        headers: { Authorization: `Bearer ${token}` },
      })
      actualizado = data
    }
    return actualizado
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos guardar los cambios.')
  }
})

// Pausa o reactiva la publicación (el stock no se toca)
export const pausarPublicacion = createAsyncThunk('productos/pausar', async ({ producto, pausado }, { getState, rejectWithValue }) => {
  try {
    const { data } = await axios.patch(`${URL}/productos/pausarProducto/${producto.id}`, { pausado }, {
      headers: { Authorization: `Bearer ${getState().usuario.token}` },
    })
    return data
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos cambiar el estado de la publicación.')
  }
})

const productoSlice = createSlice({
  name: 'productos',
  // Cada lista tiene su loading y error; los de arriba son los de las acciones
  // sobre una publicación (publicar, editar, pausar)
  initialState: {
    catalogo: { items: [], loading: false, error: null },
    mios: { items: [], loading: false, error: null },
    todos: { items: [], loading: false, error: null },
    borrador: null,
    loading: false,
    error: null,
  },
  reducers: {
    // Las fotos (objetos File) no se guardan: Redux solo admite datos serializables.
    // Al retomar el borrador hay que elegirlas de nuevo.
    guardarBorrador(state, action) {
      if (!action.payload) {
        state.borrador = null
        return
      }
      const campos = { ...action.payload }
      delete campos.fotos
      state.borrador = campos
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(cargarCatalogo.pending, (state) => {
        state.catalogo.loading = true
        state.catalogo.error = null
      })
      .addCase(cargarCatalogo.fulfilled, (state, action) => {
        state.catalogo.loading = false
        state.catalogo.items = action.payload
      })
      .addCase(cargarCatalogo.rejected, (state, action) => {
        state.catalogo.loading = false
        state.catalogo.error = action.payload
      })
      .addCase(cargarMisProductos.pending, (state) => {
        state.mios.loading = true
        state.mios.error = null
      })
      .addCase(cargarMisProductos.fulfilled, (state, action) => {
        state.mios.loading = false
        state.mios.items = action.payload
      })
      .addCase(cargarMisProductos.rejected, (state, action) => {
        state.mios.loading = false
        state.mios.error = action.payload
      })
      .addCase(cargarTodosLosProductos.pending, (state) => {
        state.todos.loading = true
        state.todos.error = null
      })
      .addCase(cargarTodosLosProductos.fulfilled, (state, action) => {
        state.todos.loading = false
        state.todos.items = action.payload
      })
      .addCase(cargarTodosLosProductos.rejected, (state, action) => {
        state.todos.loading = false
        state.todos.error = action.payload
      })
      .addCase(publicarProducto.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(publicarProducto.fulfilled, (state, action) => {
        state.loading = false
        state.mios.items = [...state.mios.items, action.payload.producto]
        state.borrador = null
      })
      .addCase(publicarProducto.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(editarPublicacion.pending, (state) => {
        state.loading = true
        state.error = null
      })
      // Un ADMIN puede editar o pausar la publicación de otro vendedor: por eso se busca
      // en las dos listas y se reemplaza solo donde está (el catálogo se vuelve a pedir al entrar)
      .addCase(editarPublicacion.fulfilled, (state, action) => {
        state.loading = false
        const indexMios = state.mios.items.findIndex((p) => p.id === action.payload.id)
        if (indexMios !== -1) state.mios.items[indexMios] = action.payload
        const indexTodos = state.todos.items.findIndex((p) => p.id === action.payload.id)
        if (indexTodos !== -1) state.todos.items[indexTodos] = action.payload
      })
      .addCase(editarPublicacion.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(pausarPublicacion.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(pausarPublicacion.fulfilled, (state, action) => {
        state.loading = false
        const indexMios = state.mios.items.findIndex((p) => p.id === action.payload.id)
        if (indexMios !== -1) state.mios.items[indexMios] = action.payload
        const indexTodos = state.todos.items.findIndex((p) => p.id === action.payload.id)
        if (indexTodos !== -1) state.todos.items[indexTodos] = action.payload
      })
      .addCase(pausarPublicacion.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(cerrarSesion, (state) => {
        state.mios = { items: [], loading: false, error: null }
        state.todos = { items: [], loading: false, error: null }
        state.borrador = null
        state.loading = false
        state.error = null
      })
  },
})

export const { guardarBorrador } = productoSlice.actions
export default productoSlice.reducer
