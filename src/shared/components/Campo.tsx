import type { ReactNode } from 'react'

interface Props {
  etiqueta: string
  requerido?: boolean
  error?: string
  ayuda?: string
  children: ReactNode // el <input> o <select>
}

/**
 * Envoltorio de un campo de formulario: etiqueta + control + error/ayuda.
 * Uso:
 *   <Campo etiqueta="Ciudad" requerido error={errores.ciudad}>
 *     <input ... />
 *   </Campo>
 */
export function Campo({ etiqueta, requerido = false, error, ayuda, children }: Props) {
  return (
    <label className="campo">
      <span>
        {etiqueta} {requerido && <span className="campo__requerido">*</span>}
      </span>
      {children}
      {error ? (
        <span className="campo__error">{error}</span>
      ) : (
        ayuda && <span className="campo__ayuda">{ayuda}</span>
      )}
    </label>
  )
}
