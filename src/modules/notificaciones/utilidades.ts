import {
  CircleAlert,
  CircleCheck,
  FileWarning,
  Upload,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import type { CategoriaNotificacion, TipoNotificacion } from './datos'

/** Ícono de cada tipo (el color se define en notificaciones.css). */
export const ICONO_POR_TIPO: Record<TipoNotificacion, LucideIcon> = {
  documento: FileWarning,
  'viaje-incompleto': CircleAlert,
  'viaje-carga': Upload,
  'viaje-finalizado': CircleCheck,
  pago: Wallet,
}

export const FILTROS_CATEGORIA: { valor: 'todas' | CategoriaNotificacion; texto: string }[] = [
  { valor: 'todas', texto: 'Todas' },
  { valor: 'documentos', texto: 'Documentos' },
  { valor: 'viajes', texto: 'Viajes' },
  { valor: 'pagos', texto: 'Pagos' },
]

const tiempoRelativo = new Intl.RelativeTimeFormat('es', { numeric: 'auto' })

/** 45 → "hace 45 minutos", 180 → "hace 3 horas", 2880 → "anteayer" */
export function haceCuanto(minutos: number) {
  if (minutos < 60) return tiempoRelativo.format(-minutos, 'minute')
  if (minutos < 60 * 24) return tiempoRelativo.format(-Math.floor(minutos / 60), 'hour')
  return tiempoRelativo.format(-Math.floor(minutos / (60 * 24)), 'day')
}

/** Grupo por día según cuándo se generó: "Hoy", "Ayer" o "Anteriores". */
export function grupoPorDia(minutosAtras: number) {
  const fecha = new Date(Date.now() - minutosAtras * 60_000)
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)
  const ayer = new Date(hoy)
  ayer.setDate(hoy.getDate() - 1)

  if (fecha >= hoy) return 'Hoy'
  if (fecha >= ayer) return 'Ayer'
  return 'Anteriores'
}
