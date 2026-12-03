import { useState, type ReactNode } from 'react'
import { NotificacionesContext } from './contexto'
import { NOTIFICACIONES, type Notificacion } from './datos'

/**
 * Dueño del estado de las notificaciones. Todo lo que esté dentro de él
 * (topbar, páginas) ve la MISMA lista: si una se marca leída en la página,
 * el contador de la campana se actualiza solo.
 */
export function NotificacionesProvider({ children }: { children: ReactNode }) {
  const [notificaciones, setNotificaciones] = useState<Notificacion[]>(NOTIFICACIONES)

  function cambiarLeida(id: number, leida: boolean) {
    setNotificaciones((lista) => lista.map((n) => (n.id === id ? { ...n, leida } : n)))
  }

  const valor = {
    notificaciones,
    sinLeer: notificaciones.filter((n) => !n.leida).length,
    marcarLeida: (id: number) => cambiarLeida(id, true),
    marcarNoLeida: (id: number) => cambiarLeida(id, false),
    marcarTodasLeidas: () => setNotificaciones((lista) => lista.map((n) => ({ ...n, leida: true }))),
  }

  return <NotificacionesContext.Provider value={valor}>{children}</NotificacionesContext.Provider>
}
