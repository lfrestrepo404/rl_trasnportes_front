import { GASTOS_POR_CATEGORIA, VIAJES_DEL_MES } from './datos'

// Cálculos de los indicadores a partir de los datos.
// Son funciones puras: reciben datos y devuelven un número, sin tocar la pantalla.

/** Ingresos del mes: suma del valor de los viajes que no fueron cancelados. */
export function ingresosDelMes() {
  return VIAJES_DEL_MES
    .filter((viaje) => viaje.estado !== 'Cancelado') // 1. quita los cancelados
    .reduce((suma, viaje) => suma + viaje.valor, 0)   // 2. suma los valores
}

/** Gastos del mes: suma de todas las categorías. */
export function gastosDelMes() {
  return GASTOS_POR_CATEGORIA.reduce((suma, gasto) => suma + gasto.valor, 0)
}

/** Viajes en la carretera: en ejecución o con novedad. */
export function viajesEnCurso() {
  return VIAJES_DEL_MES.filter((v) => v.estado === 'En ejecución' || v.estado === 'Con novedad').length
}

/** Finalizados que todavía no se han liquidado. */
export function pendientesDeLiquidacion() {
  return VIAJES_DEL_MES.filter((v) => v.estado === 'Finalizado' && !v.liquidado).length
}
