import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LoginPage } from './modules/auth/LoginPage'
import { ConductoresPage } from './modules/conductores/ConductoresPage'
import { RutaProtegida } from './modules/auth/RutaProtegida'
import { InicioPage } from './modules/dashboard/InicioPage'
import { NotificacionesPage } from './modules/notificaciones/NotificacionesPage'
import { PropietariosPage } from './modules/propietarios/PropietariosPage'
import { TrailersPage } from './modules/trailers/TrailersPage'
import { VehiculosPage } from './modules/vehiculos/VehiculosPage'
import { EnConstruccion } from './shared/components/EnConstruccion'
import { AppLayout } from './shared/layout/AppLayout'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { refetchOnWindowFocus: false },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Pública */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protegidas: primero se valida la sesión, luego se dibuja el layout */}
          <Route element={<RutaProtegida />}>
            <Route element={<AppLayout />}>
              <Route path="/" element={<InicioPage />} />
              <Route path="/propietarios" element={<PropietariosPage />} />
              <Route path="/vehiculos" element={<VehiculosPage />} />
              <Route path="/trailers" element={<TrailersPage />} />
              <Route path="/conductores" element={<ConductoresPage />} />
              <Route path="/notificaciones" element={<NotificacionesPage />} />
              {/* Cualquier otra ruta del menú: módulo aún no construido */}
              <Route path="*" element={<EnConstruccion />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
