import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css"; // archivo CSS externo

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="nav-logo">MiApp</Link>
      </div>
      <div className="navbar-right">
        {!user && <Link to="/login" className="nav-link">Iniciar sesión</Link>}
        {user && (
          <>
            <span className="nav-user">Hola, {user.strNombreCompleto || user.name}</span>
            <button className="nav-button" onClick={logout}>Cerrar sesión</button>
          </>
        )}
      </div>
    </nav>
  );
}
