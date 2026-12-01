import { http, obtenerCsrfCookie } from '../../shared/lib/api'

export type Rol = 'administrador' | 'conductor' | 'propietario'

export interface Usuario {
  id: number
  name: string
  username: string
  email: string
  telefono: string | null
  activo: boolean
  roles: Rol[]
  permisos: string[]
  ultimo_acceso_at: string | null
}

export interface Credenciales {
  login: string
  password: string
  remember?: boolean
}

export async function login(credenciales: Credenciales): Promise<Usuario> {
  await obtenerCsrfCookie()
  const { data } = await http.post<{ data: Usuario }>('/api/v1/auth/login', credenciales)
  return data.data
}

export async function logout(): Promise<void> {
  await http.post('/api/v1/auth/logout')
}

export async function usuarioActual(): Promise<Usuario> {
  const { data } = await http.get<{ data: Usuario }>('/api/v1/auth/me')
  return data.data
}
