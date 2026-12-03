import type { DocumentoDetallado } from '../../shared/components/BloqueDocumento'
import { fechaEnDias } from '../../shared/lib/formato'

// ─────────────────────────────────────────────────────────────
// DATOS QUEMADOS (ficticios) de conductores.
// Campos: exactamente los de RF-CON-001 y RF-CON-002.
// El vehículo asignado vive en modules/asignaciones (RF-CON-003, con historial).
// ─────────────────────────────────────────────────────────────

/** RF-CON-001 */
export interface Conductor {
  id: number
  tipoIdentificacion: string // RF no define catálogo: texto libre
  numeroIdentificacion: string // única
  nombres: string
  apellidos: string
  fechaNacimiento: string // 'AAAA-MM-DD'
  direccion: string
  ciudad: string
  telefono: string
  correo: string
  fechaIngreso: string // 'AAAA-MM-DD'
  activo: boolean // RF-CON-001: "aunque el conductor sea desactivado"
  informacionAdicionalContacto: string
  documentos: DocumentoDetallado[] // RF-CON-002 (sin entidad emisora)
}

/** Documentos contemplados en RF-CON-002 (además de "otros documentos configurables"). */
export const TIPOS_DOCUMENTO_CONDUCTOR = [
  'Cédula',
  'Licencia de conducción',
  'Soportes de seguridad social',
]

export const TIPO_LICENCIA = 'Licencia de conducción'

export function nombreConductor(c: Pick<Conductor, 'nombres' | 'apellidos'>) {
  return `${c.nombres} ${c.apellidos}`.trim()
}

/** Documento de prueba (null = sin vencimiento). */
function doc(tipo: string, vencimientoEnDias: number | null): DocumentoDetallado {
  return {
    id: crypto.randomUUID(),
    tipo,
    numero: '',
    entidadEmisora: '',
    fechaExpedicion: '',
    fechaVencimiento: vencimientoEnDias === null ? '' : fechaEnDias(vencimientoEnDias),
    archivo: '',
    observaciones: '',
  }
}

/** Los 3 documentos del RF con vencimientos de prueba para licencia y seguridad social. */
function docs(licencia: number, seguridadSocial: number): DocumentoDetallado[] {
  return [doc('Cédula', null), doc('Licencia de conducción', licencia), doc('Soportes de seguridad social', seguridadSocial)]
}

export const CONDUCTORES: Conductor[] = [
  { id: 1, tipoIdentificacion: 'CC', numeroIdentificacion: '1036654321', nombres: 'Jhon Fredy', apellidos: 'Ospina', fechaNacimiento: '1986-05-14', direccion: 'Cl. 45 # 70-22', ciudad: 'Medellín', telefono: '311 852 9630', correo: 'jfospina@correo.com', fechaIngreso: '2024-02-20', activo: true, informacionAdicionalContacto: 'Esposa: Luz Dary · 310 222 1144', documentos: docs(6, 24) },
  { id: 2, tipoIdentificacion: 'CC', numeroIdentificacion: '79123456', nombres: 'Carlos Arturo', apellidos: 'Mejía', fechaNacimiento: '1979-09-02', direccion: 'Cra. 68 # 12-40', ciudad: 'Bogotá', telefono: '300 741 2589', correo: 'camejia.conductor@correo.com', fechaIngreso: '2023-08-01', activo: true, informacionAdicionalContacto: '', documentos: docs(410, 24) },
  { id: 3, tipoIdentificacion: 'CC', numeroIdentificacion: '94456789', nombres: 'William', apellidos: 'Zapata Gil', fechaNacimiento: '1982-01-30', direccion: 'Cl. 15 # 30-08', ciudad: 'Cali', telefono: '315 369 7412', correo: '', fechaIngreso: '2024-01-10', activo: true, informacionAdicionalContacto: '', documentos: docs(-15, 24) },
  { id: 4, tipoIdentificacion: 'CC', numeroIdentificacion: '1053789456', nombres: 'Edwin Alexis', apellidos: 'Cárdenas', fechaNacimiento: '1990-11-18', direccion: 'Cra. 9 # 4-56', ciudad: 'Bucaramanga', telefono: '318 963 2580', correo: 'eacardenas@correo.com', fechaIngreso: '2022-05-25', activo: true, informacionAdicionalContacto: '', documentos: docs(520, 24) },
  { id: 5, tipoIdentificacion: 'CC', numeroIdentificacion: '72345678', nombres: 'Rafael Antonio', apellidos: 'Mendoza', fechaNacimiento: '1975-04-07', direccion: 'Cl. 72 # 46-15', ciudad: 'Barranquilla', telefono: '301 456 7893', correo: '', fechaIngreso: '2023-11-15', activo: true, informacionAdicionalContacto: 'Hermano: Luis · 300 111 2233', documentos: docs(28, 24) },
  { id: 6, tipoIdentificacion: 'CC', numeroIdentificacion: '17654321', nombres: 'José Gregorio', apellidos: 'Pabón', fechaNacimiento: '1970-12-25', direccion: 'Km 3 vía Acacías', ciudad: 'Villavicencio', telefono: '312 789 4561', correo: 'jgpabon@correo.com', fechaIngreso: '2021-09-30', activo: true, informacionAdicionalContacto: '', documentos: docs(300, 24) },
  { id: 7, tipoIdentificacion: 'CC', numeroIdentificacion: '75123987', nombres: 'Óscar Iván', apellidos: 'Giraldo', fechaNacimiento: '1984-06-19', direccion: 'Cra. 22 # 50-31', ciudad: 'Manizales', telefono: '314 258 3697', correo: '', fechaIngreso: '2024-05-02', activo: true, informacionAdicionalContacto: '', documentos: docs(180, 24) },
  { id: 8, tipoIdentificacion: 'CC', numeroIdentificacion: '1110456123', nombres: 'Luis Eduardo', apellidos: 'Rincón', fechaNacimiento: '1993-03-11', direccion: 'Cl. 42 # 5-18', ciudad: 'Ibagué', telefono: '316 147 2583', correo: 'lerincon@correo.com', fechaIngreso: '2025-01-13', activo: true, informacionAdicionalContacto: 'Disponible para asignación.', documentos: docs(700, 24) },
  { id: 9, tipoIdentificacion: 'CC', numeroIdentificacion: '80987654', nombres: 'Fabián Andrés', apellidos: 'Quintero', fechaNacimiento: '1981-08-08', direccion: 'Cra. 15 # 80-12', ciudad: 'Bogotá', telefono: '313 951 7536', correo: 'faquintero@correo.com', fechaIngreso: '2024-11-25', activo: true, informacionAdicionalContacto: '', documentos: docs(95, 24) },
  { id: 10, tipoIdentificacion: 'CC', numeroIdentificacion: '1018456987', nombres: 'Sergio Andrés', apellidos: 'Bautista', fechaNacimiento: '1995-02-27', direccion: 'Autopista Norte # 180-30', ciudad: 'Chía', telefono: '320 357 9514', correo: '', fechaIngreso: '2025-03-28', activo: true, informacionAdicionalContacto: '', documentos: docs(820, 24) },
  { id: 11, tipoIdentificacion: 'CE', numeroIdentificacion: '874512', nombres: 'Yorman José', apellidos: 'Pérez', fechaNacimiento: '1988-10-03', direccion: 'Cl. 8 # 3-41', ciudad: 'Cúcuta', telefono: '317 654 9873', correo: '', fechaIngreso: '2022-02-14', activo: false, informacionAdicionalContacto: 'Retirado en octubre.', documentos: docs(-60, -45) },
]
