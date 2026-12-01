import { useNavigate } from 'react-router-dom'
import { useLogout, useUsuario } from '../auth/useAuth'

/** Pantalla provisional tras el login; el dashboard real es la Interfaz 1. */
export function InicioPage() {
  const { data: usuario } = useUsuario()
  const logout = useLogout()
  const navigate = useNavigate()

  return (
    <div className="pantalla-centro">
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ color: 'var(--color-primary)' }}>Bienvenido, {usuario?.name}</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>Rol: {usuario?.roles.join(', ') || 'sin rol asignado'}</p>
        <button
          className="btn btn--secundario"
          disabled={logout.isPending}
          onClick={() => logout.mutate(undefined, { onSettled: () => navigate('/login', { replace: true }) })}
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  )
}
