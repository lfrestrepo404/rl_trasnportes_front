import { useUsuario } from '../auth/useAuth'

/** Dashboard del administrador (Interfaz 1). Contenido pendiente: Parte 2. */
export function InicioPage() {
  const { data: usuario } = useUsuario()

  return (
    <div>
      <h1 style={{ margin: 0, color: 'var(--color-primary)' }}>Bienvenido, {usuario?.name}</h1>
      <p style={{ color: 'var(--color-text-muted)' }}>Resumen de la operación.</p>
    </div>
  )
}
