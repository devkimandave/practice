import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Courses from './pages/Courses'
import CourseDetails from './pages/CourseDetails'

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/" className="logo">Learn<span>Hub</span></Link>
        <Link to="/courses" className="nav-link">Courses</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Courses />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App