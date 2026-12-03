import { CalendarClock } from 'lucide-react'
import { formatearCOP, formatearFecha } from '../../../shared/lib/formato'
import { PAGOS_PROGRAMADOS } from '../datos'

export function PagosProgramados() {
  // Total calculado a partir de la lista (reduce = sumar todos)
  const total = PAGOS_PROGRAMADOS.reduce((suma, pago) => suma + pago.valor, 0)

  return (
    <section className="panel">
      <div className="panel__cabecera">
        <h2 className="panel__titulo">Pagos programados</h2>
        <span className="panel__nota">Próximos 7 días</span>
      </div>

      <ul className="lista">
        {PAGOS_PROGRAMADOS.map((pago) => (
          <li key={pago.concepto} className="lista__item">
            <span className="lista__icono">
              <CalendarClock size={18} strokeWidth={1.75} />
            </span>
            <div className="lista__texto">
              <p className="lista__principal">{pago.beneficiario}</p>
              <p className="lista__secundario">
                {pago.concepto} · {formatearFecha(pago.fecha)}
              </p>
            </div>
            <span className="lista__valor">{formatearCOP(pago.valor)}</span>
          </li>
        ))}
      </ul>

      <div className="panel__pie">
        <span>Total programado</span>
        <strong>{formatearCOP(total)}</strong>
      </div>
    </section>
  )
}
