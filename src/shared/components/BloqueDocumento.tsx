import { Paperclip, Trash2 } from 'lucide-react'
import { describirVencimiento, diasHasta } from '../lib/vencimientos'
import { Campo } from './Campo'
import { EtiquetaEstado } from './EtiquetaEstado'

/**
 * Documento con detalle completo. Lo usan:
 *  · vehículos (RF-VEH-002): con entidad emisora
 *  · conductores (RF-CON-002): sin entidad emisora
 */
export interface DocumentoDetallado {
  id: string
  tipo: string
  numero: string
  entidadEmisora: string // solo vehículos ("Compañía o entidad emisora")
  fechaExpedicion: string // 'AAAA-MM-DD'
  fechaVencimiento: string // 'AAAA-MM-DD'
  archivo: string // nombre del archivo (sin API no se sube)
  observaciones: string
}

interface Props {
  documento: DocumentoDetallado
  fijo: boolean // los documentos del RF no se quitan ni se renombran
  conEntidadEmisora?: boolean // true en vehículos, false en conductores
  error?: string
  onCambiar: (cambios: Partial<DocumentoDetallado>) => void
  onQuitar: () => void
}

/**
 * Un documento en un bloque plegable.
 * <details>/<summary> son etiquetas HTML nativas: abren y cierran sin estado de React.
 */
export function BloqueDocumento({
  documento,
  fijo,
  conEntidadEmisora = true,
  error,
  onCambiar,
  onQuitar,
}: Props) {
  const vencimiento = documento.fechaVencimiento
    ? describirVencimiento(diasHasta(documento.fechaVencimiento))
    : null

  return (
    <details className="documento-plegable" open={!fijo || !!error}>
      <summary className="documento-plegable__resumen">
        <span className="documento-plegable__nombre">{documento.tipo || 'Otro documento'}</span>
        {/* Días restantes y vencidos identificados visualmente (RF-VEH-002 / RF-CON-002) */}
        {vencimiento ? (
          <EtiquetaEstado texto={vencimiento.texto} tono={vencimiento.tono} />
        ) : (
          <span className="campo__ayuda">Sin fecha de vencimiento</span>
        )}
      </summary>

      <div className="documento-plegable__cuerpo">
        {!fijo && (
          <div className="documento__cabecera">
            <input
              className="documento__nombre-editable"
              placeholder="Tipo de documento"
              value={documento.tipo}
              onChange={(e) => onCambiar({ tipo: e.target.value })}
            />
            <button type="button" className="boton-icono" title="Quitar documento" onClick={onQuitar}>
              <Trash2 size={16} />
            </button>
          </div>
        )}

        <div className="formulario__fila">
          <Campo etiqueta="Número del documento">
            <input value={documento.numero} onChange={(e) => onCambiar({ numero: e.target.value })} />
          </Campo>
          {conEntidadEmisora && (
            <Campo etiqueta="Compañía o entidad emisora">
              <input
                value={documento.entidadEmisora}
                onChange={(e) => onCambiar({ entidadEmisora: e.target.value })}
              />
            </Campo>
          )}
        </div>

        <div className="formulario__fila">
          <Campo etiqueta="Fecha de expedición">
            <input
              type="date"
              value={documento.fechaExpedicion}
              onChange={(e) => onCambiar({ fechaExpedicion: e.target.value })}
            />
          </Campo>
          <Campo etiqueta="Fecha de vencimiento" error={error}>
            <input
              type="date"
              value={documento.fechaVencimiento}
              onChange={(e) => onCambiar({ fechaVencimiento: e.target.value })}
              aria-invalid={!!error}
            />
          </Campo>
        </div>

        <label className="archivo">
          <Paperclip size={18} className="archivo__icono" />
          <span className="archivo__texto">
            <span className="archivo__nombre">Archivo adjunto</span>
            <span className="archivo__estado">{documento.archivo || 'Adjuntar PDF o imagen'}</span>
          </span>
          <input
            type="file"
            accept=".pdf,image/*"
            onChange={(e) => {
              const archivo = e.target.files?.[0]
              if (archivo) onCambiar({ archivo: archivo.name })
            }}
          />
        </label>

        <Campo etiqueta="Observaciones">
          <textarea
            rows={2}
            value={documento.observaciones}
            onChange={(e) => onCambiar({ observaciones: e.target.value })}
          />
        </Campo>
      </div>
    </details>
  )
}
