import { Search } from 'lucide-react'
import { useUsuario } from '../../modules/auth/useAuth'
import { Notificaciones } from './Notificaciones'

/** Iniciales para el avatar: "Luis Restrepo" → "LR" */
function iniciales(nombre: string) {
  return nombre
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((palabra) => palabra[0].toUpperCase())
    .join('')
}

export function Topbar() {
  const { data: usuario } = useUsuario()

  return (
    <header className="topbar">
      {/* Búsqueda: solo visual por ahora */}
      <label className="topbar__busqueda">
        <Search size={18} />
        <input type="search" placeholder="Buscar placa, manifiesto, conductor…" />
      </label>

      <div className="topbar__acciones">
        {/* Campana + menú de notificaciones (componente propio) */}
        <Notificaciones />

        {usuario && (
          <div className="topbar__perfil">
            <div className="topbar__avatar">{iniciales(usuario.name)}</div>
            <div>
              <p className="topbar__nombre">{usuario.name}</p>
              <p className="topbar__rol">{usuario.roles[0] ?? 'Sin rol'}</p>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
