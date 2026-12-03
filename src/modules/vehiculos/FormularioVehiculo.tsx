import { Plus, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { BloqueDocumento } from '../../shared/components/BloqueDocumento'
import { Campo } from '../../shared/components/Campo'
import { nombreCompleto, type Propietario } from '../propietarios/datos'
import { TIPOS_DOCUMENTO_VEHICULO, type DocumentoVehiculo, type Vehiculo } from './datos'

// ─────────────────────────────────────────────────────────────
// Formulario de vehículo — campos de RF-VEH-001 y RF-VEH-002, sin suposiciones:
// · Obligatoriedad: NO definida en los requerimientos (pendiente con la cliente).
// · Validaciones solo con respaldo:
//   - placa única (RF-VEH-001)
//   - formatos de datos: año, peso, orden de fechas (sección 7)
// ─────────────────────────────────────────────────────────────

export type DatosVehiculo = Omit<Vehiculo, 'id'>

// Un texto de error por campo, excepto "documentos", que guarda un error por cada documento (por id)
type Errores = Partial<Record<Exclude<keyof DatosVehiculo, 'documentos'>, string>> & {
  documentos?: Record<string, string>
}

function documentoVacio(tipo = ''): DocumentoVehiculo {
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

const VACIO: DatosVehiculo = {
  placa: '',
  marca: '',
  modelo: '',
  anio: '',
  tipoConfiguracion: '',
  pesoVacio: '',
  propietarios: [],
  fechaAdquisicion: '',
  fechaInicioVinculacion: '',
  fechaFinVinculacion: '',
  activo: true,
  observaciones: '',
  documentos: TIPOS_DOCUMENTO_VEHICULO.map((tipo) => documentoVacio(tipo)),
}

export const ID_FORMULARIO_VEHICULO = 'form-vehiculo'

interface Props {
  inicial?: Vehiculo
  otros: Vehiculo[] // para validar placa única
  propietarios: Propietario[] // para elegir propietarios
  onGuardar: (datos: DatosVehiculo) => void
}

export function FormularioVehiculo({ inicial, otros, propietarios, onGuardar }: Props) {
  const [datos, setDatos] = useState<DatosVehiculo>(() => {
    if (!inicial) return VACIO
    const { id: _id, ...resto } = inicial
    return resto
  })
  const [errores, setErrores] = useState<Errores>({})

  function actualizar<K extends keyof DatosVehiculo>(campo: K, valor: DatosVehiculo[K]) {
    setDatos((anterior) => ({ ...anterior, [campo]: valor }))
    setErrores((anterior) => ({ ...anterior, [campo]: undefined }))
  }

  // ── Propietarios (varios, sin porcentaje) ──
  const disponibles = propietarios.filter((p) => !datos.propietarios.includes(p.id))

  function agregarPropietario(id: number) {
    actualizar('propietarios', [...datos.propietarios, id])
  }

  function quitarPropietario(id: number) {
    actualizar('propietarios', datos.propietarios.filter((p) => p !== id))
  }

  // ── Documentos ──
  function cambiarDocumento(id: string, cambios: Partial<DocumentoVehiculo>) {
    actualizar(
      'documentos',
      datos.documentos.map((d) => (d.id === id ? { ...d, ...cambios } : d)),
    )
  }

  function agregarDocumento() {
    actualizar('documentos', [...datos.documentos, documentoVacio()])
  }

  function quitarDocumento(id: string) {
    actualizar('documentos', datos.documentos.filter((d) => d.id !== id))
  }

  // ── Validación ──
  function validar(): Errores {
    const e: Errores = {}
    const placa = datos.placa.trim().toUpperCase()

    // RF-VEH-001: "La placa debe ser única"
    if (placa && otros.some((v) => v.placa.toUpperCase() === placa))
      e.placa = 'Ya existe un vehículo con esta placa.'

    // Sección 7: formatos de datos
    if (datos.anio && !/^\d{4}$/.test(datos.anio)) e.anio = 'Escribe el año con 4 dígitos.'
    if (datos.pesoVacio && !(Number(datos.pesoVacio) > 0)) e.pesoVacio = 'Debe ser un número mayor que cero.'
    if (
      datos.fechaInicioVinculacion &&
      datos.fechaFinVinculacion &&
      datos.fechaFinVinculacion < datos.fechaInicioVinculacion
    )
      e.fechaFinVinculacion = 'No puede ser anterior a la fecha de inicio.'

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

    onGuardar({ ...datos, placa: datos.placa.trim().toUpperCase() })
  }

  return (
    <form id={ID_FORMULARIO_VEHICULO} className="formulario" onSubmit={alEnviar} noValidate>
      {/* ── Identificación (RF-VEH-001) ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Identificación</h3>

        <div className="formulario__fila">
          <Campo etiqueta="Placa" error={errores.placa}>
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
          <Campo etiqueta="Año" error={errores.anio}>
            <input
              inputMode="numeric"
              value={datos.anio}
              onChange={(e) => actualizar('anio', e.target.value)}
              aria-invalid={!!errores.anio}
            />
          </Campo>
        </div>

        <div className="formulario__fila">
          <Campo etiqueta="Tipo o configuración del vehículo">
            <input
              value={datos.tipoConfiguracion}
              onChange={(e) => actualizar('tipoConfiguracion', e.target.value)}
            />
          </Campo>
          <Campo etiqueta="Peso vacío" error={errores.pesoVacio}>
            <input
              inputMode="decimal"
              value={datos.pesoVacio}
              onChange={(e) => actualizar('pesoVacio', e.target.value)}
              aria-invalid={!!errores.pesoVacio}
            />
          </Campo>
        </div>
      </section>

      {/* ── Propietarios ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Propietarios</h3>

        {datos.propietarios.length > 0 && (
          <ul className="chips">
            {datos.propietarios.map((id) => {
              const p = propietarios.find((x) => x.id === id)
              return (
                <li key={id} className="chip">
                  {p ? nombreCompleto(p) : `Propietario #${id}`}
                  <button type="button" onClick={() => quitarPropietario(id)} aria-label="Quitar propietario">
                    <X size={14} />
                  </button>
                </li>
              )
            })}
          </ul>
        )}

        <Campo etiqueta="Agregar propietario">
          {/* value="" hace que el select vuelva a "Seleccionar…" después de elegir */}
          <select value="" onChange={(e) => e.target.value && agregarPropietario(Number(e.target.value))}>
            <option value="">Seleccionar propietario…</option>
            {disponibles.map((p) => (
              <option key={p.id} value={p.id}>
                {nombreCompleto(p)} — {p.tipoIdentificacion} {p.numeroIdentificacion}
                {p.activo ? '' : ' (inactivo)'}
              </option>
            ))}
          </select>
        </Campo>
      </section>

      {/* ── Vinculación (RF-VEH-001) ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Adquisición y vinculación</h3>

        <div className="formulario__fila">
          <Campo etiqueta="Fecha de adquisición">
            <input
              type="date"
              value={datos.fechaAdquisicion}
              onChange={(e) => actualizar('fechaAdquisicion', e.target.value)}
            />
          </Campo>
          <Campo etiqueta="Fecha de inicio de vinculación">
            <input
              type="date"
              value={datos.fechaInicioVinculacion}
              onChange={(e) => actualizar('fechaInicioVinculacion', e.target.value)}
            />
          </Campo>
        </div>

        <div className="formulario__fila">
          <Campo etiqueta="Fecha de finalización de vinculación (si aplica)" error={errores.fechaFinVinculacion}>
            <input
              type="date"
              value={datos.fechaFinVinculacion}
              onChange={(e) => actualizar('fechaFinVinculacion', e.target.value)}
              aria-invalid={!!errores.fechaFinVinculacion}
            />
          </Campo>
        </div>
      </section>

      {/* ── Documentos (RF-VEH-002) ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Documentos</h3>

        {datos.documentos.map((d, i) => (
          <BloqueDocumento
            key={d.id}
            documento={d}
            // Fijo = uno de los 4 del RF y es la primera vez que aparece ese tipo en la lista
            fijo={
              TIPOS_DOCUMENTO_VEHICULO.includes(d.tipo) &&
              datos.documentos.findIndex((x) => x.tipo === d.tipo) === i
            }
            error={errores.documentos?.[d.id]}
            onCambiar={(cambios) => cambiarDocumento(d.id, cambios)}
            onQuitar={() => quitarDocumento(d.id)}
          />
        ))}

        <button type="button" className="btn btn--neutro btn--con-icono documento__agregar" onClick={agregarDocumento}>
          <Plus size={16} /> Agregar otro documento
        </button>
      </section>

      {/* ── Observaciones y estado (RF-VEH-001) ── */}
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
            <span>Un vehículo inactivo no estará disponible para nuevas asignaciones.</span>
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
