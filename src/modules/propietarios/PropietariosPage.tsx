import { Pencil, Plus } from 'lucide-react'
import { useState } from 'react'
import { CampoBusqueda } from '../../shared/components/CampoBusqueda'
import { EncabezadoPagina } from '../../shared/components/EncabezadoPagina'
import { EtiquetaEstado } from '../../shared/components/EtiquetaEstado'
import { Paginacion } from '../../shared/components/Paginacion'
import { PanelLateral } from '../../shared/components/PanelLateral'
import { formatearIdentificacion, iniciales } from '../../shared/lib/formato'
import { PROPIETARIOS, nombreCompleto, type Propietario } from './datos'
import {
  FormularioPropietario,
  ID_FORMULARIO_PROPIETARIO,
  type DatosPropietario,
} from './FormularioPropietario'

const POR_PAGINA = 8

type FiltroEstado = 'todos' | 'activos' | 'inactivos'

/** Qué muestra el panel lateral: nada, un formulario vacío o uno con un propietario. */
type EstadoPanel = { modo: 'cerrado' } | { modo: 'crear' } | { modo: 'editar'; propietario: Propietario }

/** Gestión de propietarios (RF-PRO-001): lista + panel lateral para registrar y editar. */
export function PropietariosPage() {
  // ── Estado de la pantalla ──
  // La lista ahora es estado: al guardar se agrega o actualiza (solo en memoria, sin API)
  const [propietarios, setPropietarios] = useState<Propietario[]>(PROPIETARIOS)
  const [busqueda, setBusqueda] = useState('')
  const [estado, setEstado] = useState<FiltroEstado>('todos')
  const [pagina, setPagina] = useState(1)
  const [panel, setPanel] = useState<EstadoPanel>({ modo: 'cerrado' })

  // ── Datos derivados: se recalculan en cada dibujo a partir del estado ──
  const texto = busqueda.trim().toLowerCase()

  const filtrados = propietarios.filter((p) => {
    const coincideTexto =
      nombreCompleto(p).toLowerCase().includes(texto) || p.numeroIdentificacion.includes(texto)
    const coincideEstado =
      estado === 'todos' || (estado === 'activos' ? p.activo : !p.activo)
    return coincideTexto && coincideEstado
  })

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA))
  const visibles = filtrados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA)

  // Al cambiar un filtro se vuelve a la página 1 (si no, podrías quedar en una página vacía)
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

  /** Crear: se agrega al inicio de la lista. Editar: se reemplaza el que tiene el mismo id. */
  function guardar(datos: DatosPropietario) {
    if (panel.modo === 'editar') {
      const id = panel.propietario.id
      setPropietarios((lista) => lista.map((p) => (p.id === id ? { ...p, ...datos } : p)))
    } else {
      const nuevoId = Math.max(0, ...propietarios.map((p) => p.id)) + 1
      setPropietarios((lista) => [{ id: nuevoId, vehiculos: [], ...datos }, ...lista])
      setBusqueda('')
      setEstado('todos')
      setPagina(1) // para que se vea el nuevo arriba
    }
    cerrarPanel()
  }

  const editando = panel.modo === 'editar' ? panel.propietario : undefined

  return (
    <div className="pagina">
      <EncabezadoPagina
        titulo="Propietarios"
        descripcion="Administra los propietarios vinculados a la empresa y sus vehículos."
      >
        <button
          type="button"
          className="btn btn--primario btn--con-icono"
          onClick={() => setPanel({ modo: 'crear' })}
        >
          <Plus size={18} /> Agregar propietario
        </button>
      </EncabezadoPagina>

      <section className="panel">
        {/* ── Barra de búsqueda y filtros ── */}
        <div className="panel__cabecera">
          <CampoBusqueda
            valor={busqueda}
            onCambiar={cambiarBusqueda}
            placeholder="Buscar por nombre o identificación"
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

        {/* ── Tabla ── */}
        <div className="tabla-contenedor">
          <table className="tabla">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Identificación</th>
                <th>Celular</th>
                <th>Ciudad</th>
                <th>Vehículos</th>
                <th>Estado</th>
                <th aria-label="Acciones" />
              </tr>
            </thead>
            <tbody>
              {visibles.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="celda-persona">
                      <span className="celda-persona__avatar">{iniciales(nombreCompleto(p))}</span>
                      <span className="celda-persona__nombre">{nombreCompleto(p)}</span>
                    </div>
                  </td>
                  <td>{formatearIdentificacion(p.tipoIdentificacion, p.numeroIdentificacion)}</td>
                  <td>{p.celular}</td>
                  <td>{p.ciudad}</td>
                  <td>
                    {p.vehiculos.length === 0 ? (
                      <span className="tabla__secundario">Sin vehículos</span>
                    ) : (
                      <>
                        <strong>{p.vehiculos.length}</strong>
                        <span className="tabla__secundario"> · {p.vehiculos.join(', ')}</span>
                      </>
                    )}
                  </td>
                  <td>
                    <EtiquetaEstado
                      texto={p.activo ? 'Activo' : 'Inactivo'}
                      tono={p.activo ? 'exito' : 'neutro'}
                    />
                  </td>
                  <td>
                    <button
                      type="button"
                      className="boton-icono"
                      title="Editar"
                      onClick={() => setPanel({ modo: 'editar', propietario: p })}
                    >
                      <Pencil size={16} />
                    </button>
                  </td>
                </tr>
              ))}

              {/* Sin resultados */}
              {visibles.length === 0 && (
                <tr>
                  <td colSpan={7} className="tabla__vacia">
                    No se encontraron propietarios con esos criterios.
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

      {/* ── Panel lateral: registrar / editar ── */}
      {panel.modo !== 'cerrado' && (
        <PanelLateral
          titulo={editando ? 'Editar propietario' : 'Agregar propietario'}
          descripcion={
            editando
              ? nombreCompleto(editando)
              : 'Registra los datos personales, de contacto y documentos del propietario.'
          }
          onCerrar={cerrarPanel}
          pie={
            <>
              <button type="button" className="btn btn--neutro" onClick={cerrarPanel}>
                Cancelar
              </button>
              {/* form="…" conecta este botón con el formulario aunque esté fuera de él */}
              <button type="submit" form={ID_FORMULARIO_PROPIETARIO} className="btn btn--primario">
                {editando ? 'Guardar cambios' : 'Registrar propietario'}
              </button>
            </>
          }
        >
          <FormularioPropietario
            key={editando?.id ?? 'nuevo'} // al cambiar de propietario, el formulario arranca de cero
            inicial={editando}
            otros={propietarios.filter((p) => p.id !== editando?.id)}
            onGuardar={guardar}
          />
        </PanelLateral>
      )}
    </div>
  )
}
