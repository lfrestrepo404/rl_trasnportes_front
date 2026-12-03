import { CheckCheck, Circle, CircleCheck } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { EncabezadoPagina } from '../../shared/components/EncabezadoPagina'
import { useNotificaciones } from './contexto'
import { CATEGORIA_POR_TIPO, type CategoriaNotificacion, type Notificacion } from './datos'
import { ItemNotificacion } from './ItemNotificacion'
import { FILTROS_CATEGORIA, grupoPorDia } from './utilidades'

type FiltroLectura = 'todas' | 'sin-leer' | 'leidas'

const ORDEN_GRUPOS = ['Hoy', 'Ayer', 'Anteriores']

/** "Ver todas las notificaciones": filtros por categoría y lectura, agrupadas por día. */
export function NotificacionesPage() {
  const { notificaciones, sinLeer, marcarLeida, marcarNoLeida, marcarTodasLeidas } = useNotificaciones()
  const [categoria, setCategoria] = useState<'todas' | CategoriaNotificacion>('todas')
  const [lectura, setLectura] = useState<FiltroLectura>('todas')
  const navigate = useNavigate()

  // ── Datos derivados ──
  const filtradas = notificaciones
    .filter((n) => categoria === 'todas' || CATEGORIA_POR_TIPO[n.tipo] === categoria)
    .filter((n) => lectura === 'todas' || (lectura === 'sin-leer' ? !n.leida : n.leida))
    .sort((a, b) => a.minutosAtras - b.minutosAtras) // más recientes primero

  // Agrupar por día: { Hoy: [...], Ayer: [...], Anteriores: [...] }
  const grupos = ORDEN_GRUPOS.map((dia) => ({
    dia,
    items: filtradas.filter((n) => grupoPorDia(n.minutosAtras) === dia),
  })).filter((g) => g.items.length > 0)

  function abrir(n: Notificacion) {
    marcarLeida(n.id)
    navigate(n.ruta)
  }

  return (
    <div className="pagina">
      <EncabezadoPagina
        titulo="Notificaciones"
        descripcion={`Alertas y avisos de la operación · ${sinLeer} sin leer.`}
      >
        <button
          type="button"
          className="btn btn--neutro btn--con-icono"
          onClick={marcarTodasLeidas}
          disabled={sinLeer === 0}
        >
          <CheckCheck size={18} /> Marcar todas como leídas
        </button>
      </EncabezadoPagina>

      <section className="panel">
        <div className="panel__cabecera">
          <div className="pagina-notificaciones__filtros">
            {FILTROS_CATEGORIA.map((f) => (
              <button
                key={f.valor}
                type="button"
                className={categoria === f.valor ? 'filtro filtro--activo' : 'filtro'}
                onClick={() => setCategoria(f.valor)}
              >
                {f.texto}
              </button>
            ))}
          </div>

          <select
            className="selector selector--gris"
            value={lectura}
            onChange={(e) => setLectura(e.target.value as FiltroLectura)}
          >
            <option value="todas">Leídas y sin leer</option>
            <option value="sin-leer">Solo sin leer</option>
            <option value="leidas">Solo leídas</option>
          </select>
        </div>

        {grupos.length === 0 && (
          <p className="pagina-notificaciones__vacia">No hay notificaciones con esos filtros.</p>
        )}

        {grupos.map((g) => (
          <div key={g.dia} className="pagina-notificaciones__grupo">
            <h3 className="pagina-notificaciones__dia">{g.dia}</h3>
            <ul className="pagina-notificaciones__lista">
              {g.items.map((n) => (
                <li key={n.id}>
                  <ItemNotificacion
                    notificacion={n}
                    onAbrir={() => abrir(n)}
                    acciones={
                      <button
                        type="button"
                        className="boton-icono"
                        title={n.leida ? 'Marcar como no leída' : 'Marcar como leída'}
                        onClick={() => (n.leida ? marcarNoLeida(n.id) : marcarLeida(n.id))}
                      >
                        {n.leida ? <Circle size={16} /> : <CircleCheck size={16} />}
                      </button>
                    }
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  )
}
