import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import * as authApi from './api'

export const SESION_KEY = ['auth', 'me'] as const

/** Usuario de la sesión actual; null si no hay sesión. */
export function useUsuario() {
  return useQuery({
    queryKey: SESION_KEY,
    queryFn: async () => {
      try {
        return await authApi.usuarioActual()
      } catch (error) {
        const status = error instanceof AxiosError ? error.response?.status : undefined
        if (status === 401 || status === 403) return null
        throw error
      }
    },
    staleTime: 5 * 60 * 1000,
    retry: false,
  })
}

export function useLogin() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (usuario) => queryClient.setQueryData(SESION_KEY, usuario),
  })
}

export function useLogout() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: authApi.logout,
    onSettled: () => {
      queryClient.clear()
      queryClient.setQueryData(SESION_KEY, null)
    },
  })
}
