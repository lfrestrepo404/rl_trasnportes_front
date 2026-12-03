import { FileWarning } from 'lucide-react'
import { EtiquetaEstado } from '../../../shared/components/EtiquetaEstado'
import { formatearFecha } from '../../../shared/lib/formato'
import { describirVencimiento } from '../../../shared/lib/vencimientos'
import { DOCUMENTOS_POR_VENCER } from '../datos'

export function DocumentosPorVencer() {
  return (
    <section className="panel">
      <div className="panel__cabecera">
        <h2 className="panel__titulo">Documentos por vencer</h2>
        <span className="panel__contador">{DOCUMENTOS_POR_VENCER.length}</span>
      </div>

      <ul className="lista">
        {DOCUMENTOS_POR_VENCER.map((doc) => {
          // Misma regla que en vehículos: alerta con un mes de anticipación (RF-VEH-002)
          const estado = describirVencimiento(doc.diasRestantes)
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
