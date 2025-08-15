import { Link } from "react-router-dom";
import "./Navbar.scss";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo"> Primavera -Verano 25/26</h2>
      <ul>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/outfit de dia" > Outfit de dia</Link></li>
        <li><Link to="/outfit de noche" > Outfit de Noche</Link></li>
        <li><Link to= "/accesorios"> Accesorios</Link></li>
        <li><Link to="/lookbook">Lookbook</Link></li>
        <li><Link to="/donde-comprar">Dónde Comprar</Link></li>
      </ul>
    </nav>
  );
}
