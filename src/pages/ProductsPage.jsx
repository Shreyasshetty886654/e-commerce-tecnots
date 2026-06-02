import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import useProducts from "../hooks/useProducts";
import useDebounce from "../hooks/useDebounce";

function ProductsPage() {
  const { products, loading, error } = useProducts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortOption, setSortOption] = useState("");

  const debouncedSearch = useDebounce(search, 300);

  const categories = [
    "all",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (debouncedSearch) {
      result = result.filter((product) =>
        product.title
          .toLowerCase()
          .includes(debouncedSearch.toLowerCase())
      );
    }

    if (category !== "all") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    if (sortOption === "low-high") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortOption === "high-low") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sortOption === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, debouncedSearch, category, sortOption]);

  if (loading) return <h2 className="center">Loading...</h2>;

  if (error) return <h2 className="center">{error}</h2>;

  return (
    <div className="container">
      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="low-high">Price Low to High</option>
          <option value="high-low">Price High to Low</option>
          <option value="rating">Rating High to Low</option>
        </select>
      </div>

      <div className="grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductsPage;