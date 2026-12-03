import { Pencil, Plus } from 'lucide-react'
import { useState } from 'react'
import { CampoBusqueda } from '../../shared/components/CampoBusqueda'
import { EncabezadoPagina } from '../../shared/components/EncabezadoPagina'
import { EtiquetaEstado } from '../../shared/components/EtiquetaEstado'
import { Paginacion } from '../../shared/components/Paginacion'
import { PanelLateral } from '../../shared/components/PanelLateral'
import { formatearIdentificacion, iniciales } from '../../shared/lib/formato'
import { describirVencimiento, diasHasta } from '../../shared/lib/vencimientos'
import {
  ASIGNACIONES_CONDUCTOR_VEHICULO,
  cambiarVehiculoDeConductor,
  vehiculoVigenteDeConductor,
  type AsignacionConductorVehiculo,
} from '../asignaciones/datos'
import { VEHICULOS } from '../vehiculos/datos'
import { CONDUCTORES, TIPO_LICENCIA, nombreConductor, type Conductor } from './datos'
import {
  FormularioConductor,
  ID_FORMULARIO_CONDUCTOR,
  type DatosAsignacionVehiculo,
  type DatosConductor,
} from './FormularioConductor'

const POR_PAGINA = 8

type FiltroEstado = 'todos' | 'activos' | 'inactivos'
type EstadoPanel = { modo: 'cerrado' } | { modo: 'crear' } | { modo: 'editar'; conductor: Conductor }

/** Placa del vehículo que maneja hoy el conductor (RF-CON-003). */
function placaVehiculo(asignaciones: AsignacionConductorVehiculo[], conductorId: number) {
  const a = vehiculoVigenteDeConductor(asignaciones, conductorId)
  return a ? VEHICULOS.find((v) => v.id === a.vehiculoId)?.placa ?? null : null
}

/** RF-CON-002: "La licencia debe mostrar su fecha de vencimiento". */
function estadoLicencia(c: Conductor) {
  const licencia = c.documentos.find((d) => d.tipo === TIPO_LICENCIA)
  if (!licencia?.fechaVencimiento) return null
  return describirVencimiento(diasHasta(licencia.fechaVencimiento))
}

