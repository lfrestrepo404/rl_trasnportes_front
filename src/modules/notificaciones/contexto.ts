import { createContext, useContext } from 'react'
import type { Notificacion } from './datos'

/**
 * Context = un "lugar común" de datos que cualquier componente de adentro
 * puede leer sin pasarlo de padre a hijo por props.
 * Aquí lo comparten la campana del topbar y la página de notificaciones.
 */
export interface ValorNotificaciones {
  notificaciones: Notificacion[]
  sinLeer: number
  marcarLeida: (id: number) => void
  marcarNoLeida: (id: number) => void
  marcarTodasLeidas: () => void
}

export const NotificacionesContext = createContext<ValorNotificaciones | null>(null)

/** Hook para leer el contexto desde cualquier componente. */
export function useNotificaciones() {
  const valor = useContext(NotificacionesContext)
  if (!valor) throw new Error('useNotificaciones debe usarse dentro de <NotificacionesProvider>')
  return valor
}
