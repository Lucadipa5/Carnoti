import { configureStore } from '@reduxjs/toolkit'
import { persistReducer, persistStore } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import carritoReducer from './carritoSlice'
import categoriaReducer from './categoriaSlice'
import pedidoReducer from './pedidoSlice'
import productoReducer from './productoSlice'
import usuarioReducer from './usuarioSlice'

// Se persiste la sesión: el token y los datos del usuario logueado (así al recargar la página
// no se ve "Ingresá a tu cuenta" mientras se vuelven a pedir). El resto se pide al backend.
const persistedUsuarioReducer = persistReducer({
  key: 'usuario',
  storage,
  whitelist: ['token', 'actual'],
}, usuarioReducer)

export const store = configureStore({
  reducer: {
    usuario: persistedUsuarioReducer,
    productos: productoReducer,
    categorias: categoriaReducer,
    carrito: carritoReducer,
    pedidos: pedidoReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: {
      ignoredActions: [
        'persist/FLUSH',
        'persist/REHYDRATE',
        'persist/PAUSE',
        'persist/PERSIST',
        'persist/PURGE',
        'persist/REGISTER',
      ],
    },
  }),
})

export const persistor = persistStore(store)
