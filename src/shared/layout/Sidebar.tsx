import { LogOut } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import logo from '../../assets/logo-color.png'
import { useLogout } from '../../modules/auth/useAuth'
import { MENU } from './menu'

export function Sidebar() {
  const logout = useLogout()
  const navigate = useNavigate()

  function cerrarSesion() {
    logout.mutate(undefined, { onSettled: () => navigate('/login', { replace: true }) })
  }

  return (
    <aside className="sidebar">
      <img src={logo} alt="RL Transporte de Carga" className="sidebar__logo" />

      <nav className="sidebar__nav">
        {/* Un bloque por grupo, y dentro un enlace por módulo (doble .map) */}
        {MENU.map((grupo) => (
          <div key={grupo.titulo} className="sidebar__grupo">
            <p className="sidebar__titulo">{grupo.titulo}</p>

            {grupo.items.map((item) => (
              // NavLink = enlace que sabe si su ruta es la actual (isActive)
              <NavLink
                key={item.ruta}
                to={item.ruta}
                end={item.ruta === '/'} // "/" solo activo en la raíz exacta
                title={item.texto}
                className={({ isActive }) =>
                  isActive ? 'sidebar__item sidebar__item--activo' : 'sidebar__item'
                }
              >
                <item.icono size={20} strokeWidth={1.75} />
                <span>{item.texto}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <button
        type="button"
        className="sidebar__item sidebar__salir"
        onClick={cerrarSesion}
        disabled={logout.isPending}
        title="Cerrar sesión"
      >
        <LogOut size={20} strokeWidth={1.75} />
        <span>Cerrar sesión</span>
      </button>
    </aside>
  )
}
