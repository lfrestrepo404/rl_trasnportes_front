import { fechaEnDias } from '../../shared/lib/formato'

// ─────────────────────────────────────────────────────────────
// DATOS QUEMADOS (ficticios) de vehículos / cabezotes.
// Campos: exactamente los de RF-VEH-001 y RF-VEH-002.
// Decisiones del usuario: varios propietarios sin porcentaje; sin "línea";
// conductor y tráiler se asignan en un módulo aparte (RF-VEH-004 / RF-CON-003).
// ─────────────────────────────────────────────────────────────

/** RF-VEH-002: datos de cada documento del vehículo */
export interface DocumentoVehiculo {
  id: string
  tipo: string // Tarjeta de propiedad, SOAT, … u otro configurable
  numero: string
  entidadEmisora: string // "Compañía o entidad emisora"
  fechaExpedicion: string // 'AAAA-MM-DD'
  fechaVencimiento: string // 'AAAA-MM-DD'
  archivo: string // nombre del archivo (sin API no se sube)
  observaciones: string
}

/** RF-VEH-001 */
export interface Vehiculo {
  id: number
  placa: string // única
  marca: string
  modelo: string
  anio: string
  tipoConfiguracion: string // RF no define catálogo: texto libre
  pesoVacio: string // RF no define la unidad
  propietarios: number[] // ids de propietarios
  fechaAdquisicion: string
  fechaInicioVinculacion: string
  fechaFinVinculacion: string // "si aplica"
  activo: boolean // RF-VEH-001: "un vehículo inactivo no debe estar disponible…"
  observaciones: string
  documentos: DocumentoVehiculo[]
}

/** Documentos contemplados en RF-VEH-002 (además de "otros documentos configurables"). */
export const TIPOS_DOCUMENTO_VEHICULO = [
  'Tarjeta de propiedad',
  'SOAT',
  'Revisión técnico-mecánica',
  'Póliza todo riesgo',
]

/** Crea un documento con solo algunos datos (el resto vacío). */
function doc(tipo: string, vencimientoEnDias: number | null, entidad = ''): DocumentoVehiculo {
  return {
    id: crypto.randomUUID(),
    tipo,
    numero: '',
    entidadEmisora: entidad,
    fechaExpedicion: '',
    fechaVencimiento: vencimientoEnDias === null ? '' : fechaEnDias(vencimientoEnDias),
    archivo: '',
    observaciones: '',
  }
}

/** Los 4 documentos con fechas de vencimiento de prueba (null = sin vencimiento). */
function docs(soat: number, tecno: number, poliza: number): DocumentoVehiculo[] {
  return [
    doc('Tarjeta de propiedad', null, 'Ministerio de Transporte'),
    doc('SOAT', soat, 'Seguros del Estado'),
    doc('Revisión técnico-mecánica', tecno, 'CDA Autopista'),
    doc('Póliza todo riesgo', poliza, 'Sura'),
  ]
}

