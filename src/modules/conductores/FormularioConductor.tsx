import { Plus, TriangleAlert } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { BloqueDocumento, type DocumentoDetallado } from '../../shared/components/BloqueDocumento'
import { Campo } from '../../shared/components/Campo'
import { fechaEnDias, formatearFecha, leerFecha } from '../../shared/lib/formato'
import { diasHasta } from '../../shared/lib/vencimientos'
import {
  conductorVigenteDeVehiculo,
  vehiculoVigenteDeConductor,
  type AsignacionConductorVehiculo,
} from '../asignaciones/datos'
import type { Vehiculo } from '../vehiculos/datos'
import { TIPO_LICENCIA, TIPOS_DOCUMENTO_CONDUCTOR, nombreConductor, type Conductor } from './datos'

// ─────────────────────────────────────────────────────────────
// Formulario de conductor — campos de RF-CON-001 y RF-CON-002, sin suposiciones:
// · Obligatoriedad: NO definida en los requerimientos (pendiente con la cliente).
// · Validaciones con respaldo:
//   - identificación única (RF-CON-001)
//   - formato de correo y orden de fechas (sección 7)
//   - RF-CON-003: el conductor debe estar ACTIVO para asignarle un vehículo
// · Advertencias (no bloquean, la regla la define la empresa — RN-009):
//   - licencia vencida al asignar
//   - el vehículo ya tiene otro conductor (RF-CON-003: "advertir sobre conflictos")
// ─────────────────────────────────────────────────────────────

export type DatosConductor = Omit<Conductor, 'id'>

export interface DatosAsignacionVehiculo {
  vehiculoId: number | null
  desde: string
}

type Errores = Partial<
  Record<'numeroIdentificacion' | 'correo' | 'vehiculo' | 'desde', string>
> & { documentos?: Record<string, string> }

function documentoVacio(tipo = ''): DocumentoDetallado {
  return {
    id: crypto.randomUUID(),
    tipo,
    numero: '',
    entidadEmisora: '',
    fechaExpedicion: '',
    fechaVencimiento: '',
    archivo: '',
    observaciones: '',
  }
}

const VACIO: DatosConductor = {
  tipoIdentificacion: '',
  numeroIdentificacion: '',
  nombres: '',
  apellidos: '',
  fechaNacimiento: '',
  direccion: '',
  ciudad: '',
  telefono: '',
  correo: '',
  fechaIngreso: '',
  activo: true,
  informacionAdicionalContacto: '',
  documentos: TIPOS_DOCUMENTO_CONDUCTOR.map((tipo) => documentoVacio(tipo)),
}

export const ID_FORMULARIO_CONDUCTOR = 'form-conductor'

interface Props {
  inicial?: Conductor
  otros: Conductor[] // para validar identificación única y mostrar conflictos
  vehiculos: Vehiculo[]
  asignaciones: AsignacionConductorVehiculo[]
  onGuardar: (datos: DatosConductor, asignacion: DatosAsignacionVehiculo) => void
}

