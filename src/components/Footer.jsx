import "./Footer.css"; 

export default function Footer() {
  return (
    <footer className="bg-light footer-shadow-top py-3 pt-4 pb-2 mt-5">
      <div className="container">
        <div className="row text-center text-md-start">
          
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">🍎 Manzana</h5>
            <p className="small">
              Tu tienda de confianza para productos Apple. Calidad, garantía y soporte especializado.
            </p>
          </div>

          <div className="col-md-4 mb-3">
            <h6 className="fw-bold">Productos</h6>
            <ul className="list-unstyled">
              <li><a href="/category/iphone" className="text-dark text-decoration-none">iPhone</a></li>
              <li><a href="/category/ipad" className="text-dark text-decoration-none">iPad</a></li>
              <li><a href="/category/apple-watch" className="text-dark text-decoration-none">Apple Watch</a></li>
              <li><a href="/category/mac" className="text-dark text-decoration-none">Mac</a></li>
              <li><a href="/category/airpods" className="text-dark text-decoration-none">Airpods</a></li>
            </ul>
          </div>

          <div className="col-md-4 mb-3">
            <h6 className="fw-bold">Contacto</h6>
            <p className="small mb-1">📍 Av. Principal 123, Lima, Perú</p>
            <p className="small mb-1">📞 +51 999 888 777</p>
            <p className="small mb-1">📧 soporte@manzana.com</p>
          </div>
        </div>

        <hr className="border-dark" />
        <div className="text-center small">
          © {new Date().getFullYear()} Manzana. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
