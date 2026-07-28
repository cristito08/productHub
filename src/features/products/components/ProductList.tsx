import { products } from '../data';
import ProductCard from './ProductCard';
const ProductList = () => {
  return (
    <div>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
export default ProductList;
