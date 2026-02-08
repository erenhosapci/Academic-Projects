import { useParams } from "react-router-dom";

const ProductDetail = () => {
  const { id } = useParams();
  const products = JSON.parse(localStorage.getItem("products")) || [];
  const product = products.find((item) => item.id === parseInt(id));

  if (!product) {
    return <p>Ürün bulunamadı.</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <img src={product.image} alt={product.name} className="mb-4 w-1/2 mx-auto" />
      <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
      <p className="text-xl font-semibold mb-4">{product.price} ₺</p>
      <ul className="mb-4">
        {product.description.map((desc, index) => (
          <li key={index} className="mb-1">- {desc}</li>
        ))}
      </ul>
      <button
        className="px-4 py-2 bg-green-500 text-white rounded"
        onClick={() => {
          const cart = JSON.parse(localStorage.getItem("cart")) || [];
          cart.push({ ...product, quantity: 1 });
          localStorage.setItem("cart", JSON.stringify(cart));
          alert("Ürün sepete eklendi!");
        }}
      >
        Sepete Ekle
      </button>
    </div>
  );
};

export default ProductDetail;
