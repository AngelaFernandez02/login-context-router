import { Link } from "react-router-dom";
import "./NavbarPublic.css";

export default function NavbarPublic() {
  return (
    <nav className="navbar">
      <Link to="*" className="navbar-logo">NotFound</Link>
      <Link to="/contact">Contáctanos</Link>
      <Link to="/login">Iniciar sesión</Link>
    </nav>
  );
}
