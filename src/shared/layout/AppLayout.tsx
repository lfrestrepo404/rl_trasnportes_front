import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import './layout.css'

/**
 * Marco común de todas las pantallas internas.
 * <Outlet /> es el hueco donde se dibuja la pantalla de la ruta actual
 * (equivale a @yield('content') en un layout de Blade).
 */
export function AppLayout() {
  return (
    <div className="app">
      <Sidebar />
      <div className="app__principal">
        <Topbar />
        <main className="app__contenido">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
