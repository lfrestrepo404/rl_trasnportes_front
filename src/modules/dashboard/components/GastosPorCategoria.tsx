import { formatearCOP } from '../../../shared/lib/formato'
import { GASTOS_POR_CATEGORIA } from '../datos'

export function GastosPorCategoria() {
  // La categoría más alta ocupa el 100% de la barra; las demás, en proporción.
  const maximo = Math.max(...GASTOS_POR_CATEGORIA.map((g) => g.valor))
  const total = GASTOS_POR_CATEGORIA.reduce((suma, g) => suma + g.valor, 0)

  return (
    <section className="panel">
      <div className="panel__cabecera">
        <h2 className="panel__titulo">Gastos por categoría</h2>
        <span className="panel__nota">Registrados en el mes</span>
      </div>

      <ul className="barras">
        {GASTOS_POR_CATEGORIA.map((gasto) => (
          <li key={gasto.categoria} className="barras__fila">
            <div className="barras__etiquetas">
              <span>{gasto.categoria}</span>
              <span className="barras__valor">{formatearCOP(gasto.valor)}</span>
            </div>
            <div className="barras__pista">
              {/* El ancho se calcula en el momento: estilo "en línea" con style={{ }} */}
              <div className="barras__relleno" style={{ width: `${(gasto.valor / maximo) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>

      <div className="panel__pie">
        <span>Total gastos</span>
        <strong>{formatearCOP(total)}</strong>
      </div>
    </section>
  )
}
