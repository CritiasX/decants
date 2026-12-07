import FragranceScene from './components/FragranceScene.tsx'
import { useHealthStatus } from '../health/useHealthStatus.ts'
import './home.css'

function HomePage() {
  const apiStatus = useHealthStatus()

  return (
    <main className="page">
      <header className="topbar">
        <a className="brand" href="/">DECANTS</a>
        <span className="stack">REACT · THREE.JS · NESTJS · MYSQL</span>
      </header>
      <section className="hero">
        <div className="copy">
          <p className="eyebrow">YOUR SCENT, YOUR SIGNATURE</p>
          <h1>Find a fragrance<br />that feels like <em>you.</em></h1>
          <p className="description">
            Explore a world of considered scents, beautifully rendered in 3D.
          </p>
          <div className="status" role="status">
            <span className="status-dot" />
            {apiStatus}
          </div>
        </div>
        <FragranceScene />
      </section>
      <footer>THE ART OF DISCOVERY <span>01 — 03</span></footer>
    </main>
  )
}

export default HomePage
