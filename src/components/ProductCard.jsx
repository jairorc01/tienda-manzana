import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAdd = () => addToCart(product, 1);

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100">
        <img
          src={product.image}
          className="card-img-top"
          alt={product.name}
          style={{ objectFit: "cover", height: "220px" }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{product.name}</h5>
          <div className="mt-auto d-flex justify-content-between align-items-center">
            <strong>${product.price}</strong>
            <div>
              <button className="btn btn-sm btn-outline-primary me-2" onClick={handleAdd}>Añadir</button>
              <Link to={`/product/${product.id}`} className="btn btn-sm btn-primary">Ver</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
