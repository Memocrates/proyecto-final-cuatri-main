
import { Routes, Route, Link } from 'react-router-dom';
import Inicio from './pages/Inicio';
import Productos from './pages/Productos';
import Soporte from './pages/Soporte';
import './App.css';

function App() {
  return (
    <div className="app-container">
      {/* Navbar Global */}
      <nav className="navbar">
        <div className="logo">MemoIobba Studio 🎨</div>
        <ul className="nav-links">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/productos">Productos</Link></li>
          <li><Link to="/soporte">Soporte</Link></li>
          <li><Link to="/pepito">pepito</Link></li>
        </ul>
      </nav>

      {/* Configuración de Rutas */}
      <main className="content">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/soporte" element={<Soporte />} />
          <Route path="/pepito" element={<Productos />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>© 2026 MemoIobba Studio. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default App;