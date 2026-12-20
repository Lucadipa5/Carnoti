// Funciones de ayuda para mostrar precios y pesos

export const formatearPrecio = (valor) => `$ ${Math.round(valor).toLocaleString('es-AR')}`

// Mismo cálculo que Producto.getPrecioConDescuento() del backend.
// Se usa para las vistas previas, antes de que el producto exista en el backend.
export const calcularPrecioConDescuento = (precio, descuento) => {
  if (!descuento || descuento <= 0) return precio
  if (descuento >= 100) return 0
  return Math.round((precio * (100 - descuento)) / 100)
}

// Precio que se cobra: el backend lo manda calculado (precioConDescuento)
// y es el que usa al crear el pedido, así lo publicado coincide con lo cobrado.
export const precioFinal = (producto) =>
  producto.precioConDescuento ?? calcularPrecioConDescuento(producto.precio, producto.descuento)

// El IVA ya está incluido en los precios publicados: esto solo lo discrimina
export const IVA = 0.21
export const ivaIncluido = (total) => Math.round((total * IVA) / (1 + IVA))

export const formatearPeso = (gramos) => {
  if (gramos >= 1000) return `${(gramos / 1000).toLocaleString('es-AR')} kg`
  return `${gramos} g`
}

export const iniciales = (nombre, apellido) =>
  `${(nombre || '?').charAt(0)}${(apellido || '').charAt(0)}`.toUpperCase()

// --- Helpers para leer un producto tal como lo devuelve el backend ---

// Imagen del producto. El backend guarda las fotos en Base64 (campo "imagen"
// + "tipoContenido"); las fotos que recién subiste en "Publicar" tienen "url".
export const imagenProducto = (producto, indice = 0) => {
  const foto = producto?.imagenes?.[indice]
  if (!foto) return ''
  if (foto.url) return foto.url
  if (foto.imagen) return `data:${foto.tipoContenido};base64,${foto.imagen}`
  return ''
}

// Vendedor que publicó el corte (relación usuarioPublicador del backend)
export const nombreVendedor = (producto) => producto?.usuarioPublicador?.nombreUsuario || ''

// Primera categoría del producto (el backend las trae como lista)
export const categoriaProducto = (producto) => producto?.categorias?.[0]?.nombre || ''

// Si el producto pertenece a una categoría con ese nombre
export const tieneCategoria = (producto, nombre) =>
  (producto?.categorias || []).some((categoria) => categoria.nombre === nombre)
