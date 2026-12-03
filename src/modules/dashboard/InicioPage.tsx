import { Banknote, Hourglass, Plus, Receipt, TrendingUp, Truck } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EncabezadoPagina } from '../../shared/components/EncabezadoPagina'
import { formatearCOP } from '../../shared/lib/formato'
import { DocumentosPorVencer } from './components/DocumentosPorVencer'
import { GastosPorCategoria } from './components/GastosPorCategoria'
import { PagosProgramados } from './components/PagosProgramados'
import { TarjetaIndicador } from './components/TarjetaIndicador'
import { ViajesRecientes } from './components/ViajesRecientes'
import { GANANCIA_CALCULADA } from './datos'
import { gastosDelMes, ingresosDelMes, pendientesDeLiquidacion, viajesEnCurso } from './indicadores'
import './dashboard.css'

/** Los últimos 6 meses para el selector: [{ valor: '2026-12', texto: 'Diciembre 2026' }, …] */
function ultimosMeses(cantidad: number) {
  const nombreMes = new Intl.DateTimeFormat('es-CO', { month: 'long', year: 'numeric' })
  const hoy = new Date()

  return Array.from({ length: cantidad }, (_, i) => {
    const fecha = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1)
    const texto = nombreMes.format(fecha).replace(' de ', ' ') // "diciembre 2026"
    return {
      valor: `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}`,
      texto: texto.charAt(0).toUpperCase() + texto.slice(1), // "Diciembre 2026"
    }
  })
}

const MESES = ultimosMeses(6)

/** Dashboard del administrador (guía de diseño, Interfaz 1). Datos quemados. */
export function InicioPage() {
  // Mes seleccionado: por ahora solo visual (los datos quemados no cambian)
  const [mes, setMes] = useState(MESES[0].valor)

  return (
    <div className="dashboard">
      {/* ── Encabezado (componente compartido) ── */}
      <EncabezadoPagina titulo="Dashboard" descripcion="Resumen de la operación y pendientes de la empresa.">
        <select className="selector" value={mes} onChange={(e) => setMes(e.target.value)}>
          {MESES.map((m) => (
            <option key={m.valor} value={m.valor}>
              {m.texto}
            </option>
          ))}
        </select>

        <Link to="/viajes" className="btn btn--primario btn--con-icono">
          <Plus size={18} /> Programar viaje
        </Link>
      </EncabezadoPagina>

      {/* ── Indicadores: mismo componente, distintas props ── */}
      <div className="dashboard__indicadores">
        <TarjetaIndicador
          destacada
          titulo="Ingresos del mes"
          valor={formatearCOP(ingresosDelMes())}
          detalle="Valor de viajes no cancelados"
          icono={Banknote}
        />
        <TarjetaIndicador
          titulo="Gastos del mes"
          valor={formatearCOP(gastosDelMes())}
          detalle="Registrados · valor real"
          icono={Receipt}
        />
        <TarjetaIndicador
          titulo="Ganancia calculada"
          valor={formatearCOP(GANANCIA_CALCULADA)}
          detalle="Proyectada · no es dinero recibido"
          icono={TrendingUp}
        />
        <TarjetaIndicador
          titulo="Viajes en curso"
          valor={viajesEnCurso()}
          detalle="En ejecución o con novedad"
          icono={Truck}
        />
        <TarjetaIndicador
          titulo="Pendientes de liquidación"
          valor={pendientesDeLiquidacion()}
          detalle="Finalizados sin liquidar"
          icono={Hourglass}
        />
      </div>

      {/* ── Paneles ── */}
      <div className="dashboard__fila dashboard__fila--ancha">
        <ViajesRecientes />
        <DocumentosPorVencer />
      </div>

      <div className="dashboard__fila">
        <GastosPorCategoria />
        <PagosProgramados />
      </div>
    </div>
  )
}
