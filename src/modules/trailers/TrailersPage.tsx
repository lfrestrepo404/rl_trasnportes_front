import { Pencil, Plus } from 'lucide-react'
import { useState } from 'react'
import { CampoBusqueda } from '../../shared/components/CampoBusqueda'
import { EncabezadoPagina } from '../../shared/components/EncabezadoPagina'
import { EtiquetaEstado } from '../../shared/components/EtiquetaEstado'
import { Paginacion } from '../../shared/components/Paginacion'
import { PanelLateral } from '../../shared/components/PanelLateral'
import {
  ASIGNACIONES_VEHICULO_TRAILER,
  cambiarCabezote,
  vigenteDeTrailer,
  type AsignacionVehiculoTrailer,
} from '../asignaciones/datos'
import { PROPIETARIOS, nombreCompleto } from '../propietarios/datos'
import { VEHICULOS } from '../vehiculos/datos'
import { TRAILERS, type Trailer } from './datos'
import {
  FormularioTrailer,
  ID_FORMULARIO_TRAILER,
  type DatosAsignacion,
  type DatosTrailer,
} from './FormularioTrailer'

const POR_PAGINA = 8

type FiltroEstado = 'todos' | 'activos' | 'inactivos'
type EstadoPanel = { modo: 'cerrado' } | { modo: 'crear' } | { modo: 'editar'; trailer: Trailer }

function nombrePropietario(id: number | null) {
  const p = PROPIETARIOS.find((x) => x.id === id)
  return p ? nombreCompleto(p) : null
}

/** Placa del cabezote al que está asignado hoy el tráiler (RF-VEH-004). */
function placaCabezote(asignaciones: AsignacionVehiculoTrailer[], trailerId: number) {
  const asignacion = vigenteDeTrailer(asignaciones, trailerId)
  return asignacion ? VEHICULOS.find((v) => v.id === asignacion.vehiculoId)?.placa ?? null : null
}

/** Gestión de tráileres / semirremolques (RF-VEH-003). */
export function TrailersPage() {
  const [trailers, setTrailers] = useState<Trailer[]>(TRAILERS)
  // Las asignaciones también son estado: al cambiar el cabezote se cierra una y se abre otra
  const [asignaciones, setAsignaciones] = useState<AsignacionVehiculoTrailer[]>(ASIGNACIONES_VEHICULO_TRAILER)
  const [busqueda, setBusqueda] = useState('')
  const [estado, setEstado] = useState<FiltroEstado>('todos')
  const [pagina, setPagina] = useState(1)
  const [panel, setPanel] = useState<EstadoPanel>({ modo: 'cerrado' })

  // ── Datos derivados ──
  const texto = busqueda.trim().toLowerCase()

  const filtrados = trailers.filter((t) => {
    const coincideTexto =
      t.placa.toLowerCase().includes(texto) ||
      t.marca.toLowerCase().includes(texto) ||
      (nombrePropietario(t.propietarioId) ?? '').toLowerCase().includes(texto) ||
      (placaCabezote(asignaciones, t.id) ?? '').toLowerCase().includes(texto)
    const coincideEstado = estado === 'todos' || (estado === 'activos' ? t.activo : !t.activo)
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

  function guardar(datos: DatosTrailer, asignacion: DatosAsignacion) {
    let trailerId: number

    if (panel.modo === 'editar') {
      trailerId = panel.trailer.id
      setTrailers((lista) => lista.map((t) => (t.id === trailerId ? { id: trailerId, ...datos } : t)))
    } else {
      trailerId = Math.max(0, ...trailers.map((t) => t.id)) + 1
      setTrailers((lista) => [{ id: trailerId, ...datos }, ...lista])
      setBusqueda('')
      setEstado('todos')
      setPagina(1)
    }

    // Si cambió el cabezote: cerrar la asignación anterior y abrir la nueva (historial)
    setAsignaciones((lista) => cambiarCabezote(lista, trailerId, asignacion.vehiculoId, asignacion.desde))
    cerrarPanel()
  }

  const editando = panel.modo === 'editar' ? panel.trailer : undefined

  return (
    <div className="pagina">
      <EncabezadoPagina
        titulo="Tráileres"
        descripcion="Administra los tráileres y semirremolques utilizados en la operación."
      >
        <button
          type="button"
          className="btn btn--primario btn--con-icono"
          onClick={() => setPanel({ modo: 'crear' })}
        >
          <Plus size={18} /> Agregar tráiler
        </button>
      </EncabezadoPagina>

      <section className="panel">
        <div className="panel__cabecera">
          <CampoBusqueda
            valor={busqueda}
            onCambiar={cambiarBusqueda}
            placeholder="Buscar por placa, marca, propietario o cabezote"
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
                <th>Placa</th>
                <th>Marca · Modelo</th>
                <th>Propietario</th>
                <th>Cabezote asignado</th>
                <th>Estado</th>
                <th aria-label="Acciones" />
              </tr>
            </thead>
            <tbody>
              {visibles.map((t) => {
                const propietario = nombrePropietario(t.propietarioId)
                const cabezote = placaCabezote(asignaciones, t.id)
                return (
                  <tr key={t.id}>
                    <td>
                      <span className="placa">{t.placa}</span>
                    </td>
                    <td>{[t.marca, t.modelo].filter(Boolean).join(' · ')}</td>
                    <td>{propietario ?? <span className="tabla__secundario">Sin propietario</span>}</td>
                    <td>
                      {cabezote ? (
                        <span className="placa">{cabezote}</span>
                      ) : (
                        <span className="tabla__secundario">Sin asignar</span>
                      )}
                    </td>
                    <td>
                      <EtiquetaEstado
                        texto={t.activo ? 'Activo' : 'Inactivo'}
                        tono={t.activo ? 'exito' : 'neutro'}
                      />
                    </td>
                    <td>
                      <button
                        type="button"
                        className="boton-icono"
                        title="Editar"
                        onClick={() => setPanel({ modo: 'editar', trailer: t })}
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
                    No se encontraron tráileres con esos criterios.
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
          titulo={editando ? 'Editar tráiler' : 'Agregar tráiler'}
          descripcion={
            editando ? `Placa ${editando.placa}` : 'Registra los datos del tráiler, su propietario y documentación.'
          }
          onCerrar={cerrarPanel}
          pie={
            <>
              <button type="button" className="btn btn--neutro" onClick={cerrarPanel}>
                Cancelar
              </button>
              <button type="submit" form={ID_FORMULARIO_TRAILER} className="btn btn--primario">
                {editando ? 'Guardar cambios' : 'Registrar tráiler'}
              </button>
            </>
          }
        >
          <FormularioTrailer
            key={editando?.id ?? 'nuevo'}
            inicial={editando}
            otros={trailers.filter((t) => t.id !== editando?.id)}
            propietarios={PROPIETARIOS}
            vehiculos={VEHICULOS}
            asignaciones={asignaciones}
            onGuardar={guardar}
          />
        </PanelLateral>
      )}
    </div>
  )
}
