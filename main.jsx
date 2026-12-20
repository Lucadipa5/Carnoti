import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import imagenes from './data/imagenes'
import './index.css'
import { store, persistor } from './Redux/store.js'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'

// El ícono de la pestaña del navegador es el logo de Carnoti
const iconopestaña = document.querySelector("link[rel='icon']")
if (iconopestaña) iconopestaña.href = imagenes.logo

// Montaje estándar: React toma el <div id="root"> de index.html.
// BrowserRouter envuelve la app para que todas las vistas compartan el
// mismo historial y la URL refleje la pantalla actual.
ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <StrictMode>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </StrictMode>
    </PersistGate>
  </Provider>,
)
