// Validación "de mentira" de una tarjeta: solo revisa que los datos tengan el formato correcto.
// No cobra nada ni manda los datos a ningún lado (al backend solo va débito o crédito).

export const soloDigitos = (texto) => texto.replace(/\D/g, '')

// "4111111111111111" -> "4111 1111 1111 1111"
export const formatearNumeroTarjeta = (texto) => soloDigitos(texto).slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')

// "0828" -> "08/28"
export const formatearVencimiento = (texto) => {
  const digitos = soloDigitos(texto).slice(0, 4)
  return digitos.length > 2 ? `${digitos.slice(0, 2)}/${digitos.slice(2)}` : digitos
}

// Devuelve un objeto con los errores por campo (vacío si la tarjeta es válida)
export const validarTarjeta = ({ tipo, numero, titular, vencimiento, cvv }, hoy = new Date()) => {
  const errores = {}
  const digitos = soloDigitos(numero)

  if (!tipo) errores.tipo = 'Elegí débito o crédito.'

  if (digitos.length !== 16) errores.numero = 'El número tiene que tener 16 dígitos.'

  if (titular.trim().length < 3) errores.titular = 'Ingresá el nombre como figura en la tarjeta.'
  else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ' ]+$/.test(titular.trim())) errores.titular = 'El nombre solo puede tener letras.'

  const [mes, anio] = vencimiento.split('/').map(Number)
  if (!/^\d{2}\/\d{2}$/.test(vencimiento) || mes < 1 || mes > 12) {
    errores.vencimiento = 'Usá el formato MM/AA.'
  } else {
    // La tarjeta vale hasta el último día del mes de vencimiento
    const finDelMes = new Date(2000 + anio, mes, 0, 23, 59, 59)
    if (finDelMes < hoy) errores.vencimiento = 'La tarjeta está vencida.'
  }

  if (!/^\d{3}$/.test(cvv)) errores.cvv = 'El código de seguridad tiene 3 dígitos.'

  return errores
}
