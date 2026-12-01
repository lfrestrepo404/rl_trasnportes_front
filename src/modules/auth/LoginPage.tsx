import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import logo from '../../assets/logo-color.png'
import { mensajeDeError } from '../../shared/lib/api'
import { useLogin, useUsuario } from './useAuth'
import './login.css'

export function LoginPage() {
  const { data: usuario } = useUsuario()
  const loginMutation = useLogin()
  const navigate = useNavigate()
  const location = useLocation()
  const destino = (location.state as { desde?: string } | null)?.desde ?? '/'

  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)

  if (usuario) return <Navigate to={destino} replace />

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    loginMutation.mutate(
      { login: login.trim(), password, remember },
      { onSuccess: () => navigate(destino, { replace: true }) },
    )
  }

  return (
    <div className="login">
      <form className="login__card" onSubmit={onSubmit} noValidate>
        <img src={logo} alt="RL Transporte de Carga" className="login__logo" />
        <h1 className="login__titulo">Iniciar sesión</h1>
        <p className="login__sub">Plataforma de gestión integral</p>

        {loginMutation.isError && (
          <div className="login__error" role="alert">
            {mensajeDeError(loginMutation.error)}
          </div>
        )}

        <label className="campo">
          <span>Correo o usuario</span>
          <input
            type="text"
            autoComplete="username"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            required
            autoFocus
          />
        </label>

        <label className="campo">
          <span>Contraseña</span>
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        <label className="login__recordar">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          Mantener sesión iniciada
        </label>

        <button
          type="submit"
          className="btn btn--primario"
          disabled={loginMutation.isPending || !login.trim() || !password}
        >
          {loginMutation.isPending ? 'Ingresando…' : 'Ingresar'}
        </button>
      </form>
    </div>
  )
}
