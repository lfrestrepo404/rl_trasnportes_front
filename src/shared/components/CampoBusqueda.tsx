import { Search } from 'lucide-react'

interface Props {
  valor: string
  onCambiar: (texto: string) => void // función que avisa al padre cada vez que se escribe
  placeholder?: string
}

/** Buscador en forma de píldora con lupa. El padre guarda el texto en su estado. */
export function CampoBusqueda({ valor, onCambiar, placeholder = 'Buscar…' }: Props) {
  return (
    <label className="busqueda">
      <Search size={18} />
      <input
        type="search"
        value={valor}
        placeholder={placeholder}
        onChange={(e) => onCambiar(e.target.value)}
      />
    </label>
  )
}
