import { FileWarning } from 'lucide-react'
import { EtiquetaEstado, type TonoEtiqueta } from '../../../shared/components/EtiquetaEstado'
import { formatearFecha } from '../../../shared/lib/formato'
import { DOCUMENTOS_POR_VENCER } from '../datos'

/** Texto y color según los días que faltan (RF-VEH-002: vencidos se identifican visualmente) */
function estadoVencimiento(dias: number): { texto: string; tono: TonoEtiqueta } {
  if (dias < 0) return { texto: `Vencido hace ${Math.abs(dias)} d`, tono: 'peligro' }
  if (dias <= 15) return { texto: `Vence en ${dias} d`, tono: 'advertencia' }
  return { texto: `Vence en ${dias} d`, tono: 'neutro' }
}

export function DocumentosPorVencer() {
  return (
    <section className="panel">
      <div className="panel__cabecera">
        <h2 className="panel__titulo">Documentos por vencer</h2>
        <span className="panel__contador">{DOCUMENTOS_POR_VENCER.length}</span>
      </div>

      <ul className="lista">
        {DOCUMENTOS_POR_VENCER.map((doc) => {
          const estado = estadoVencimiento(doc.diasRestantes)
          return (
            <li key={doc.documento + doc.recurso} className="lista__item">
              <span className="lista__icono">
                <FileWarning size={18} strokeWidth={1.75} />
              </span>
              <div className="lista__texto">
                <p className="lista__principal">{doc.documento}</p>
                <p className="lista__secundario">
                  {doc.recurso} · {formatearFecha(doc.vence)}
                </p>
              </div>
              <EtiquetaEstado texto={estado.texto} tono={estado.tono} />
            </li>
          )
        })}
      </ul>
    </section>
  )
}