export const VEHICULOS: Vehiculo[] = [
  { id: 1, placa: 'TSK482', marca: 'Kenworth', modelo: 'T800', anio: '2019', tipoConfiguracion: 'Tractocamión 3S3', pesoVacio: '9800', propietarios: [1], fechaAdquisicion: '2019-06-14', fechaInicioVinculacion: '2019-07-01', fechaFinVinculacion: '', activo: true, observaciones: '', documentos: docs(140, 200, 27) },
  { id: 2, placa: 'WFD917', marca: 'International', modelo: 'Prostar', anio: '2017', tipoConfiguracion: 'Tractocamión 3S2', pesoVacio: '9200', propietarios: [1, 2], fechaAdquisicion: '2018-02-10', fechaInicioVinculacion: '2018-03-01', fechaFinVinculacion: '', activo: true, observaciones: '', documentos: docs(95, 160, 210) },
  { id: 3, placa: 'SXT205', marca: 'Freightliner', modelo: 'Cascadia', anio: '2020', tipoConfiguracion: 'Tractocamión 3S3', pesoVacio: '9600', propietarios: [3], fechaAdquisicion: '2020-09-05', fechaInicioVinculacion: '2020-10-01', fechaFinVinculacion: '', activo: true, observaciones: '', documentos: docs(180, 12, 240) },
  { id: 4, placa: 'UPL630', marca: 'Chevrolet', modelo: 'FVR', anio: '2016', tipoConfiguracion: 'Camión sencillo', pesoVacio: '6100', propietarios: [3, 4], fechaAdquisicion: '2016-11-20', fechaInicioVinculacion: '2017-01-10', fechaFinVinculacion: '', activo: true, observaciones: 'Pendiente renovar SOAT.', documentos: docs(-2, 75, 130) },
  { id: 5, placa: 'KLM318', marca: 'Kenworth', modelo: 'T880', anio: '2022', tipoConfiguracion: 'Tractocamión 3S3', pesoVacio: '10100', propietarios: [3, 12], fechaAdquisicion: '2022-04-18', fechaInicioVinculacion: '2022-05-02', fechaFinVinculacion: '', activo: true, observaciones: '', documentos: docs(220, 300, 310) },
  { id: 6, placa: 'GHT774', marca: 'Volvo', modelo: 'FH 460', anio: '2018', tipoConfiguracion: 'Tractocamión 3S2', pesoVacio: '8900', propietarios: [6], fechaAdquisicion: '2018-08-30', fechaInicioVinculacion: '2018-09-15', fechaFinVinculacion: '', activo: true, observaciones: '', documentos: docs(60, 22, 190) },
  { id: 7, placa: 'RTV561', marca: 'Hino', modelo: '500', anio: '2015', tipoConfiguracion: 'Camión sencillo', pesoVacio: '5400', propietarios: [7], fechaAdquisicion: '2015-03-12', fechaInicioVinculacion: '2015-04-01', fechaFinVinculacion: '2025-11-30', activo: false, observaciones: 'Desvinculado por venta.', documentos: docs(-40, -10, -5) },
  { id: 8, placa: 'MNB209', marca: 'International', modelo: '7600', anio: '2014', tipoConfiguracion: 'Tractocamión 3S2', pesoVacio: '9000', propietarios: [8], fechaAdquisicion: '2014-07-22', fechaInicioVinculacion: '2014-08-05', fechaFinVinculacion: '', activo: true, observaciones: '', documentos: docs(110, 45, 170) },
  { id: 9, placa: 'QWE845', marca: 'Freightliner', modelo: 'M2 106', anio: '2021', tipoConfiguracion: 'Camión doble troque', pesoVacio: '7800', propietarios: [8], fechaAdquisicion: '2021-01-15', fechaInicioVinculacion: '2021-02-01', fechaFinVinculacion: '', activo: true, observaciones: '', documentos: docs(250, 280, 29) },
  { id: 10, placa: 'ZXC102', marca: 'Kenworth', modelo: 'T800', anio: '2016', tipoConfiguracion: 'Tractocamión 3S3', pesoVacio: '9750', propietarios: [9], fechaAdquisicion: '2016-05-09', fechaInicioVinculacion: '2016-06-01', fechaFinVinculacion: '', activo: true, observaciones: '', documentos: docs(85, 120, 150) },
  { id: 11, placa: 'POI663', marca: 'Volvo', modelo: 'VNL 670', anio: '2019', tipoConfiguracion: 'Tractocamión 3S3', pesoVacio: '9400', propietarios: [11], fechaAdquisicion: '2019-10-03', fechaInicioVinculacion: '2019-11-01', fechaFinVinculacion: '', activo: true, observaciones: '', documentos: docs(15, 210, 260) },
  { id: 12, placa: 'LKJ927', marca: 'Mercedes-Benz', modelo: 'Actros', anio: '2023', tipoConfiguracion: 'Tractocamión 3S3', pesoVacio: '9900', propietarios: [13], fechaAdquisicion: '2023-03-27', fechaInicioVinculacion: '2023-04-10', fechaFinVinculacion: '', activo: true, observaciones: '', documentos: docs(300, 330, 340) },
  { id: 13, placa: 'HGF338', marca: 'Chevrolet', modelo: 'NPR', anio: '2020', tipoConfiguracion: 'Camión sencillo', pesoVacio: '3900', propietarios: [13], fechaAdquisicion: '2020-06-11', fechaInicioVinculacion: '2020-07-01', fechaFinVinculacion: '', activo: true, observaciones: '', documentos: docs(130, 90, 100) },
  { id: 14, placa: 'DSA415', marca: 'International', modelo: 'Prostar', anio: '2018', tipoConfiguracion: 'Tractocamión 3S2', pesoVacio: '9150', propietarios: [14], fechaAdquisicion: '2018-12-01', fechaInicioVinculacion: '2019-01-07', fechaFinVinculacion: '', activo: true, observaciones: '', documentos: docs(70, 140, 55) },
]
