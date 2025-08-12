import { useParams } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Category() {
  const { category } = useParams();
  const filtered = products.filter(p => p.category === category);

  return (
    <div className="container">
      <h1 className="mb-4 text-capitalize">{category.replace("-", " ")}</h1>
      <div className="row">
        {filtered.length > 0 ? filtered.map(p => (
          <ProductCard key={p.id} product={p} />
        )) : <p>No hay productos en esta categoría.</p>}
      </div>
    </div>
  );
}
