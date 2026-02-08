import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-white shadow-md">
      {/* Sol tarafta logo */}
      <Link to="/" className="text-green-600 text-xl font-bold">
        Dükkanım
      </Link>
      
      {/* Ortada menü linkleri */}
      <div className="flex space-x-8">
        <Link to="/" className="text-gray-600 hover:text-green-600">
          Anasayfa
        </Link>
        <Link to="/products" className="text-gray-600 hover:text-green-600">
          Ürünler
        </Link>
      </div>
      
      {/* Sağda sepet ikonu */}
      <Link to="/cart" className="text-gray-600 hover:text-green-600 flex items-center">
        <i className="material-icons">shopping_cart</i>
      </Link>
    </nav>
  );
};

export default Navbar;
