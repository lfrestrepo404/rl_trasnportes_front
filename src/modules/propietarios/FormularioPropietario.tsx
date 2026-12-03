import { Paperclip, Plus, Trash2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Campo } from '../../shared/components/Campo'
import type { Propietario } from './datos'

// ─────────────────────────────────────────────────────────────
// Formulario de propietario — campos de RF-PRO-001, sin suposiciones:
// · Obligatoriedad de campos: NO definida en los requerimientos (pendiente con la cliente).
// · Validaciones aplicadas solo donde la documentación lo indica:
//   - identificación única (RF-PRO-001)
//   - formato del correo (sección 7: "validar los formatos de datos")
// ─────────────────────────────────────────────────────────────

/** Lo que se captura en el formulario (el id y los vehículos no se editan aquí). */
export type DatosPropietario = Omit<Propietario, 'id' | 'vehiculos'>

type Errores = Partial<Record<keyof DatosPropietario, string>>

/** Documento adjunto: archivo + fecha de vencimiento (opcional, "cuando tengan"). */
interface Documento {
  id: string
  nombre: string
  fijo: boolean // RUT y certificación bancaria vienen fijos; los "otros" se agregan y quitan
  archivo: string // por ahora solo el nombre del archivo (sin API no se sube)
  vencimiento: string
}

const VACIO: DatosPropietario = {
  tipoIdentificacion: '',
  numeroIdentificacion: '',
  nombres: '',
  apellidos: '',
  fechaNacimiento: '',
  fechaExpedicion: '',
  direccion: '',
  ciudad: '',
  celular: '',
  correo: '',
  seguridadSocial: '',
  activo: true,
}

const DOCUMENTOS_INICIALES: Documento[] = [
  { id: 'rut', nombre: 'RUT', fijo: true, archivo: '', vencimiento: '' },
  { id: 'certificacion-bancaria', nombre: 'Certificación bancaria', fijo: true, archivo: '', vencimiento: '' },
]

export const ID_FORMULARIO_PROPIETARIO = 'form-propietario'

interface Props {
  inicial?: Propietario // si viene, es edición
  otros: Propietario[] // para validar que la identificación no se repita
  onGuardar: (datos: DatosPropietario) => void
}

