import { useState } from "react";
import { Link } from "react-router-dom";

const ProductList = () => {
  const allProducts = JSON.parse(localStorage.getItem("products")) || [];
  const categories = JSON.parse(localStorage.getItem("categories")) || [];
  const [filteredProducts, setFilteredProducts] = useState(allProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const handleSearch = () => {
    let filtered = allProducts.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (selectedCategory) {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );
    }
    setFilteredProducts(filtered);
  };

  return (
    <div className="flex">
      <div className="w-1/4 p-4">
        <input
          type="text"
          placeholder="Ürün adı ile ara"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 mb-4 border rounded"
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full p-2 mb-4 border rounded"
        >
          <option value="">Kategori Seçiniz</option>
          {categories.map((category) => (
            <option key={category.id} value={category.name}>
              {category.name}
            </option>
          ))}
        </select>
        <button
          onClick={handleSearch}
          className="px-4 py-2 bg-green-500 text-white rounded w-full"
        >
          Ara
        </button>
      </div>
      <div className="w-3/4 grid grid-cols-3 gap-4">
        {filteredProducts.map((product) => (
          <div key={product.id} className="p-4 border rounded">
            <img src={product.image} alt={product.name} className="mb-2" />
            <h2 className="text-lg font-bold">{product.name}</h2>
            <p>{product.price} ₺</p>
            <Link to={`/products/${product.id}`}>
              <button className="mt-2 px-4 py-2 bg-green-500 text-white rounded">
                Detaylar
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
