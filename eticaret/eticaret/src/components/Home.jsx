import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      {/* Ortadaki Kart */}
      <div className="bg-white shadow-md rounded-lg p-8 text-center max-w-lg">
        {/* Başlık */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Dükkanım</h1>
        
        {/* Açıklama */}
        <p className="text-gray-600 mb-6">
          En sevdiğiniz ürünleri kolayca keşfedin ve güvenle alışveriş yapın. Şimdi göz atmaya başlayın ve fırsatları kaçırmayın!
        </p>
        
        {/* Keşfet Butonu */}
        <Link to="/products">
          <button className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition duration-200">
            Ürünleri Keşfet
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
