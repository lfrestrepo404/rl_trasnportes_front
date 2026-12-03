import type { ReactNode } from 'react'
import type { Notificacion } from './datos'
import { haceCuanto, ICONO_POR_TIPO } from './utilidades'
import './notificaciones.css'

interface Props {
  notificacion: Notificacion
  onAbrir: () => void
  acciones?: ReactNode // botones extra a la derecha (solo en la página)
}

/** Una notificación. La usan el menú de la campana y la página "Ver todas". */
export function ItemNotificacion({ notificacion: n, onAbrir, acciones }: Props) {
  const Icono = ICONO_POR_TIPO[n.tipo]

  return (
    <div className={n.leida ? 'notificacion' : 'notificacion notificacion--sin-leer'}>
      <button type="button" className="notificacion__principal" onClick={onAbrir}>
        <span
          className={`notificacion__icono notificacion__icono--${n.tipo}${
            n.urgente ? ' notificacion__icono--urgente' : ''
          }`}
        >
          <Icono size={18} strokeWidth={1.9} />
        </span>
        <span className="notificacion__texto">
          <span className="notificacion__titulo">{n.titulo}</span>
          <span className="notificacion__detalle">{n.detalle}</span>
          <span className="notificacion__tiempo">{haceCuanto(n.minutosAtras)}</span>
        </span>
        {!n.leida && <span className="notificacion__punto" aria-label="Sin leer" />}
      </button>

      {acciones && <div className="notificacion__acciones">{acciones}</div>}
    </div>
  )
}
