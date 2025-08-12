import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) return <h2 className="text-center">Producto no encontrado</h2>;

  const handleAdd = () => {
    addToCart(product, Number(qty));
  };

  return (
    <div className="container">
      <div className="row mt-5">
        <div className="col-md-5">
          <img src={product.image} alt={product.name} className="img-fluid" />
        </div>
        <div className="col-md-7">
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <h3>${product.price}</h3>

          <div className="d-flex align-items-center mb-3">
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              className="form-control me-2"
              style={{ width: '100px' }}
            />
            <button className="btn btn-success" onClick={handleAdd}>Añadir al carrito</button>
          </div>
        </div>
      </div>
    </div>
  );
}
