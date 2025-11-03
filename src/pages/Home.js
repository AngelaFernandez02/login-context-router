import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="home-container">
      {user ? (
        <div className="auth-content">
          <h2>Bienvenido, {user.strNombreCompleto || user.name} </h2>
          <p>Contenido visible solo para usuarios autenticados.</p>
        </div>
      ) : (
        <div className="auth-content">
          <h2>No estás autenticado</h2>
          <p>
            Por favor <Link to="/login">inicia sesión</Link> para continuar.
          </p>
        </div>
      )}
    </div>
  );
}
