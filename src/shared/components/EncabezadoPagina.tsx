import type { ReactNode } from 'react'

interface Props {
  titulo: string
  descripcion: string
  children?: ReactNode // lo que va a la derecha: botones, selectores…
}

/**
 * Encabezado común de todas las pantallas:
 * título con acento rojo + descripción + acciones a la derecha.
 *
 * Uso:
 *   <EncabezadoPagina titulo="Propietarios" descripcion="...">
 *     <button>+ Agregar</button>
 *   </EncabezadoPagina>
 */
export function EncabezadoPagina({ titulo, descripcion, children }: Props) {
  return (
    <header className="encabezado">
      <div>
        <h1 className="titulo-pagina">{titulo}</h1>
        <p className="encabezado__descripcion">{descripcion}</p>
      </div>
      {children && <div className="encabezado__acciones">{children}</div>}
    </header>
  )
}
