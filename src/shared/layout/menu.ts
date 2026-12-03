import {
  Calculator,
  ChartColumn,
  Container,
  FileText,
  IdCard,
  LayoutDashboard,
  Receipt,
  Route,
  Settings,
  Truck,
  UserRound,
  Wallet,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

// Estructura del menú lateral (guía de diseño, sección 6 "Navegación general").
// Para agregar o mover un módulo, solo se edita esta lista.

export interface ItemMenu {
  texto: string
  ruta: string
  icono: LucideIcon
}

export interface GrupoMenu {
  titulo: string
  items: ItemMenu[]
}

export const MENU: GrupoMenu[] = [
  {
    titulo: 'Operación',
    items: [
      { texto: 'Dashboard', ruta: '/', icono: LayoutDashboard },
      { texto: 'Viajes', ruta: '/viajes', icono: Route },
      { texto: 'Gastos', ruta: '/gastos', icono: Receipt },
      { texto: 'Mantenimiento', ruta: '/mantenimiento', icono: Wrench },
    ],
  },
  {
    titulo: 'Recursos',
    items: [
      { texto: 'Propietarios', ruta: '/propietarios', icono: UserRound },
      { texto: 'Vehículos', ruta: '/vehiculos', icono: Truck },
      { texto: 'Tráileres', ruta: '/trailers', icono: Container },
      { texto: 'Conductores', ruta: '/conductores', icono: IdCard },
      { texto: 'Documentos', ruta: '/documentos', icono: FileText },
    ],
  },
  {
    titulo: 'Finanzas',
    items: [
      { texto: 'Finanzas', ruta: '/finanzas', icono: Wallet },
      { texto: 'Liquidaciones', ruta: '/liquidaciones', icono: Calculator },
      { texto: 'Reportes', ruta: '/reportes', icono: ChartColumn },
    ],
  },
  {
    titulo: 'Administración',
    items: [{ texto: 'Usuarios y configuración', ruta: '/configuracion', icono: Settings }],
  },
]
