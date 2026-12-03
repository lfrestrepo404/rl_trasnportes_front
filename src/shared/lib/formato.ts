// Formatos colombianos reutilizables en toda la app.

const pesos = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

/** 4850000 → "$ 4.850.000" */
export function formatearCOP(valor: number) {
  return pesos.format(valor)
}

const fechaCorta = new Intl.DateTimeFormat('es-CO', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
})

/** Date → "02 dic 2026" */
export function formatearFecha(fecha: Date) {
  return fechaCorta.format(fecha)
}

/** Documento de identidad tal como se registró: ('CC', '1020345678') → "CC 1020345678" */
export function formatearIdentificacion(tipo: string, numero: string) {
  return `${tipo} ${numero}`.trim()
}

/** "Martha Lucía Gómez" → "MG" */
export function iniciales(nombre: string) {
  return nombre
    .split(' ')
    .filter(Boolean)
    .filter((_, i, partes) => i === 0 || i === partes.length - 1) // primera y última palabra
    .map((palabra) => palabra[0].toUpperCase())
    .join('')
}

/** Fecha de hoy + n días (n negativo = días atrás). Útil para datos de prueba. */
export function enDias(n: number) {
  const fecha = new Date()
  fecha.setDate(fecha.getDate() + n)
  return fecha
}

/** Igual que enDias, pero en texto 'AAAA-MM-DD' (formato de los <input type="date">). */
export function fechaEnDias(n: number) {
  const f = enDias(n)
  const mes = String(f.getMonth() + 1).padStart(2, '0')
  const dia = String(f.getDate()).padStart(2, '0')
  return `${f.getFullYear()}-${mes}-${dia}`
}

/** Convierte 'AAAA-MM-DD' en Date (hora local, sin desfase de zona horaria). */
export function leerFecha(texto: string) {
  const [anio, mes, dia] = texto.split('-').map(Number)
  return new Date(anio, mes - 1, dia)
}
