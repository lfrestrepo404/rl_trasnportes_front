import { Construction } from 'lucide-react'

/** Se muestra en las rutas del menú cuyo módulo todavía no existe. */
export function EnConstruccion() {
  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: '60vh', textAlign: 'center' }}>
      <div>
        <Construction size={48} strokeWidth={1.5} color="var(--color-text-muted)" />
        <h2 style={{ color: 'var(--color-primary)', marginBottom: '0.25rem' }}>Módulo en construcción</h2>
        <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>
          Esta sección estará disponible próximamente.
        </p>
      </div>
    </div>
  )
}
