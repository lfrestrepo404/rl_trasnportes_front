import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import logo from '../../assets/logo-color.png'
import { mensajeDeError } from '../../shared/lib/api'
import { CarruselLogin } from './CarruselLogin'
import { useLogin, useUsuario } from './useAuth'
import './login.css'

export function LoginPage() {
  // ───────────── LÓGICA (equivale al .ts de Angular) ─────────────
  const { data: usuario } = useUsuario()
  const loginMutation = useLogin()
  const navigate = useNavigate()
  const location = useLocation()
  const destino = (location.state as { desde?: string } | null)?.desde ?? '/'

  // Estado: valores que, al cambiar, hacen que React vuelva a dibujar la pantalla.
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [verPassword, setVerPassword] = useState(false) // ícono del ojo

  // Si ya hay sesión, no tiene sentido mostrar el login.
  if (usuario) return <Navigate to={destino} replace />

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    loginMutation.mutate(
      { login: login.trim(), password, remember },
      { onSuccess: () => navigate(destino, { replace: true }) },
    )
  }

  // ───────────── PLANTILLA (equivale al .html de Angular) ─────────────
  return (
    <div className="login">
      {/* ── Mitad izquierda: carrusel de fotos (componente propio) ── */}
      <CarruselLogin />

      {/* ── Mitad derecha: formulario ── */}
      <main className="login__contenido">
        <form className="login__form" onSubmit={onSubmit} noValidate>
          <img src={logo} alt="RL Transporte de Carga" className="login__logo" />
          <h1 className="login__titulo">Bienvenido de nuevo</h1>
          <p className="login__sub">Ingresa a tu cuenta</p>

          {/* Equivale a *ngIf: solo se muestra si hubo error */}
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
              placeholder="correo@empresa.com"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              required
              autoFocus
            />
          </label>

          <label className="campo">
            <span>Contraseña</span>
            <div className="campo__con-icono">
              <input
                type={verPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="campo__icono"
                onClick={() => setVerPassword(!verPassword)}
                aria-label={verPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {verPassword ? <IconoOjoTachado /> : <IconoOjo />}
              </button>
            </div>
          </label>

          <div className="login__opciones">
            <label className="login__recordar">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Recordarme
            </label>

            {/* TODO: conectar cuando exista la pantalla y el endpoint de recuperación */}
            <button type="button" className="login__link">
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          <button
            type="submit"
            className="btn btn--primario btn--bloque"
            disabled={loginMutation.isPending || !login.trim() || !password}
          >
            {loginMutation.isPending ? 'Ingresando…' : 'Ingresar'}
          </button>
        </form>
      </main>
    </div>
  )
}

// Íconos en SVG: componentes pequeños que solo devuelven un dibujo.
function IconoOjo() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function IconoOjoTachado() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.5 18.5 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  )
}
