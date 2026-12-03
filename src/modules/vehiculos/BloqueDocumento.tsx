import { Paperclip, Trash2 } from 'lucide-react'
import { Campo } from '../../shared/components/Campo'
import { EtiquetaEstado } from '../../shared/components/EtiquetaEstado'
import { describirVencimiento, diasHasta } from '../../shared/lib/vencimientos'
import type { DocumentoVehiculo } from './datos'

interface Props {
  documento: DocumentoVehiculo
  fijo: boolean // los 4 del RF no se quitan ni se renombran
  error?: string
  onCambiar: (cambios: Partial<DocumentoVehiculo>) => void
  onQuitar: () => void
}

/**
 * Un documento del vehículo (RF-VEH-002) en un bloque plegable.
 * <details>/<summary> son etiquetas HTML nativas: abren y cierran sin estado de React.
 */
export function BloqueDocumento({ documento, fijo, error, onCambiar, onQuitar }: Props) {
  const vencimiento = documento.fechaVencimiento
    ? describirVencimiento(diasHasta(documento.fechaVencimiento))
    : null

  return (
    <details className="documento-plegable" open={!fijo || !!error}>
      <summary className="documento-plegable__resumen">
        <span className="documento-plegable__nombre">{documento.tipo || 'Otro documento'}</span>
        {/* RF-VEH-002: días restantes y vencidos identificados visualmente */}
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
          <Campo etiqueta="Compañía o entidad emisora">
            <input
              value={documento.entidadEmisora}
              onChange={(e) => onCambiar({ entidadEmisora: e.target.value })}
            />
          </Campo>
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
            <span className="archivo__nombre">Archivo digital</span>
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
