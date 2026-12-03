import { Link } from 'react-router-dom'
import { EtiquetaEstado, type TonoEtiqueta } from '../../../shared/components/EtiquetaEstado'
import { formatearCOP, formatearFecha } from '../../../shared/lib/formato'
import { VIAJES_RECIENTES, type EstadoViaje } from '../datos'

// Qué color le corresponde a cada estado del viaje
const TONO_POR_ESTADO: Record<EstadoViaje, TonoEtiqueta> = {
  Programado: 'neutro',
  'En ejecución': 'info',
  Finalizado: 'exito',
  'Con novedad': 'advertencia',
  Cancelado: 'peligro',
}

export function ViajesRecientes() {
  return (
    <section className="panel">
      <div className="panel__cabecera">
        <h2 className="panel__titulo">Viajes recientes</h2>
        <Link to="/viajes" className="panel__enlace">Ver todos</Link>
      </div>

      <div className="tabla-contenedor">
        <table className="tabla">
          <thead>
            <tr>
              <th>Manifiesto</th>
              <th>Placa</th>
              <th>Empresa</th>
              <th>Ruta</th>
              <th>Inicio</th>
              <th className="tabla__numero">Valor</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {VIAJES_RECIENTES.map((viaje) => (
              <tr key={viaje.manifiesto}>
                <td className="tabla__fuerte">{viaje.manifiesto}</td>
                <td>{viaje.placa}</td>
                <td>{viaje.empresa}</td>
                <td>{viaje.origen} → {viaje.destino}</td>
                <td>{formatearFecha(viaje.fechaInicio)}</td>
                <td className="tabla__numero">{formatearCOP(viaje.valor)}</td>
                <td>
                  <EtiquetaEstado texto={viaje.estado} tono={TONO_POR_ESTADO[viaje.estado]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
