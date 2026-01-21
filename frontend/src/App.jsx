import Spline from '@splinetool/react-spline'
import StudentManagement from './components/StudentManagement'
import './App.css'

function App() {
  return (
    <div className="page">
      <section className="hero">
        <div className="hero-overlay">
          <p className="eyebrow">immersive 3d</p>
          <h1>Student Management Desk</h1>
          <p className="subhead">A playful 3D workstation scene powered by Spline.</p>
        </div>
        <div className="spline-frame">
          <Spline scene="https://prod.spline.design/u2KlX67uSxkBC00L/scene.splinecode" />
        </div>
      </section>

      <div className="app-container">
        <StudentManagement />
      </div>
    </div>
  )
}

export default App
