import { TriangleAlert } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Campo } from '../../shared/components/Campo'
import { DocumentosSimples } from '../../shared/components/DocumentosSimples'
import { fechaEnDias, formatearFecha, leerFecha } from '../../shared/lib/formato'
import {
  vigenteDeTrailer,
  vigenteDeVehiculo,
  type AsignacionVehiculoTrailer,
} from '../asignaciones/datos'
import { nombreCompleto, type Propietario } from '../propietarios/datos'
import type { Vehiculo } from '../vehiculos/datos'
import type { Trailer } from './datos'

// ─────────────────────────────────────────────────────────────
// Formulario de tráiler — campos de RF-VEH-003, sin suposiciones:
// · Obligatoriedad: NO definida en los requerimientos (pendiente con la cliente).
// · Validación con respaldo: placa única (RF-VEH-003).
// · Cabezote: RF-VEH-003 "el tráiler debe poder asociarse a un cabezote".
//   Al cambiarlo NO se sobrescribe: se cierra la asignación anterior y se crea
//   una nueva (RF-VEH-004: historial y vigencia). Solo cabezotes activos.
// ─────────────────────────────────────────────────────────────

export type DatosTrailer = Omit<Trailer, 'id'>

/** Cabezote elegido + desde qué fecha (para la nueva asignación). */
export interface DatosAsignacion {
  vehiculoId: number | null
  desde: string
}

type Errores = Partial<Record<'placa' | 'desde', string>>

const VACIO: DatosTrailer = {
  placa: '',
  propietarioId: null,
  marca: '',
  modelo: '',
  tipoConfiguracion: '',
  fechaAdquisicion: '',
  activo: true,
  documentos: [],
  observaciones: '',
}

export const ID_FORMULARIO_TRAILER = 'form-trailer'

interface Props {
  inicial?: Trailer
  otros: Trailer[] // para validar placa única
  propietarios: Propietario[]
  vehiculos: Vehiculo[]
  asignaciones: AsignacionVehiculoTrailer[]
  onGuardar: (datos: DatosTrailer, asignacion: DatosAsignacion) => void
}