export function FormularioConductor({ inicial, otros, vehiculos, asignaciones, onGuardar }: Props) {
  const [datos, setDatos] = useState<DatosConductor>(() => {
    if (!inicial) return VACIO
    const { id: _id, ...resto } = inicial
    return resto
  })
  const [errores, setErrores] = useState<Errores>({})

  // ── Vehículo asignado (RF-CON-003) ──
  const vigente = inicial ? vehiculoVigenteDeConductor(asignaciones, inicial.id) : undefined
  const [vehiculoId, setVehiculoId] = useState<number | null>(vigente?.vehiculoId ?? null)
  const [desde, setDesde] = useState(fechaEnDias(0))

  const cambioVehiculo = vehiculoId !== (vigente?.vehiculoId ?? null)
  const vehiculoActual = vigente ? vehiculos.find((v) => v.id === vigente.vehiculoId) : undefined
  const opciones = vehiculos.filter((v) => v.activo || v.id === vigente?.vehiculoId) // solo activos

  // Advertencia: el vehículo elegido ya tiene otro conductor
  const otraAsignacion = vehiculoId !== null ? conductorVigenteDeVehiculo(asignaciones, vehiculoId) : undefined
  const conflicto =
    cambioVehiculo && otraAsignacion && otraAsignacion.conductorId !== inicial?.id
      ? otros.find((c) => c.id === otraAsignacion.conductorId)
      : undefined

  // Advertencia: licencia vencida (RN-009: la empresa define si bloquea)
  const licencia = datos.documentos.find((d) => d.tipo === TIPO_LICENCIA)
  const licenciaVencida =
    vehiculoId !== null && !!licencia?.fechaVencimiento && diasHasta(licencia.fechaVencimiento) < 0

  function actualizar<K extends keyof DatosConductor>(campo: K, valor: DatosConductor[K]) {
    setDatos((anterior) => ({ ...anterior, [campo]: valor }))
    setErrores((anterior) => ({ ...anterior, [campo]: undefined, vehiculo: undefined }))
  }

  // ── Documentos ──
  function cambiarDocumento(id: string, cambios: Partial<DocumentoDetallado>) {
    actualizar('documentos', datos.documentos.map((d) => (d.id === id ? { ...d, ...cambios } : d)))
  }

  // ── Validación ──
  function validar(): Errores {
    const e: Errores = {}
    const numero = datos.numeroIdentificacion.trim()

    // RF-CON-001: "La identificación debe ser única"
    if (numero && otros.some((c) => c.numeroIdentificacion === numero))
      e.numeroIdentificacion = 'Ya existe un conductor con esta identificación.'

    // Sección 7: formatos de datos
    if (datos.correo.trim() && !/^\S+@\S+\.\S+$/.test(datos.correo.trim()))
      e.correo = 'El correo no tiene un formato válido.'

    // RF-CON-003 precondición: el conductor debe estar activo
    if (vehiculoId !== null && !datos.activo)
      e.vehiculo = 'Un conductor inactivo no puede tener un vehículo asignado.'

    if (cambioVehiculo && !desde) e.desde = 'Indica desde qué fecha aplica el cambio.'
    else if (cambioVehiculo && vigente && desde < vigente.fechaInicio)
      e.desde = 'No puede ser anterior al inicio de la asignación actual.'

    const erroresDocs: Record<string, string> = {}
    for (const d of datos.documentos) {
      if (d.fechaExpedicion && d.fechaVencimiento && d.fechaVencimiento < d.fechaExpedicion)
        erroresDocs[d.id] = 'No puede ser anterior a la fecha de expedición.'
    }
    if (Object.keys(erroresDocs).length > 0) e.documentos = erroresDocs

    return e
  }

  function alEnviar(evento: FormEvent) {
    evento.preventDefault()
    const encontrados = validar()
    setErrores(encontrados)
    if (Object.values(encontrados).some(Boolean)) return

    onGuardar(
      { ...datos, numeroIdentificacion: datos.numeroIdentificacion.trim() },
      { vehiculoId, desde },
    )
  }

  return (
    <form id={ID_FORMULARIO_CONDUCTOR} className="formulario" onSubmit={alEnviar} noValidate>
      {/* ── Identificación (RF-CON-001) ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Identificación</h3>

        <div className="formulario__fila">
          <Campo etiqueta="Tipo de identificación">
            <input
              value={datos.tipoIdentificacion}
              onChange={(e) => actualizar('tipoIdentificacion', e.target.value)}
            />
          </Campo>
          <Campo etiqueta="Número de identificación" error={errores.numeroIdentificacion}>
            <input
              value={datos.numeroIdentificacion}
              onChange={(e) => actualizar('numeroIdentificacion', e.target.value)}
              aria-invalid={!!errores.numeroIdentificacion}
            />
          </Campo>
        </div>

        <div className="formulario__fila">
          <Campo etiqueta="Nombres">
            <input value={datos.nombres} onChange={(e) => actualizar('nombres', e.target.value)} />
          </Campo>
          <Campo etiqueta="Apellidos">
            <input value={datos.apellidos} onChange={(e) => actualizar('apellidos', e.target.value)} />
          </Campo>
        </div>

        <div className="formulario__fila">
          <Campo etiqueta="Fecha de nacimiento">
            <input
              type="date"
              value={datos.fechaNacimiento}
              onChange={(e) => actualizar('fechaNacimiento', e.target.value)}
            />
          </Campo>
          <Campo etiqueta="Fecha de ingreso">
            <input
              type="date"
              value={datos.fechaIngreso}
              onChange={(e) => actualizar('fechaIngreso', e.target.value)}
            />
          </Campo>
        </div>
      </section>

      {/* ── Contacto (RF-CON-001) ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Contacto</h3>

        <div className="formulario__fila">
          <Campo etiqueta="Teléfono">
            <input type="tel" value={datos.telefono} onChange={(e) => actualizar('telefono', e.target.value)} />
          </Campo>
          <Campo etiqueta="Correo electrónico" error={errores.correo}>
            <input
              type="email"
              value={datos.correo}
              onChange={(e) => actualizar('correo', e.target.value)}
              aria-invalid={!!errores.correo}
            />
          </Campo>
        </div>

        <div className="formulario__fila">
          <Campo etiqueta="Dirección">
            <input value={datos.direccion} onChange={(e) => actualizar('direccion', e.target.value)} />
          </Campo>
          <Campo etiqueta="Ciudad">
            <input value={datos.ciudad} onChange={(e) => actualizar('ciudad', e.target.value)} />
          </Campo>
        </div>

        <Campo etiqueta="Información adicional de contacto">
          <textarea
            rows={2}
            value={datos.informacionAdicionalContacto}
            onChange={(e) => actualizar('informacionAdicionalContacto', e.target.value)}
          />
        </Campo>
      </section>

      {/* ── Vehículo asignado (RF-CON-003) ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Vehículo asignado</h3>

        <div className="formulario__fila">
          <Campo
            etiqueta="Vehículo"
            error={errores.vehiculo}
            ayuda={
              vigente && vehiculoActual
                ? `Actual: ${vehiculoActual.placa} desde el ${formatearFecha(leerFecha(vigente.fechaInicio))}`
                : undefined
            }
          >
            <select
              value={vehiculoId ?? ''}
              onChange={(e) => {
                setVehiculoId(e.target.value ? Number(e.target.value) : null)
                setErrores((er) => ({ ...er, vehiculo: undefined }))
              }}
              aria-invalid={!!errores.vehiculo}
            >
              <option value="">Sin vehículo asignado</option>
              {opciones.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.placa} — {v.marca} {v.modelo}
                </option>
              ))}
            </select>
          </Campo>

          {cambioVehiculo && (
            <Campo
              etiqueta={vehiculoId === null ? 'Fecha de desasignación' : 'Asignado desde'}
              error={errores.desde}
            >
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

        {cambioVehiculo && vigente && (
          <p className="campo__ayuda">La asignación actual se cerrará con esta fecha y quedará en el historial.</p>
        )}

        {conflicto && (
          <div className="aviso aviso--advertencia">
            <TriangleAlert size={18} className="aviso__icono" />
            <p className="aviso__secundario">
              Este vehículo ya tiene asignado a <strong>{nombreConductor(conflicto)}</strong>. Verifica que la
              asignación no genere un conflicto.
            </p>
          </div>
        )}

        {licenciaVencida && (
          <div className="aviso aviso--advertencia">
            <TriangleAlert size={18} className="aviso__icono" />
            <p className="aviso__secundario">
              La <strong>licencia de conducción está vencida</strong>. La empresa debe definir si se permite
              la asignación con documentación vencida (RN-009).
            </p>
          </div>
        )}
      </section>

      {/* ── Documentos (RF-CON-002, sin entidad emisora) ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Documentos</h3>

        {datos.documentos.map((d, i) => (
          <BloqueDocumento
            key={d.id}
            documento={d}
            conEntidadEmisora={false}
            fijo={
              TIPOS_DOCUMENTO_CONDUCTOR.includes(d.tipo) &&
              datos.documentos.findIndex((x) => x.tipo === d.tipo) === i
            }
            error={errores.documentos?.[d.id]}
            onCambiar={(cambios) => cambiarDocumento(d.id, cambios)}
            onQuitar={() => actualizar('documentos', datos.documentos.filter((x) => x.id !== d.id))}
          />
        ))}

        <button
          type="button"
          className="btn btn--neutro btn--con-icono documento__agregar"
          onClick={() => actualizar('documentos', [...datos.documentos, documentoVacio()])}
        >
          <Plus size={16} /> Agregar otro documento
        </button>
      </section>

      {/* ── Estado (RF-CON-001) ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Estado</h3>

        <label className="interruptor">
          <span className="interruptor__texto">
            <strong>{datos.activo ? 'Activo' : 'Inactivo'}</strong>
            <span>Al desactivarlo se conserva su historial de viajes y pagos.</span>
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
