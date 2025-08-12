import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import ProductCarousel from "../components/ProductCarousel";

export default function Home() {
  return (
    <div>
      <ProductCarousel />
      <div className="container">
        <h1 className="mb-4"></h1>
        <div className="row">
          {products.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
