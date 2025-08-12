import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart, total } = useCart();

  return (
    <div className="container">
      <h1 className="mb-4">Carrito de compras</h1>

      {cart.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <>
          <table className="table">
            <thead>
              <tr>
                <th style={{ width: 120 }}>Imagen</th>
                <th>Producto</th>
                <th>Precio</th>
                <th style={{ width: 220 }}>Cantidad</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item.product.id}>
                  <td>
                    <img src={item.product.image} alt={item.product.name} style={{ width: '100%' }} />
                  </td>
                  <td>{item.product.name}</td>
                  <td>${item.product.price}</td>
                  <td>
                    <div className="d-flex align-items-center">
                      <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>-</button>
                      <input className="form-control form-control-sm text-center" style={{ width: '70px' }}
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.product.id, Number(e.target.value) || 1)}
                      />
                      <button className="btn btn-sm btn-outline-secondary ms-2" onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>+</button>
                    </div>
                  </td>
                  <td>${item.product.price * item.quantity}</td>
                  <td>
                    <button className="btn btn-sm btn-danger" onClick={() => removeFromCart(item.product.id)}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="d-flex justify-content-between align-items-center">
            <h4>Total: ${total}</h4>
            <div>
              <button className="btn btn-secondary me-2" onClick={clearCart}>Vaciar carrito</button>
              <button className="btn btn-primary" onClick={() => alert('Checkout simulado')}>Pagar</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
