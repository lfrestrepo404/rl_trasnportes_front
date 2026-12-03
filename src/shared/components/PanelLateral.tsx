import { X } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import './panel-lateral.css'

interface Props {
  titulo: string
  descripcion?: string
  onCerrar: () => void
  children: ReactNode // contenido (el formulario)
  pie: ReactNode // botones de abajo (Cancelar / Guardar)
}

/**
 * Panel que se desliza desde la derecha sobre la pantalla.
 * Se cierra con la X, con la tecla Esc o haciendo clic en el fondo oscuro.
 * El padre decide si se muestra: {abierto && <PanelLateral ... />}
 */
export function PanelLateral({ titulo, descripcion, onCerrar, children, pie }: Props) {
  useEffect(() => {
    // Cerrar con Esc
    function alPresionarTecla(e: KeyboardEvent) {
      if (e.key === 'Escape') onCerrar()
    }
    document.addEventListener('keydown', alPresionarTecla)

    // Evitar que la página de fondo haga scroll mientras el panel está abierto
    document.body.style.overflow = 'hidden'

    // Limpieza al cerrar el panel
    return () => {
      document.removeEventListener('keydown', alPresionarTecla)
      document.body.style.overflow = ''
    }
  }, [onCerrar])

  return (
    <div className="panel-lateral">
      {/* Fondo oscuro: clic = cerrar */}
      <div className="panel-lateral__fondo" onClick={onCerrar} />

      <aside className="panel-lateral__caja" role="dialog" aria-modal="true" aria-label={titulo}>
        <header className="panel-lateral__cabecera">
          <div>
            <h2 className="panel-lateral__titulo">{titulo}</h2>
            {descripcion && <p className="panel-lateral__descripcion">{descripcion}</p>}
          </div>
          <button type="button" className="boton-icono" onClick={onCerrar} aria-label="Cerrar">
            <X size={20} />
          </button>
        </header>

        <div className="panel-lateral__cuerpo">{children}</div>

        <footer className="panel-lateral__pie">{pie}</footer>
      </aside>
    </div>
  )
}