export function FormularioPropietario({ inicial, otros, onGuardar }: Props) {
  // Estado del formulario: un solo objeto con todos los campos
  const [datos, setDatos] = useState<DatosPropietario>(() => {
    if (!inicial) return VACIO
    const { id: _id, vehiculos: _vehiculos, ...resto } = inicial // quita id y vehiculos
    return resto
  })
  const [errores, setErrores] = useState<Errores>({})
  const [documentos, setDocumentos] = useState<Documento[]>(DOCUMENTOS_INICIALES)

  /** Cambia un solo campo y borra su error. */
  function actualizar<K extends keyof DatosPropietario>(campo: K, valor: DatosPropietario[K]) {
    setDatos((anterior) => ({ ...anterior, [campo]: valor })) // copia todo y reemplaza un campo
    setErrores((anterior) => ({ ...anterior, [campo]: undefined }))
  }

  // ── Documentos ──
  function actualizarDocumento(id: string, cambios: Partial<Documento>) {
    setDocumentos((lista) => lista.map((d) => (d.id === id ? { ...d, ...cambios } : d)))
  }

  function agregarDocumento() {
    setDocumentos((lista) => [
      ...lista,
      { id: crypto.randomUUID(), nombre: '', fijo: false, archivo: '', vencimiento: '' },
    ])
  }

  function quitarDocumento(id: string) {
    setDocumentos((lista) => lista.filter((d) => d.id !== id))
  }

  // ── Validación y envío ──
  function validar(): Errores {
    const e: Errores = {}
    const numero = datos.numeroIdentificacion.trim()

    // RF-PRO-001: "La identificación debe ser única"
    if (numero && otros.some((p) => p.numeroIdentificacion === numero))
      e.numeroIdentificacion = 'Ya existe un propietario con esta identificación.'

    // Sección 7: validar formatos de datos
    if (datos.correo.trim() && !/^\S+@\S+\.\S+$/.test(datos.correo.trim()))
      e.correo = 'El correo no tiene un formato válido.'

    return e
  }

  function alEnviar(evento: FormEvent) {
    evento.preventDefault()
    const encontrados = validar()
    setErrores(encontrados)
    if (Object.keys(encontrados).length > 0) return // hay errores: no guardar

    onGuardar({ ...datos, numeroIdentificacion: datos.numeroIdentificacion.trim() })
  }

  return (
    <form id={ID_FORMULARIO_PROPIETARIO} className="formulario" onSubmit={alEnviar} noValidate>
      {/* ── Identificación ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Identificación</h3>

        <div className="formulario__fila">
          <Campo etiqueta="Tipo de identificación">
            <input
              value={datos.tipoIdentificacion}
              onChange={(e) => actualizar('tipoIdentificacion', e.target.value)}
            />
          </Campo>
          <Campo etiqueta="Número de identificación o NIT" error={errores.numeroIdentificacion}>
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
          <Campo etiqueta="Fecha de expedición del documento">
            <input
              type="date"
              value={datos.fechaExpedicion}
              onChange={(e) => actualizar('fechaExpedicion', e.target.value)}
            />
          </Campo>
        </div>
      </section>

      {/* ── Contacto ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Contacto</h3>

        <div className="formulario__fila">
          <Campo etiqueta="Teléfono celular">
            <input type="tel" value={datos.celular} onChange={(e) => actualizar('celular', e.target.value)} />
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
      </section>

      {/* ── Seguridad social ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Seguridad social</h3>
        <Campo etiqueta="Información de seguridad social" ayuda="Cuando aplique">
          <input
            value={datos.seguridadSocial}
            onChange={(e) => actualizar('seguridadSocial', e.target.value)}
          />
        </Campo>
      </section>

      {/* ── Documentos ── */}
      <section className="formulario__seccion">
        <h3 className="formulario__titulo-seccion">Documentos</h3>

        {documentos.map((doc) => (
          <div key={doc.id} className="documento">
            {/* Título: fijo (RUT, certificación) o editable (otros documentos) */}
            <div className="documento__cabecera">
              {doc.fijo ? (
                <span className="documento__nombre">{doc.nombre}</span>
              ) : (
                <input
                  className="documento__nombre-editable"
                  placeholder="Nombre del documento"
                  value={doc.nombre}
                  onChange={(e) => actualizarDocumento(doc.id, { nombre: e.target.value })}
                />
              )}
              {!doc.fijo && (
                <button
                  type="button"
                  className="boton-icono"
                  title="Quitar documento"
                  onClick={() => quitarDocumento(doc.id)}
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>

            <div className="formulario__fila">
              <label className="archivo">
                <Paperclip size={18} className="archivo__icono" />
                <span className="archivo__texto">
                  <span className="archivo__nombre">Archivo</span>
                  <span className="archivo__estado">{doc.archivo || 'Adjuntar PDF o imagen'}</span>
                </span>
                <input
                  type="file"
                  accept=".pdf,image/*"
                  onChange={(e) => {
                    const archivo = e.target.files?.[0]
                    if (archivo) actualizarDocumento(doc.id, { archivo: archivo.name })
                  }}
                />
              </label>

              <Campo etiqueta="Fecha de vencimiento (si aplica)">
                <input
                  type="date"
                  value={doc.vencimiento}
                  onChange={(e) => actualizarDocumento(doc.id, { vencimiento: e.target.value })}
                />
              </Campo>
            </div>
          </div>
        ))}

        <button type="button" className="btn btn--neutro btn--con-icono documento__agregar" onClick={agregarDocumento}>
          <Plus size={16} /> Agregar otro documento
        </button>
      </section>

      {/* ── Estado ── */}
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
