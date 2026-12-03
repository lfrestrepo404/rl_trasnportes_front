import { Bell } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useNotificaciones } from '../../modules/notificaciones/contexto'
import { CATEGORIA_POR_TIPO, type CategoriaNotificacion, type Notificacion } from '../../modules/notificaciones/datos'
import { ItemNotificacion } from '../../modules/notificaciones/ItemNotificacion'
import { FILTROS_CATEGORIA } from '../../modules/notificaciones/utilidades'

/** Campana del topbar + menú desplegable. Los datos vienen del contexto compartido. */
export function Notificaciones() {
  const { notificaciones, sinLeer, marcarLeida, marcarTodasLeidas } = useNotificaciones()
  const [abierto, setAbierto] = useState(false)
  const [filtro, setFiltro] = useState<'todas' | CategoriaNotificacion>('todas')
  const navigate = useNavigate()

  // useRef: una "referencia" a un elemento del HTML, para saber si un clic cayó dentro o fuera
  const contenedor = useRef<HTMLDivElement>(null)

  const visibles = notificaciones.filter(
    (n) => filtro === 'todas' || CATEGORIA_POR_TIPO[n.tipo] === filtro,
  )

  // Cerrar con clic fuera o con Esc (solo mientras está abierto)
  useEffect(() => {
    if (!abierto) return

    function alHacerClic(e: MouseEvent) {
      if (contenedor.current && !contenedor.current.contains(e.target as Node)) setAbierto(false)
    }
    function alPresionarTecla(e: KeyboardEvent) {
      if (e.key === 'Escape') setAbierto(false)
    }

    document.addEventListener('mousedown', alHacerClic)
    document.addEventListener('keydown', alPresionarTecla)
    return () => {
      document.removeEventListener('mousedown', alHacerClic)
      document.removeEventListener('keydown', alPresionarTecla)
    }
  }, [abierto])

  function abrirNotificacion(n: Notificacion) {
    marcarLeida(n.id)
    setAbierto(false)
    navigate(n.ruta)
  }

  return (
    <div className="notificaciones" ref={contenedor}>
      <button
        type="button"
        className="topbar__icono"
        aria-label={`Notificaciones (${sinLeer} sin leer)`}
        aria-expanded={abierto}
        onClick={() => setAbierto(!abierto)}
      >
        <Bell size={20} strokeWidth={1.75} />
        {sinLeer > 0 && <span className="topbar__badge">{sinLeer}</span>}
      </button>

      {abierto && (
        <div className="notificaciones__menu" role="dialog" aria-label="Notificaciones">
          <header className="notificaciones__cabecera">
            <h2 className="notificaciones__titulo">Notificaciones</h2>
            {sinLeer > 0 && (
              <button type="button" className="notificaciones__enlace" onClick={marcarTodasLeidas}>
                Marcar todas como leídas
              </button>
            )}
          </header>

          <div className="notificaciones__filtros">
            {FILTROS_CATEGORIA.map((f) => (
              <button
                key={f.valor}
                type="button"
                className={filtro === f.valor ? 'filtro filtro--activo' : 'filtro'}
                onClick={() => setFiltro(f.valor)}
              >
                {f.texto}
              </button>
            ))}
          </div>

          <ul className="notificaciones__lista">
            {visibles.map((n) => (
              <li key={n.id}>
                <ItemNotificacion notificacion={n} onAbrir={() => abrirNotificacion(n)} />
              </li>
            ))}

            {visibles.length === 0 && (
              <li className="notificaciones__vacio">No hay notificaciones en esta categoría.</li>
            )}
          </ul>

          <footer className="notificaciones__pie">
            <button
              type="button"
              className="notificaciones__enlace"
              onClick={() => {
                setAbierto(false)
                navigate('/notificaciones')
              }}
            >
              Ver todas las notificaciones
            </button>
          </footer>
        </div>
      )}
    </div>
  )
}
