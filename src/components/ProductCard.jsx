import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} />

      <h3>{product.title}</h3>

      <p>₹ {product.price}</p>

      <p>⭐ {product.rating}</p>

      <p>{product.category}</p>

      <span className={product.stock > 0 ? "stock" : "out"}>
        {product.stock > 0 ? "In Stock" : "Out of Stock"}
      </span>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;