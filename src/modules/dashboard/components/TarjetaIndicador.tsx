import type { LucideIcon } from 'lucide-react'

// Props: los "parámetros" que recibe el componente desde quien lo usa.
// Equivalen a los @Input() de Angular.
interface Props {
  titulo: string
  valor: string | number
  detalle: string
  icono: LucideIcon
  destacada?: boolean // el "?" la hace opcional
}

export function TarjetaIndicador({ titulo, valor, detalle, icono: Icono, destacada = false }: Props) {
  return (
    <article className={destacada ? 'indicador indicador--destacada' : 'indicador'}>
      <div className="indicador__cabecera">
        <p className="indicador__titulo">{titulo}</p>
        <span className="indicador__icono">
          <Icono size={18} strokeWidth={2} />
        </span>
      </div>
      <p className="indicador__valor">{valor}</p>
      <p className="indicador__detalle">{detalle}</p>
    </article>
  )
}
