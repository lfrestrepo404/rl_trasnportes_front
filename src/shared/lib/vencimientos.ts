import type { TonoEtiqueta } from '../components/EtiquetaEstado'
import { leerFecha } from './formato'

/**
 * RF-VEH-002: "alerta configurable con un mes de anticipación".
 * Un solo lugar para cambiarlo cuando la empresa lo configure (RN-012).
 */
export const DIAS_ALERTA_VENCIMIENTO = 30

const MS_POR_DIA = 24 * 60 * 60 * 1000

/** Días que faltan desde hoy hasta la fecha 'AAAA-MM-DD' (negativo = ya venció). */
export function diasHasta(fecha: string) {
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)
  return Math.round((leerFecha(fecha).getTime() - hoy.getTime()) / MS_POR_DIA)
}

/** Texto y color de la etiqueta según los días restantes (RF-VEH-002). */
export function describirVencimiento(dias: number): { texto: string; tono: TonoEtiqueta } {
  if (dias < 0) return { texto: `Vencido hace ${Math.abs(dias)} d`, tono: 'peligro' }
  if (dias === 0) return { texto: 'Vence hoy', tono: 'peligro' }
  if (dias <= DIAS_ALERTA_VENCIMIENTO) return { texto: `Vence en ${dias} d`, tono: 'advertencia' }
  return { texto: `Vigente · ${dias} d`, tono: 'exito' }
}
