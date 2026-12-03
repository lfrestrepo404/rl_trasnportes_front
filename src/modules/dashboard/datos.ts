import { enDias } from '../../shared/lib/formato'

// ─────────────────────────────────────────────────────────────
// DATOS QUEMADOS (ficticios) para maquetar el dashboard.
// Cuando exista la API, estos datos vendrán del backend.
// ─────────────────────────────────────────────────────────────

/** Estados del viaje según RF-VIA-006 */
export type EstadoViaje = 'Programado' | 'En ejecución' | 'Finalizado' | 'Con novedad' | 'Cancelado'

export interface Viaje {
  manifiesto: string
  placa: string
  empresa: string
  origen: string
  destino: string
  fechaInicio: Date
  valor: number // valor total del viaje (manifiesto)
  estado: EstadoViaje
  liquidado: boolean
}

export interface DocumentoPorVencer {
  documento: string
  recurso: string // placa o nombre del conductor
  vence: Date
  diasRestantes: number
}

export interface PagoProgramado {
  beneficiario: string
  concepto: string
  fecha: Date
  valor: number
}

export interface GastoCategoria {
  categoria: string
  valor: number
}

/** Viajes del mes, del más reciente al más antiguo. */
export const VIAJES_DEL_MES: Viaje[] = [
  { manifiesto: '0458301', placa: 'TSK482', empresa: 'Logística Andina S.A.S.', origen: 'Bogotá', destino: 'Cartagena', fechaInicio: enDias(2), valor: 8_300_000, estado: 'Programado', liquidado: false },
  { manifiesto: '0458213', placa: 'TSK482', empresa: 'Logística Andina S.A.S.', origen: 'Buenaventura', destino: 'Bogotá', fechaInicio: enDias(-1), valor: 7_850_000, estado: 'En ejecución', liquidado: false },
  { manifiesto: '0458190', placa: 'WFD917', empresa: 'Carga Express del Caribe', origen: 'Barranquilla', destino: 'Medellín', fechaInicio: enDias(-2), valor: 6_420_000, estado: 'Con novedad', liquidado: false },
  { manifiesto: '0458177', placa: 'SXT205', empresa: 'Distribuidora del Valle', origen: 'Cali', destino: 'Bucaramanga', fechaInicio: enDias(-3), valor: 5_980_000, estado: 'Finalizado', liquidado: false },
  { manifiesto: '0458150', placa: 'UPL630', empresa: 'Agroindustrias del Meta', origen: 'Villavicencio', destino: 'Medellín', fechaInicio: enDias(-4), valor: 4_750_000, estado: 'En ejecución', liquidado: false },
  { manifiesto: '0458122', placa: 'UPL630', empresa: 'Agroindustrias del Meta', origen: 'Villavicencio', destino: 'Bogotá', fechaInicio: enDias(-5), valor: 3_150_000, estado: 'Finalizado', liquidado: true },
  { manifiesto: '0458098', placa: 'WFD917', empresa: 'Carga Express del Caribe', origen: 'Santa Marta', destino: 'Cali', fechaInicio: enDias(-6), valor: 9_100_000, estado: 'Cancelado', liquidado: false },
  { manifiesto: '0458071', placa: 'SXT205', empresa: 'Distribuidora del Valle', origen: 'Buenaventura', destino: 'Cali', fechaInicio: enDias(-8), valor: 2_400_000, estado: 'Finalizado', liquidado: false },
  { manifiesto: '0458044', placa: 'TSK482', empresa: 'Logística Andina S.A.S.', origen: 'Cartagena', destino: 'Bogotá', fechaInicio: enDias(-10), valor: 8_050_000, estado: 'Finalizado', liquidado: true },
  { manifiesto: '0458012', placa: 'WFD917', empresa: 'Carga Express del Caribe', origen: 'Medellín', destino: 'Barranquilla', fechaInicio: enDias(-12), valor: 6_700_000, estado: 'Finalizado', liquidado: true },
]

/** La tabla del dashboard muestra solo los 6 más recientes. */
export const VIAJES_RECIENTES = VIAJES_DEL_MES.slice(0, 6)

/** Ganancia del mes: queda quemada porque su fórmula está pendiente de aprobar (RN-001). */
export const GANANCIA_CALCULADA = 21_650_000

export const DOCUMENTOS_POR_VENCER: DocumentoPorVencer[] = [
  { documento: 'SOAT', recurso: 'UPL630', vence: enDias(-2), diasRestantes: -2 },
  { documento: 'Licencia de conducción', recurso: 'Jhon Fredy Ospina', vence: enDias(6), diasRestantes: 6 },
  { documento: 'Revisión técnico-mecánica', recurso: 'SXT205', vence: enDias(12), diasRestantes: 12 },
  { documento: 'Póliza todo riesgo', recurso: 'TSK482', vence: enDias(27), diasRestantes: 27 },
]

export const PAGOS_PROGRAMADOS: PagoProgramado[] = [
  { beneficiario: 'Carlos Arturo Mejía', concepto: 'Liquidación viaje 0458177', fecha: enDias(1), valor: 1_850_000 },
  { beneficiario: 'Martha Lucía Gómez', concepto: 'Saldo propietario · noviembre', fecha: enDias(3), valor: 4_200_000 },
  { beneficiario: 'Banco de Occidente', concepto: 'Cuota crédito vehículo WFD917', fecha: enDias(5), valor: 3_650_000 },
]

export const GASTOS_POR_CATEGORIA: GastoCategoria[] = [
  { categoria: 'Combustible', valor: 14_200_000 },
  { categoria: 'Peajes', valor: 5_640_000 },
  { categoria: 'Cargue y descargue', valor: 3_300_000 },
  { categoria: 'Repuestos', valor: 2_480_000 },
  { categoria: 'Parqueadero', valor: 1_160_000 },
  { categoria: 'Otros', valor: 900_000 },
]
