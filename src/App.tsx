import logo from './assets/logo-color.png'

function App() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        textAlign: 'center',
        padding: '2rem',
      }}
    >
      <div>
        <img src={logo} alt="RL Transporte de Carga" style={{ maxWidth: 420, width: '100%' }} />
        <h1 style={{ color: 'var(--color-primary)' }}>Plataforma de gestión integral</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>Entorno frontend configurado.</p>
      </div>
    </main>
  )
}

export default App
