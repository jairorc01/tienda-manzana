import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Navbar.css"; 

export default function Navbar() {
  const { itemsCount } = useCart();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold text-dark" to="/">🍎 Manzana</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav w-100 d-flex justify-content-around text-center">
            <li className="nav-item"><Link className="nav-link" to="/">Inicio</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/category/iphone">iPhone</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/category/ipad">iPad</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/category/apple-watch">Apple Watch</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/category/mac">Mac</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/category/airpods">AirPods</Link></li>
            <li className="nav-item">
              <Link className="nav-link d-flex align-items-center" to="/cart">
                Carrito 🛒
                <span className="badge bg-danger ms-2">{itemsCount}</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
