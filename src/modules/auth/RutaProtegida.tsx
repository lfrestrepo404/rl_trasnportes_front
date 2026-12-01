import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useUsuario } from './useAuth'

/** Solo deja pasar a usuarios autenticados; si no, redirige al login. */
export function RutaProtegida() {
  const { data: usuario, isPending, isError } = useUsuario()
  const location = useLocation()

  if (isPending) return <div className="pantalla-centro">Cargando…</div>
  if (isError) return <div className="pantalla-centro">No fue posible conectar con el servidor.</div>
  if (!usuario) return <Navigate to="/login" replace state={{ desde: location.pathname }} />

  return <Outlet />
}
