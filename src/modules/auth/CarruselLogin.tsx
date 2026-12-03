import { useEffect, useState } from 'react'
import campoAtardecer from '../../assets/login/campo-atardecer.jpg'
import carreteraFrente from '../../assets/login/carretera-frente.jpg'
import carreteraLateral from '../../assets/login/carretera-lateral.jpg'

// Datos quemados: cada diapositiva tiene su foto y su texto.
const DIAPOSITIVAS = [
  {
    imagen: carreteraFrente,
    titulo: 'Gestión integral de tu operación de carga',
    texto: 'Viajes, recursos, gastos y liquidaciones en un solo lugar.',
  },
  {
    imagen: campoAtardecer,
    titulo: 'Tus viajes bajo control',
    texto: 'Manifiestos, remesas, novedades y cumplidos de cada operación.',
  },
  {
    imagen: carreteraLateral,
    titulo: 'Cuentas claras con propietarios y conductores',
    texto: 'Anticipos, gastos y pagos con su soporte y trazabilidad.',
  },
]

const SEGUNDOS_POR_DIAPOSITIVA = 6

export function CarruselLogin() {
  // Estado: cuál diapositiva se está mostrando (0, 1 o 2).
  const [actual, setActual] = useState(0)

  // Efecto: código que corre "por fuera" del dibujo, aquí un temporizador.
  // Se reinicia cada vez que cambia `actual` (por eso está en la lista [actual]),
  // así si el usuario hace clic en un punto, el conteo vuelve a empezar.
  useEffect(() => {
    const temporizador = setTimeout(() => {
      setActual((actual + 1) % DIAPOSITIVAS.length) // 0 → 1 → 2 → 0 …
    }, SEGUNDOS_POR_DIAPOSITIVA * 1000)

    // Limpieza: si el componente desaparece, se cancela el temporizador.
    return () => clearTimeout(temporizador)
  }, [actual])

  return (
    <aside className="carrusel">
      {/* Equivale a *ngFor: una imagen por cada diapositiva, todas apiladas */}
      {DIAPOSITIVAS.map((d, i) => (
        <img
          key={d.imagen}
          src={d.imagen}
          alt=""
          className={i === actual ? 'carrusel__foto carrusel__foto--activa' : 'carrusel__foto'}
        />
      ))}

      {/* Capa oscura para que el texto blanco se lea sobre la foto */}
      <div className="carrusel__sombra" />

      <div className="carrusel__texto">
        <h2>{DIAPOSITIVAS[actual].titulo}</h2>
        <p>{DIAPOSITIVAS[actual].texto}</p>

        <div className="carrusel__puntos">
          {DIAPOSITIVAS.map((d, i) => (
            <button
              key={d.imagen}
              type="button"
              aria-label={`Ver imagen ${i + 1}`}
              className={i === actual ? 'carrusel__punto carrusel__punto--activo' : 'carrusel__punto'}
              onClick={() => setActual(i)}
            />
          ))}
        </div>
      </div>
    </aside>
  )
}
