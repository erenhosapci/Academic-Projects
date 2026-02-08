import { useState } from "react";

const AddProduct = () => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    category: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const newProduct = {
      ...formData,
      id: products.length + 1,
      description: formData.description.split("\n"),
    };
    products.push(newProduct);
    localStorage.setItem("products", JSON.stringify(products));
    alert("Ürün eklendi!");
  };

  return (
    <form className="max-w-lg mx-auto p-4 border rounded" onSubmit={handleFormSubmit}>
      <h1 className="text-2xl font-bold mb-4">Ürün Ekle</h1>
      <input
        type="text"
        name="name"
        placeholder="Ürün Adı"
        value={formData.name}
        onChange={handleInputChange}
        className="w-full p-2 mb-4 border rounded"
        required
      />
      <input
        type="text"
        name="price"
        placeholder="Fiyat"
        value={formData.price}
        onChange={handleInputChange}
        className="w-full p-2 mb-4 border rounded"
        required
      />
      <textarea
        name="description"
        placeholder="Açıklama (her satır bir özellik)"
        value={formData.description}
        onChange={handleInputChange}
        className="w-full p-2 mb-4 border rounded"
        required
      ></textarea>
      <input
        type="text"
        name="image"
        placeholder="Ürün Görseli (URL)"
        value={formData.image}
        onChange={handleInputChange}
        className="w-full p-2 mb-4 border rounded"
        required
      />
      <select
        name="category"
        value={formData.category}
        onChange={handleInputChange}
        className="w-full p-2 mb-4 border rounded"
        required
      >
        <option value="">Kategori Seçiniz</option>
        <option value="Elektronik">Elektronik</option>
        <option value="Ev Ürünleri">Ev Ürünleri</option>
        {/* Kategoriler JSON'dan çekilebilir */}
      </select>
      <button
        type="submit"
        className="px-4 py-2 bg-green-500 text-white rounded w-full"
      >
        Ekle
      </button>
    </form>
  );
};

export default AddProduct;