/** Gestión de conductores (RF-CON-001, RF-CON-002, RF-CON-003). */
export function ConductoresPage() {
  const [conductores, setConductores] = useState<Conductor[]>(CONDUCTORES)
  const [asignaciones, setAsignaciones] = useState<AsignacionConductorVehiculo[]>(ASIGNACIONES_CONDUCTOR_VEHICULO)
  const [busqueda, setBusqueda] = useState('')
  const [estado, setEstado] = useState<FiltroEstado>('todos')
  const [pagina, setPagina] = useState(1)
  const [panel, setPanel] = useState<EstadoPanel>({ modo: 'cerrado' })

  // ── Datos derivados ──
  const texto = busqueda.trim().toLowerCase()

  const filtrados = conductores.filter((c) => {
    const coincideTexto =
      nombreConductor(c).toLowerCase().includes(texto) ||
      c.numeroIdentificacion.includes(texto) ||
      (placaVehiculo(asignaciones, c.id) ?? '').toLowerCase().includes(texto)
    const coincideEstado = estado === 'todos' || (estado === 'activos' ? c.activo : !c.activo)
    return coincideTexto && coincideEstado
  })

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA))
  const visibles = filtrados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA)

  function cambiarBusqueda(valor: string) {
    setBusqueda(valor)
    setPagina(1)
  }

  function cambiarEstado(valor: FiltroEstado) {
    setEstado(valor)
    setPagina(1)
  }

  function cerrarPanel() {
    setPanel({ modo: 'cerrado' })
  }

  function guardar(datos: DatosConductor, asignacion: DatosAsignacionVehiculo) {
    let conductorId: number

    if (panel.modo === 'editar') {
      conductorId = panel.conductor.id
      setConductores((lista) => lista.map((c) => (c.id === conductorId ? { id: conductorId, ...datos } : c)))
    } else {
      conductorId = Math.max(0, ...conductores.map((c) => c.id)) + 1
      setConductores((lista) => [{ id: conductorId, ...datos }, ...lista])
      setBusqueda('')
      setEstado('todos')
      setPagina(1)
    }

    // Si cambió el vehículo: cerrar la asignación anterior y abrir la nueva (historial)
    setAsignaciones((lista) =>
      cambiarVehiculoDeConductor(lista, conductorId, asignacion.vehiculoId, asignacion.desde),
    )
    cerrarPanel()
  }

  const editando = panel.modo === 'editar' ? panel.conductor : undefined

  return (
    <div className="pagina">
      <EncabezadoPagina
        titulo="Conductores"
        descripcion="Administra los conductores vinculados a la operación, su documentación y vehículo asignado."
      >
        <button
          type="button"
          className="btn btn--primario btn--con-icono"
          onClick={() => setPanel({ modo: 'crear' })}
        >
          <Plus size={18} /> Agregar conductor
        </button>
      </EncabezadoPagina>

      <section className="panel">
        <div className="panel__cabecera">
          <CampoBusqueda
            valor={busqueda}
            onCambiar={cambiarBusqueda}
            placeholder="Buscar por nombre, identificación o placa"
          />
          <select
            className="selector selector--gris"
            value={estado}
            onChange={(e) => cambiarEstado(e.target.value as FiltroEstado)}
          >
            <option value="todos">Todos los estados</option>
            <option value="activos">Activos</option>
            <option value="inactivos">Inactivos</option>
          </select>
        </div>

        <div className="tabla-contenedor">
          <table className="tabla">
            <thead>
              <tr>
                <th>Conductor</th>
                <th>Teléfono · Ciudad</th>
                <th>Vehículo asignado</th>
                <th>Licencia</th>
                <th>Estado</th>
                <th aria-label="Acciones" />
              </tr>
            </thead>
            <tbody>
              {visibles.map((c) => {
                const placa = placaVehiculo(asignaciones, c.id)
                const licencia = estadoLicencia(c)
                return (
                  <tr key={c.id}>
                    <td>
                      <div className="celda-persona">
                        <span className="celda-persona__avatar">{iniciales(nombreConductor(c))}</span>
                        <span>
                          <span className="celda-persona__nombre">{nombreConductor(c)}</span>
                          <span className="celda-persona__secundario">
                            {formatearIdentificacion(c.tipoIdentificacion, c.numeroIdentificacion)}
                          </span>
                        </span>
                      </div>
                    </td>
                    <td>
                      {c.telefono}
                      {c.ciudad && <span className="tabla__secundario"> · {c.ciudad}</span>}
                    </td>
                    <td>
                      {placa ? <span className="placa">{placa}</span> : <span className="tabla__secundario">Sin asignar</span>}
                    </td>
                    <td>
                      {licencia ? (
                        <EtiquetaEstado texto={licencia.texto} tono={licencia.tono} />
                      ) : (
                        <span className="tabla__secundario">Sin fecha registrada</span>
                      )}
                    </td>
                    <td>
                      <EtiquetaEstado texto={c.activo ? 'Activo' : 'Inactivo'} tono={c.activo ? 'exito' : 'neutro'} />
                    </td>
                    <td>
                      <button
                        type="button"
                        className="boton-icono"
                        title="Editar"
                        onClick={() => setPanel({ modo: 'editar', conductor: c })}
                      >
                        <Pencil size={16} />
                      </button>
                    </td>
                  </tr>
                )
              })}

              {visibles.length === 0 && (
                <tr>
                  <td colSpan={6} className="tabla__vacia">
                    No se encontraron conductores con esos criterios.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Paginacion
          pagina={pagina}
          totalPaginas={totalPaginas}
          totalRegistros={filtrados.length}
          porPagina={POR_PAGINA}
          onCambiar={setPagina}
        />
      </section>

      {panel.modo !== 'cerrado' && (
        <PanelLateral
          titulo={editando ? 'Editar conductor' : 'Agregar conductor'}
          descripcion={
            editando
              ? nombreConductor(editando)
              : 'Registra los datos personales, documentación y vehículo asignado del conductor.'
          }
          onCerrar={cerrarPanel}
          pie={
            <>
              <button type="button" className="btn btn--neutro" onClick={cerrarPanel}>
                Cancelar
              </button>
              <button type="submit" form={ID_FORMULARIO_CONDUCTOR} className="btn btn--primario">
                {editando ? 'Guardar cambios' : 'Registrar conductor'}
              </button>
            </>
          }
        >
          <FormularioConductor
            key={editando?.id ?? 'nuevo'}
            inicial={editando}
            otros={conductores.filter((c) => c.id !== editando?.id)}
            vehiculos={VEHICULOS}
            asignaciones={asignaciones}
            onGuardar={guardar}
          />
        </PanelLateral>
      )}
    </div>
  )
}