export function FormularioTrailer({
  inicial,
  otros,
  propietarios,
  vehiculos,
  asignaciones,
  onGuardar,
}: Props) {
  const [datos, setDatos] = useState<DatosTrailer>(() => {
    if (!inicial) return VACIO
    const { id: _id, ...resto } = inicial
    return resto
  })
  const [errores, setErrores] = useState<Errores>({})

  // ── Cabezote ──
  const vigente = inicial ? vigenteDeTrailer(asignaciones, inicial.id) : undefined
  const [cabezoteId, setCabezoteId] = useState<number | null>(vigente?.vehiculoId ?? null)
  const [desde, setDesde] = useState(fechaEnDias(0)) // por defecto: hoy

  const cambioCabezote = cabezoteId !== (vigente?.vehiculoId ?? null)
  const cabezoteActual = vigente ? vehiculos.find((v) => v.id === vigente.vehiculoId) : undefined

  // RF-VEH-004 precondición: solo cabezotes activos (se conserva el actual aunque esté inactivo)
  const opciones = vehiculos.filter((v) => v.activo || v.id === vigente?.vehiculoId)

  // Advertencia: el cabezote elegido ya lleva otro tráiler
  const otraAsignacion = cabezoteId !== null ? vigenteDeVehiculo(asignaciones, cabezoteId) : undefined
  const conflicto =
    cambioCabezote && otraAsignacion && otraAsignacion.trailerId !== inicial?.id
      ? otros.find((t) => t.id === otraAsignacion.trailerId)
      : undefined

  function actualizar<K extends keyof DatosTrailer>(campo: K, valor: DatosTrailer[K]) {
    setDatos((anterior) => ({ ...anterior, [campo]: valor }))
    if (campo === 'placa') setErrores((e) => ({ ...e, placa: undefined }))
  }

  function alEnviar(evento: FormEvent) {
    evento.preventDefault()
    const placa = datos.placa.trim().toUpperCase()
    const encontrados: Errores = {}

    // RF-VEH-003: "La placa debe ser única"
    if (placa && otros.some((t) => t.placa.toUpperCase() === placa))
      encontrados.placa = 'Ya existe un tráiler con esta placa.'

    // RF-VEH-004: la nueva asignación necesita su fecha de inicio, y no puede ser
    // anterior al inicio de la asignación que se cierra
    if (cambioCabezote && !desde) encontrados.desde = 'Indica desde qué fecha aplica el cambio.'
    else if (cambioCabezote && vigente && desde < vigente.fechaInicio)
      encontrados.desde = 'No puede ser anterior al inicio de la asignación actual.'

    setErrores(encontrados)
    if (Object.values(encontrados).some(Boolean)) return

    onGuardar({ ...datos, placa }, { vehiculoId: cabezoteId, desde })
  }

  return (
    <form id={ID_FORMULARIO_TRAILER} className="formulario" onSubmit={alEnviar} noValidate>
      {/* ── Identificación ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Identificación</h3>

        <div className="formulario__fila">
          <Campo etiqueta="Placa del tráiler" error={errores.placa}>
            <input
              value={datos.placa}
              onChange={(e) => actualizar('placa', e.target.value.toUpperCase())}
              aria-invalid={!!errores.placa}
            />
          </Campo>
          <Campo etiqueta="Marca">
            <input value={datos.marca} onChange={(e) => actualizar('marca', e.target.value)} />
          </Campo>
        </div>

        <div className="formulario__fila">
          <Campo etiqueta="Modelo">
            <input value={datos.modelo} onChange={(e) => actualizar('modelo', e.target.value)} />
          </Campo>
          <Campo etiqueta="Tipo o configuración">
            <input
              value={datos.tipoConfiguracion}
              onChange={(e) => actualizar('tipoConfiguracion', e.target.value)}
            />
          </Campo>
        </div>

        <div className="formulario__fila">
          <Campo etiqueta="Fecha de adquisición">
            <input
              type="date"
              value={datos.fechaAdquisicion}
              onChange={(e) => actualizar('fechaAdquisicion', e.target.value)}
            />
          </Campo>
        </div>
      </section>

      {/* ── Propietario (uno solo) ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Propietario</h3>
        <Campo etiqueta="Propietario">
          <select
            value={datos.propietarioId ?? ''}
            onChange={(e) => actualizar('propietarioId', e.target.value ? Number(e.target.value) : null)}
          >
            <option value="">Sin propietario</option>
            {propietarios.map((p) => (
              <option key={p.id} value={p.id}>
                {nombreCompleto(p)} — {p.tipoIdentificacion} {p.numeroIdentificacion}
                {p.activo ? '' : ' (inactivo)'}
              </option>
            ))}
          </select>
        </Campo>
      </section>

      {/* ── Cabezote asignado (RF-VEH-003 / RF-VEH-004) ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Cabezote asignado</h3>

        <div className="formulario__fila">
          <Campo
            etiqueta="Cabezote"
            ayuda={
              vigente && cabezoteActual
                ? `Actual: ${cabezoteActual.placa} desde el ${formatearFecha(leerFecha(vigente.fechaInicio))}`
                : undefined
            }
          >
            <select
              value={cabezoteId ?? ''}
              onChange={(e) => setCabezoteId(e.target.value ? Number(e.target.value) : null)}
            >
              <option value="">Sin cabezote asignado</option>
              {opciones.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.placa} — {v.marca} {v.modelo}
                </option>
              ))}
            </select>
          </Campo>

          {/* La fecha solo se pide si el cabezote cambia */}
          {cambioCabezote && (
            <Campo etiqueta={cabezoteId === null ? 'Fecha de desasignación' : 'Asignado desde'} error={errores.desde}>
              <input
                type="date"
                value={desde}
                onChange={(e) => {
                  setDesde(e.target.value)
                  setErrores((er) => ({ ...er, desde: undefined }))
                }}
                aria-invalid={!!errores.desde}
              />
            </Campo>
          )}
        </div>

        {cambioCabezote && vigente && (
          <p className="campo__ayuda">
            La asignación actual se cerrará con esta fecha y quedará en el historial.
          </p>
        )}

        {conflicto && (
          <div className="aviso aviso--advertencia">
            <TriangleAlert size={18} className="aviso__icono" />
            <p className="aviso__secundario">
              Este cabezote ya tiene asignado el tráiler <strong>{conflicto.placa}</strong>. Verifica que
              la asignación no sea incompatible.
            </p>
          </div>
        )}
      </section>

      {/* ── Documentación (lista libre simple) ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Documentación</h3>
        <DocumentosSimples
          documentos={datos.documentos}
          onCambiar={(documentos) => actualizar('documentos', documentos)}
        />
      </section>

      {/* ── Observaciones y estado ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Observaciones y estado</h3>

        <Campo etiqueta="Observaciones">
          <textarea
            rows={3}
            value={datos.observaciones}
            onChange={(e) => actualizar('observaciones', e.target.value)}
          />
        </Campo>

        <label className="interruptor">
          <span className="interruptor__texto">
            <strong>{datos.activo ? 'Activo' : 'Inactivo'}</strong>
            <span>Un tráiler inactivo no estará disponible para nuevas asignaciones.</span>
          </span>
          <input
            type="checkbox"
            checked={datos.activo}
            onChange={(e) => actualizar('activo', e.target.checked)}
          />
          <span className="interruptor__pista" />
        </label>
      </section>
    </form>
  )
}
