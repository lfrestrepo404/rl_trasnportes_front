// ─────────────────────────────────────────────────────────────
// DATOS QUEMADOS de asignaciones vehículo ↔ tráiler (RF-VEH-004).
// Este módulo se construirá en su propio paso (flujo: "Asignar vehículo y
// tráiler al conductor"). Por ahora solo se CONSULTA la asignación vigente
// desde tráileres (RF-VEH-004: "consultable desde ambos registros").
// ─────────────────────────────────────────────────────────────

export interface AsignacionVehiculoTrailer {
  id: number
  vehiculoId: number
  trailerId: number
  fechaInicio: string // 'AAAA-MM-DD'
  fechaFin: string // vacío = vigente
  observaciones: string
}

export const ASIGNACIONES_VEHICULO_TRAILER: AsignacionVehiculoTrailer[] = [
  { id: 1, vehiculoId: 1, trailerId: 1, fechaInicio: '2024-02-01', fechaFin: '', observaciones: '' },
  { id: 2, vehiculoId: 2, trailerId: 2, fechaInicio: '2023-07-15', fechaFin: '', observaciones: '' },
  { id: 3, vehiculoId: 3, trailerId: 3, fechaInicio: '2024-11-03', fechaFin: '', observaciones: '' },
  { id: 4, vehiculoId: 5, trailerId: 4, fechaInicio: '2025-01-20', fechaFin: '', observaciones: '' },
  { id: 5, vehiculoId: 6, trailerId: 5, fechaInicio: '2022-05-10', fechaFin: '2025-06-30', observaciones: 'Cambio de tráiler' },
  { id: 6, vehiculoId: 6, trailerId: 6, fechaInicio: '2025-07-01', fechaFin: '', observaciones: '' },
  { id: 7, vehiculoId: 8, trailerId: 7, fechaInicio: '2021-09-01', fechaFin: '', observaciones: '' },
  { id: 8, vehiculoId: 10, trailerId: 8, fechaInicio: '2024-04-12', fechaFin: '', observaciones: '' },
  { id: 9, vehiculoId: 11, trailerId: 9, fechaInicio: '2023-12-01', fechaFin: '', observaciones: '' },
  { id: 10, vehiculoId: 12, trailerId: 10, fechaInicio: '2025-03-18', fechaFin: '', observaciones: '' },
]

/** Asignación vigente (sin fecha de fin) de un tráiler, si existe. */
export function vigenteDeTrailer(lista: AsignacionVehiculoTrailer[], trailerId: number) {
  return lista.find((a) => a.trailerId === trailerId && !a.fechaFin)
}

/** Asignación vigente de un vehículo (qué tráiler lleva hoy), si existe. */
export function vigenteDeVehiculo(lista: AsignacionVehiculoTrailer[], vehiculoId: number) {
  return lista.find((a) => a.vehiculoId === vehiculoId && !a.fechaFin)
}

/**
 * Cambia el cabezote de un tráiler conservando el historial (RF-VEH-004):
 * cierra la asignación vigente con fecha de fin y crea una nueva.
 * Devuelve la lista NUEVA (no modifica la recibida).
 */
export function cambiarCabezote(
  lista: AsignacionVehiculoTrailer[],
  trailerId: number,
  vehiculoId: number | null,
  desde: string,
): AsignacionVehiculoTrailer[] {
  const vigente = vigenteDeTrailer(lista, trailerId)
  if ((vigente?.vehiculoId ?? null) === vehiculoId) return lista // no cambió nada

  // 1. Cerrar la vigente (si había)
  let nueva = lista.map((a) => (a === vigente ? { ...a, fechaFin: desde } : a))

  // 2. Abrir la nueva (si se eligió un cabezote)
  if (vehiculoId !== null) {
    const id = Math.max(0, ...lista.map((a) => a.id)) + 1
    nueva = [...nueva, { id, vehiculoId, trailerId, fechaInicio: desde, fechaFin: '', observaciones: '' }]
  }
  return nueva
}
