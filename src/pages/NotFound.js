import { Link } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  return (
    <div className="notfound-container">
      <h2>404 - Página no encontrada</h2>
      <p>
        <Link to="/">Volver al inicio</Link>
      </p>
    </div>
  );
}
