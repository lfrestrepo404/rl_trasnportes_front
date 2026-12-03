import { Pencil, Plus } from 'lucide-react'
import { useState } from 'react'
import { CampoBusqueda } from '../../shared/components/CampoBusqueda'
import { EncabezadoPagina } from '../../shared/components/EncabezadoPagina'
import { EtiquetaEstado } from '../../shared/components/EtiquetaEstado'
import { Paginacion } from '../../shared/components/Paginacion'
import { PanelLateral } from '../../shared/components/PanelLateral'
import { describirVencimiento, diasHasta } from '../../shared/lib/vencimientos'
import { PROPIETARIOS, nombreCompleto } from '../propietarios/datos'
import { VEHICULOS, type Vehiculo } from './datos'
import { FormularioVehiculo, ID_FORMULARIO_VEHICULO, type DatosVehiculo } from './FormularioVehiculo'

const POR_PAGINA = 8

type FiltroEstado = 'todos' | 'activos' | 'inactivos'
type EstadoPanel = { modo: 'cerrado' } | { modo: 'crear' } | { modo: 'editar'; vehiculo: Vehiculo }

/** Nombres de los propietarios de un vehículo, a partir de sus ids. */
function nombresPropietarios(ids: number[]) {
  return ids
    .map((id) => PROPIETARIOS.find((p) => p.id === id))
    .filter((p) => p !== undefined)
    .map((p) => nombreCompleto(p))
}

/**
 * Columna "Documentos": el documento más urgente del vehículo
 * (el que vence primero). RF-VEH-002: días restantes y vencidos visibles.
 */
function estadoDocumentos(v: Vehiculo) {
  const conFecha = v.documentos
    .filter((d) => d.fechaVencimiento)
    .map((d) => ({ tipo: d.tipo, dias: diasHasta(d.fechaVencimiento) }))
    .sort((a, b) => a.dias - b.dias) // el más próximo primero

  if (conFecha.length === 0) return null
  const masUrgente = conFecha[0]
  return { tipo: masUrgente.tipo, ...describirVencimiento(masUrgente.dias) }
}

/** Gestión de vehículos / cabezotes (RF-VEH-001, RF-VEH-002). */
export function VehiculosPage() {
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>(VEHICULOS)
  const [busqueda, setBusqueda] = useState('')
  const [estado, setEstado] = useState<FiltroEstado>('todos')
  const [pagina, setPagina] = useState(1)
  const [panel, setPanel] = useState<EstadoPanel>({ modo: 'cerrado' })

  // ── Datos derivados ──
  const texto = busqueda.trim().toLowerCase()

  const filtrados = vehiculos.filter((v) => {
    const coincideTexto =
      v.placa.toLowerCase().includes(texto) ||
      v.marca.toLowerCase().includes(texto) ||
      nombresPropietarios(v.propietarios).some((n) => n.toLowerCase().includes(texto))
    const coincideEstado = estado === 'todos' || (estado === 'activos' ? v.activo : !v.activo)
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

  function guardar(datos: DatosVehiculo) {
    if (panel.modo === 'editar') {
      const id = panel.vehiculo.id
      setVehiculos((lista) => lista.map((v) => (v.id === id ? { id, ...datos } : v)))
    } else {
      const nuevoId = Math.max(0, ...vehiculos.map((v) => v.id)) + 1
      setVehiculos((lista) => [{ id: nuevoId, ...datos }, ...lista])
      setBusqueda('')
      setEstado('todos')
      setPagina(1)
    }
    cerrarPanel()
  }

  const editando = panel.modo === 'editar' ? panel.vehiculo : undefined

  return (
    <div className="pagina">
      <EncabezadoPagina
        titulo="Vehículos"
        descripcion="Administra los cabezotes vinculados a la operación, sus propietarios y documentos."
      >
        <button
          type="button"
          className="btn btn--primario btn--con-icono"
          onClick={() => setPanel({ modo: 'crear' })}
        >
          <Plus size={18} /> Agregar vehículo
        </button>
      </EncabezadoPagina>

      <section className="panel">
        <div className="panel__cabecera">
          <CampoBusqueda
            valor={busqueda}
            onCambiar={cambiarBusqueda}
            placeholder="Buscar por placa, marca o propietario"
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
                <th>Marca · Modelo · Año</th>
                <th>Propietario(s)</th>
                <th>Documentos</th>
                <th>Estado</th>
                <th aria-label="Acciones" />
              </tr>
            </thead>
            <tbody>
              {visibles.map((v) => {
                const docs = estadoDocumentos(v)
                const nombres = nombresPropietarios(v.propietarios)
                return (
                  <tr key={v.id}>
                    <td>
                      <span className="placa">{v.placa}</span>
                    </td>
                    <td>{[v.marca, v.modelo, v.anio].filter(Boolean).join(' · ')}</td>
                    <td>
                      {nombres.length === 0 ? (
                        <span className="tabla__secundario">Sin propietario</span>
                      ) : (
                        <>
                          {nombres[0]}
                          {nombres.length > 1 && (
                            <span className="tabla__secundario" title={nombres.slice(1).join(', ')}>
                              {' '}+{nombres.length - 1}
                            </span>
                          )}
                        </>
                      )}
                    </td>
                    <td>
                      {docs ? (
                        <span className="celda-documento">
                          <EtiquetaEstado texto={docs.texto} tono={docs.tono} />
                          <span className="tabla__secundario">{docs.tipo}</span>
                        </span>
                      ) : (
                        <span className="tabla__secundario">Sin fechas registradas</span>
                      )}
                    </td>
                    <td>
                      <EtiquetaEstado
                        texto={v.activo ? 'Activo' : 'Inactivo'}
                        tono={v.activo ? 'exito' : 'neutro'}
                      />
                    </td>
                    <td>
                      <button
                        type="button"
                        className="boton-icono"
                        title="Editar"
                        onClick={() => setPanel({ modo: 'editar', vehiculo: v })}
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
                    No se encontraron vehículos con esos criterios.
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
          titulo={editando ? 'Editar vehículo' : 'Agregar vehículo'}
          descripcion={
            editando
              ? `Placa ${editando.placa}`
              : 'Registra los datos del cabezote, sus propietarios y documentos.'
          }
          onCerrar={cerrarPanel}
          pie={
            <>
              <button type="button" className="btn btn--neutro" onClick={cerrarPanel}>
                Cancelar
              </button>
              <button type="submit" form={ID_FORMULARIO_VEHICULO} className="btn btn--primario">
                {editando ? 'Guardar cambios' : 'Registrar vehículo'}
              </button>
            </>
          }
        >
          <FormularioVehiculo
            key={editando?.id ?? 'nuevo'}
            inicial={editando}
            otros={vehiculos.filter((v) => v.id !== editando?.id)}
            propietarios={PROPIETARIOS}
            onGuardar={guardar}
          />
        </PanelLateral>
      )}
    </div>
  )
}
