// ─────────────────────────────────────────────────────────────
// DATOS QUEMADOS de notificaciones.
// Tipos respaldados por la base de conocimiento:
//  · documento          → RF-VEH-002, RF-CON-002, RF-PRO-001 (alertas de vencimiento)
//  · viaje-incompleto   → guía de diseño ("viajes con información incompleta")
//  · pago               → guía ("pagos pendientes") y RF-FIN-006 (obligaciones)
//  · viaje-carga        → RF-VIA-006 / RF-GAS-001 (el conductor registra información)
//  · viaje-finalizado   → RF-VIA-007 (cumplido: el administrador debe revisarlo)
// RN-012 (qué alertas y con cuánta anticipación) sigue PENDIENTE con la cliente.
// ─────────────────────────────────────────────────────────────

export type TipoNotificacion =
  | 'documento'
  | 'viaje-incompleto'
  | 'pago'
  | 'viaje-carga'
  | 'viaje-finalizado'

/** Categorías para filtrar en el menú (agrupan varios tipos). */
export type CategoriaNotificacion = 'documentos' | 'viajes' | 'pagos'

export const CATEGORIA_POR_TIPO: Record<TipoNotificacion, CategoriaNotificacion> = {
  documento: 'documentos',
  'viaje-incompleto': 'viajes',
  'viaje-carga': 'viajes',
  'viaje-finalizado': 'viajes',
  pago: 'pagos',
}

export interface Notificacion {
  id: number
  tipo: TipoNotificacion
  titulo: string
  detalle: string
  minutosAtras: number // cuándo se generó (dato de prueba relativo a "ahora")
  leida: boolean
  ruta: string // a dónde lleva al hacer clic
  urgente?: boolean // ej. documento ya vencido
}

export const NOTIFICACIONES: Notificacion[] = [
  { id: 1, tipo: 'documento', titulo: 'SOAT vencido · UPL630', detalle: 'Venció hace 2 días. El vehículo no debería salir a viaje.', minutosAtras: 45, leida: false, ruta: '/vehiculos', urgente: true },
  { id: 2, tipo: 'viaje-carga', titulo: 'Gastos registrados en viaje 0458213', detalle: 'El conductor registró 3 gastos (combustible y peajes) con soporte.', minutosAtras: 90, leida: false, ruta: '/viajes' },
  { id: 3, tipo: 'viaje-finalizado', titulo: 'Viaje 0458177 finalizado', detalle: 'Cumplido registrado. Pendiente de revisión para cierre y liquidación.', minutosAtras: 180, leida: false, ruta: '/viajes' },
  { id: 4, tipo: 'viaje-carga', titulo: 'Novedad en viaje 0458190', detalle: 'El conductor reportó una novedad en la vía Barranquilla – Medellín.', minutosAtras: 240, leida: false, ruta: '/viajes' },
  { id: 5, tipo: 'documento', titulo: 'Revisión técnico-mecánica · SXT205', detalle: 'Vence en 12 días.', minutosAtras: 60 * 7, leida: true, ruta: '/vehiculos' },
  { id: 6, tipo: 'viaje-incompleto', titulo: 'Viaje 0458301 con información incompleta', detalle: 'Falta registrar el manifiesto y las remesas.', minutosAtras: 60 * 20, leida: true, ruta: '/viajes' },
  { id: 7, tipo: 'pago', titulo: 'Pago programado para mañana', detalle: 'Liquidación viaje 0458177 · Carlos Arturo Mejía.', minutosAtras: 60 * 26, leida: true, ruta: '/finanzas' },
  { id: 8, tipo: 'documento', titulo: 'Licencia de conducción por vencer', detalle: 'Jhon Fredy Ospina · vence en 6 días.', minutosAtras: 60 * 30, leida: true, ruta: '/conductores' },
  { id: 9, tipo: 'pago', titulo: 'Cuota de obligación por vencer', detalle: 'Crédito vehículo WFD917 · vence en 5 días.', minutosAtras: 60 * 48, leida: true, ruta: '/finanzas' },
]
