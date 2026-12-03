import type { DocumentoSimple } from '../../shared/components/DocumentosSimples'
import { fechaEnDias } from '../../shared/lib/formato'

// ─────────────────────────────────────────────────────────────
// DATOS QUEMADOS (ficticios) de tráileres / semirremolques.
// Campos: exactamente los de RF-VEH-003.
// Decisiones del usuario: UN propietario; documentación como lista libre
// simple (nombre, archivo, vencimiento). La asociación con el cabezote
// se gestiona en el módulo de asignaciones (RF-VEH-004).
// ─────────────────────────────────────────────────────────────

export interface Trailer {
  id: number
  placa: string // única
  propietarioId: number | null
  marca: string
  modelo: string
  tipoConfiguracion: string // RF no define catálogo: texto libre
  fechaAdquisicion: string // 'AAAA-MM-DD'
  activo: boolean // RF-VEH-003: "un tráiler inactivo no debe estar disponible…"
  documentos: DocumentoSimple[]
  observaciones: string
}

function documento(nombre: string, vencimientoEnDias: number | null): DocumentoSimple {
  return {
    id: crypto.randomUUID(),
    nombre,
    archivo: '',
    vencimiento: vencimientoEnDias === null ? '' : fechaEnDias(vencimientoEnDias),
  }
}

export const TRAILERS: Trailer[] = [
  { id: 1, placa: 'R45821', propietarioId: 1, marca: 'Randon', modelo: 'SR PL', tipoConfiguracion: 'Semirremolque plataforma', fechaAdquisicion: '2019-08-02', activo: true, documentos: [documento('Tarjeta de registro', null)], observaciones: '' },
  { id: 2, placa: 'R39074', propietarioId: 2, marca: 'Fruehauf', modelo: 'Furgón 40', tipoConfiguracion: 'Semirremolque furgón', fechaAdquisicion: '2018-03-11', activo: true, documentos: [documento('Tarjeta de registro', null)], observaciones: '' },
  { id: 3, placa: 'R51236', propietarioId: 3, marca: 'Tecnoremolques', modelo: 'TR-3E', tipoConfiguracion: 'Semirremolque plataforma', fechaAdquisicion: '2020-10-20', activo: true, documentos: [], observaciones: '' },
  { id: 4, placa: 'R60412', propietarioId: 12, marca: 'Randon', modelo: 'SR Granelero', tipoConfiguracion: 'Semirremolque granelero', fechaAdquisicion: '2022-05-09', activo: true, documentos: [documento('Póliza', 18)], observaciones: '' },
  { id: 5, placa: 'R28853', propietarioId: 6, marca: 'Inmeval', modelo: 'Cama baja', tipoConfiguracion: 'Semirremolque cama baja', fechaAdquisicion: '2016-02-14', activo: false, documentos: [], observaciones: 'Fuera de servicio desde junio.' },
  { id: 6, placa: 'R57190', propietarioId: 6, marca: 'Fruehauf', modelo: 'Furgón 45', tipoConfiguracion: 'Semirremolque furgón', fechaAdquisicion: '2025-06-20', activo: true, documentos: [documento('Tarjeta de registro', null)], observaciones: '' },
  { id: 7, placa: 'R33467', propietarioId: 8, marca: 'Trailers de Colombia', modelo: 'Tanque 9000', tipoConfiguracion: 'Semirremolque tanque', fechaAdquisicion: '2017-11-30', activo: true, documentos: [documento('Certificado de calibración', -6)], observaciones: '' },
  { id: 8, placa: 'R49921', propietarioId: 9, marca: 'Randon', modelo: 'SR PL', tipoConfiguracion: 'Semirremolque plataforma', fechaAdquisicion: '2021-04-05', activo: true, documentos: [], observaciones: '' },
  { id: 9, placa: 'R52708', propietarioId: 11, marca: 'Tecnoremolques', modelo: 'TR-Furgón', tipoConfiguracion: 'Semirremolque furgón', fechaAdquisicion: '2023-11-15', activo: true, documentos: [documento('Tarjeta de registro', null)], observaciones: '' },
  { id: 10, placa: 'R63350', propietarioId: 13, marca: 'Randon', modelo: 'SR Refrigerado', tipoConfiguracion: 'Semirremolque refrigerado', fechaAdquisicion: '2025-03-01', activo: true, documentos: [documento('Póliza', 220)], observaciones: '' },
  { id: 11, placa: 'R41185', propietarioId: 14, marca: 'Inmeval', modelo: 'Plataforma 3E', tipoConfiguracion: 'Semirremolque plataforma', fechaAdquisicion: '2019-01-25', activo: true, documentos: [], observaciones: 'Disponible para asignación.' },
  { id: 12, placa: 'R36602', propietarioId: null, marca: 'Fruehauf', modelo: 'Plataforma', tipoConfiguracion: 'Semirremolque plataforma', fechaAdquisicion: '2015-07-07', activo: true, documentos: [], observaciones: '' },
]
