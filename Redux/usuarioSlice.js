import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

// Usuario: la sesión (token), los datos del usuario logueado y, para el ADMIN,
// la lista de todos los usuarios. Absorbe lo que antes era authSlice.

const URL = import.meta.env.VITE_API_URL
const TODOS = 'size=1000'

// Cada thunk lleva try/catch: si Axios falla, el catch devuelve con rejectWithValue el mensaje
// que manda el ManejadorDeErrores del backend ({ mensaje }) o uno genérico si no hubo respuesta.
// Ese mensaje llega al reducer .rejected y al componente en action.payload.

// Login: pide el token y con él los datos completos del usuario (id, rol, dirección...)
export const iniciarSesion = createAsyncThunk('usuario/iniciarSesion', async ({ email, contraseña }, { rejectWithValue }) => {
  try {
    const { data } = await axios.post(`${URL}/api/v1/auth/authenticate`, { email, contraseña })
    const { data: usuario } = await axios.get(`${URL}/usuarios/yo`, {
      headers: { Authorization: `Bearer ${data.access_token}` },
    })
    return { token: data.access_token, usuario }
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos iniciar sesión. Revisá tu email y contraseña.')
  }
})

// Registro: crea la cuenta (siempre como USER) y deja la sesión iniciada
export const registrarse = createAsyncThunk('usuario/registrarse', async ({ perfil, contraseña }, { rejectWithValue }) => {
  try {
    const { data } = await axios.post(`${URL}/api/v1/auth/register`, {
      nombreUsuario: perfil.nombreUsuario,
      dni: Number(perfil.dni),
      nombre: perfil.nombre,
      apellido: perfil.apellido,
      email: perfil.email,
      contraseña,
      direccion: perfil.direccion,
    })
    const { data: usuario } = await axios.get(`${URL}/usuarios/yo`, {
      headers: { Authorization: `Bearer ${data.access_token}` },
    })
    return { token: data.access_token, usuario }
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos crear la cuenta.')
  }
})

// Datos del usuario logueado. Si el token venció (dura 24 h) o un ADMIN dio de baja la cuenta,
// el backend responde 401/403: se cierra la sesión en vez de seguir mostrándolo como logueado.
export const cargarUsuario = createAsyncThunk('usuario/cargar', async (_, { getState, dispatch, rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${URL}/usuarios/yo`, {
      headers: { Authorization: `Bearer ${getState().usuario.token}` },
    })
    return data
  } catch (error) {
    const status = error.response?.status
    if (status === 401 || status === 403) {
      dispatch(cerrarSesion())
      return rejectWithValue('Tu sesión venció o tu cuenta fue dada de baja. Volvé a ingresar.')
    }
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos cargar tus datos.')
  }
})

// Panel de ADMIN: todos los usuarios
export const cargarUsuarios = createAsyncThunk('usuario/cargarTodos', async (_, { getState, rejectWithValue }) => {
  try {
    const { data } = await axios.get(`${URL}/usuarios?${TODOS}`, {
      headers: { Authorization: `Bearer ${getState().usuario.token}` },
    })
    return data.content
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos cargar los usuarios.')
  }
})

// El backend solo deja cambiar la dirección y la contraseña del propio usuario
export const actualizarDireccion = createAsyncThunk('usuario/actualizarDireccion', async (direccion, { getState, rejectWithValue }) => {
  const { token, actual } = getState().usuario
  try {
    const { data } = await axios.put(`${URL}/usuarios/actualizarUsuario/${actual.id}`, { direccion }, {
      headers: { Authorization: `Bearer ${token}` },
    })
    return data
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos actualizar tus datos.')
  }
})

export const cambiarContraseña = createAsyncThunk('usuario/cambiarContraseña', async (contraseña, { getState, rejectWithValue }) => {
  const { token, actual } = getState().usuario
  try {
    await axios.put(`${URL}/usuarios/actualizarUsuario/${actual.id}`, { contraseña }, {
      headers: { Authorization: `Bearer ${token}` },
    })
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos cambiar la contraseña.')
  }
})

// Dar de baja (banear) o reactivar una cuenta. Solo ADMIN.
export const cambiarEstadoUsuario = createAsyncThunk('usuario/cambiarEstado', async ({ usuario, autorizado }, { getState, rejectWithValue }) => {
  try {
    const { data } = await axios.patch(`${URL}/usuarios/eliminarUsuario/${usuario.id}`, { autorizado }, {
      headers: { Authorization: `Bearer ${getState().usuario.token}` },
    })
    return data
  } catch (error) {
    return rejectWithValue(error.response?.data?.mensaje || 'No pudimos cambiar el estado del usuario.')
  }
})

const usuarioSlice = createSlice({
  name: 'usuario',
  // loading y error de arriba son los del usuario logueado y sus acciones (login, registro,
  // actualizar datos, cambiar estado de una cuenta); todos tiene los suyos para la lista del ADMIN
  initialState: {
    token: null,
    actual: null,
    loading: false,
    error: null,
    todos: { items: [], loading: false, error: null },
  },
  reducers: {
    // Los demás slices escuchan esta acción para borrar los datos del usuario que se fue
    cerrarSesion(state) {
      state.token = null
      state.actual = null
      state.loading = false
      state.error = null
      state.todos = { items: [], loading: false, error: null }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(iniciarSesion.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(iniciarSesion.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.actual = action.payload.usuario
      })
      .addCase(iniciarSesion.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(registrarse.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(registrarse.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.actual = action.payload.usuario
      })
      .addCase(registrarse.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(cargarUsuario.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(cargarUsuario.fulfilled, (state, action) => {
        state.loading = false
        state.actual = action.payload
      })
      .addCase(cargarUsuario.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(cargarUsuarios.pending, (state) => {
        state.todos.loading = true
        state.todos.error = null
      })
      .addCase(cargarUsuarios.fulfilled, (state, action) => {
        state.todos.loading = false
        state.todos.items = action.payload
      })
      .addCase(cargarUsuarios.rejected, (state, action) => {
        state.todos.loading = false
        state.todos.error = action.payload
      })
      .addCase(actualizarDireccion.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(actualizarDireccion.fulfilled, (state, action) => {
        state.loading = false
        state.actual = action.payload
      })
      .addCase(actualizarDireccion.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(cambiarContraseña.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(cambiarContraseña.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(cambiarContraseña.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(cambiarEstadoUsuario.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(cambiarEstadoUsuario.fulfilled, (state, action) => {
        state.loading = false
        const index = state.todos.items.findIndex((u) => u.id === action.payload.id)
        if (index !== -1) state.todos.items[index] = action.payload
      })
      .addCase(cambiarEstadoUsuario.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { cerrarSesion } = usuarioSlice.actions
export default usuarioSlice.reducer
