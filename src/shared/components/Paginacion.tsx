import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react'

interface Props {
  pagina: number // página actual (empieza en 1)
  totalPaginas: number
  totalRegistros: number
  porPagina: number
  onCambiar: (pagina: number) => void
}

/** Paginación estilo referencia 3: « ‹ 1 2 3 › » + resumen "Mostrando 1–8 de 14". */
export function Paginacion({ pagina, totalPaginas, totalRegistros, porPagina, onCambiar }: Props) {
  if (totalRegistros === 0) return null

  const desde = (pagina - 1) * porPagina + 1
  const hasta = Math.min(pagina * porPagina, totalRegistros)

  // [1, 2, 3, …] una entrada por página
  const paginas = Array.from({ length: totalPaginas }, (_, i) => i + 1)

  return (
    <div className="paginacion">
      <span className="paginacion__resumen">
        Mostrando {desde}–{hasta} de {totalRegistros}
      </span>

      <div className="paginacion__botones">
        <button className="paginacion__boton" disabled={pagina === 1} onClick={() => onCambiar(1)} aria-label="Primera página">
          <ChevronsLeft size={16} />
        </button>
        <button className="paginacion__boton" disabled={pagina === 1} onClick={() => onCambiar(pagina - 1)} aria-label="Página anterior">
          <ChevronLeft size={16} />
        </button>

        {paginas.map((n) => (
          <button
            key={n}
            className={n === pagina ? 'paginacion__boton paginacion__boton--activo' : 'paginacion__boton'}
            onClick={() => onCambiar(n)}
          >
            {n}
          </button>
        ))}

        <button className="paginacion__boton" disabled={pagina === totalPaginas} onClick={() => onCambiar(pagina + 1)} aria-label="Página siguiente">
          <ChevronRight size={16} />
        </button>
        <button className="paginacion__boton" disabled={pagina === totalPaginas} onClick={() => onCambiar(totalPaginas)} aria-label="Última página">
          <ChevronsRight size={16} />
        </button>
      </div>
    </div>
  )
}
