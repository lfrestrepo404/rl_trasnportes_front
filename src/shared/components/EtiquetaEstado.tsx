import './etiqueta.css'

// Tonos disponibles; cada uno tiene su color en etiqueta.css
export type TonoEtiqueta = 'neutro' | 'info' | 'exito' | 'advertencia' | 'peligro'

interface Props {
  texto: string
  tono: TonoEtiqueta
}

/** Píldora de estado reutilizable: <EtiquetaEstado texto="Finalizado" tono="exito" /> */
export function EtiquetaEstado({ texto, tono }: Props) {
  return <span className={`etiqueta etiqueta--${tono}`}>{texto}</span>
}
