import { Paperclip, Plus, Trash2 } from 'lucide-react'
import { describirVencimiento, diasHasta } from '../lib/vencimientos'
import { Campo } from './Campo'
import { EtiquetaEstado } from './EtiquetaEstado'

/** Documento "simple": nombre + archivo + fecha de vencimiento (si aplica). */
export interface DocumentoSimple {
  id: string
  nombre: string
  archivo: string // nombre del archivo (sin API no se sube)
  vencimiento: string // 'AAAA-MM-DD' o vacío
}

function documentoSimpleVacio(): DocumentoSimple {
  return { id: crypto.randomUUID(), nombre: '', archivo: '', vencimiento: '' }
}

interface Props {
  documentos: DocumentoSimple[]
  onCambiar: (documentos: DocumentoSimple[]) => void
}

/**
 * Lista libre de documentos: se agregan y quitan los que se necesiten.
 * El componente NO guarda estado: recibe la lista y avisa los cambios al padre.
 */
export function DocumentosSimples({ documentos, onCambiar }: Props) {
  function cambiar(id: string, cambios: Partial<DocumentoSimple>) {
    onCambiar(documentos.map((d) => (d.id === id ? { ...d, ...cambios } : d)))
  }

  return (
    <>
      {documentos.length === 0 && <p className="campo__ayuda">Sin documentos registrados.</p>}

      {documentos.map((doc) => {
        const vencimiento = doc.vencimiento ? describirVencimiento(diasHasta(doc.vencimiento)) : null
        return (
          <div key={doc.id} className="documento">
            <div className="documento__cabecera">
              <input
                className="documento__nombre-editable"
                placeholder="Nombre del documento"
                value={doc.nombre}
                onChange={(e) => cambiar(doc.id, { nombre: e.target.value })}
              />
              {vencimiento && <EtiquetaEstado texto={vencimiento.texto} tono={vencimiento.tono} />}
              <button
                type="button"
                className="boton-icono"
                title="Quitar documento"
                onClick={() => onCambiar(documentos.filter((d) => d.id !== doc.id))}
              >
                <Trash2 size={16} />
              </button>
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
                    if (archivo) cambiar(doc.id, { archivo: archivo.name })
                  }}
                />
              </label>

              <Campo etiqueta="Fecha de vencimiento (si aplica)">
                <input
                  type="date"
                  value={doc.vencimiento}
                  onChange={(e) => cambiar(doc.id, { vencimiento: e.target.value })}
                />
              </Campo>
            </div>
          </div>
        )
      })}

      <button
        type="button"
        className="btn btn--neutro btn--con-icono documento__agregar"
        onClick={() => onCambiar([...documentos, documentoSimpleVacio()])}
      >
        <Plus size={16} /> Agregar documento
      </button>
    </>
  )
}
