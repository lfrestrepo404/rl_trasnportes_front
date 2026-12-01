import axios, { AxiosError } from 'axios'

/**
 * Cliente HTTP de la API Laravel.
 * Autenticación Sanctum SPA: cookie de sesión + token XSRF, por eso
 * withCredentials y withXSRFToken (el backend está en otro puerto/origen).
 */
export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  withXSRFToken: true,
  headers: {
    Accept: 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
})

/** Debe llamarse antes del login para obtener la cookie XSRF-TOKEN. */
export function obtenerCsrfCookie() {
  return http.get('/sanctum/csrf-cookie')
}

interface ErrorValidacion {
  message?: string
  errors?: Record<string, string[]>
}

/** Extrae un mensaje legible de un error de la API. */
export function mensajeDeError(error: unknown): string {
  if (error instanceof AxiosError) {
    const data = error.response?.data as ErrorValidacion | undefined
    const primerError = data?.errors ? Object.values(data.errors)[0]?.[0] : undefined
    if (primerError) return primerError
    if (error.response?.status === 429) return 'Demasiados intentos. Espere un minuto e intente de nuevo.'
    if (data?.message) return data.message
    if (!error.response) return 'No fue posible conectar con el servidor.'
  }
  return 'Ocurrió un error inesperado.'
}
