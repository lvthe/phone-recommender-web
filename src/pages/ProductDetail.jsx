import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productService } from '../services/api';
import RecommendationSection from '../components/RecommendationSection';
import Header from '../components/Header';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadProductDetails();
  }, [id]);

  const loadProductDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await productService.getProductWithRecommendations(id, 3);
      setProduct(data.phone);
      setRecommendations(data.recommendations || []);
    } catch (err) {
      setError(err.message || 'Không thể tải thông tin sản phẩm');
      console.error('Error loading product:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price);
  };

  const getCategoryBadgeColor = (category) => {
    const colors = {
      camera: 'bg-pink-100 text-pink-800',
      gaming: 'bg-purple-100 text-purple-800',
      basic: 'bg-gray-100 text-gray-800',
    };
    return colors[category] || colors.basic;
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      navigate(`/?search=${encodeURIComponent(query)}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header searchQuery={searchQuery} onSearchChange={handleSearch} />
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header searchQuery={searchQuery} onSearchChange={handleSearch} />
        <div className="container mx-auto px-4 py-20 text-center">
          <p className="text-red-600 text-lg mb-4">{error || 'Không tìm thấy sản phẩm'}</p>
          <Link
            to="/"
            className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Quay về trang chủ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header searchQuery={searchQuery} onSearchChange={handleSearch} />
      
      <main className="container mx-auto px-4 py-8">
        <Link
          to="/"
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Quay lại danh sách
        </Link>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">{product.name}</h1>
                    <p className="text-xl text-gray-600">{product.brand}</p>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getCategoryBadgeColor(product.category)}`}>
                    {product.category}
                  </span>
                </div>

                <div className="mb-8">
                  <p className="text-3xl font-bold text-primary-600 mb-6">{formatPrice(product.price)}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-2xl">💾</span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">RAM</p>
                        <p className="text-xl font-bold text-gray-800">{product.ramGb} GB</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-2xl">📦</span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Bộ nhớ</p>
                        <p className="text-xl font-bold text-gray-800">{product.storageGb} GB</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-2xl">🔋</span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Pin</p>
                        <p className="text-xl font-bold text-gray-800">{product.batteryMah} mAh</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-2xl">📷</span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Camera</p>
                        <p className="text-xl font-bold text-gray-800">{product.cameraMp} MP</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border-l-4 border-primary-500 p-4 rounded">
                  <p className="text-sm text-gray-700">
                    <strong>Hệ thống gợi ý:</strong> Sử dụng thuật toán k-NN (k-Nearest Neighbors) 
                    với khoảng cách Euclidean và chuẩn hóa Min-Max để tìm các sản phẩm tương tự 
                    dựa trên các đặc tính: giá, RAM, bộ nhớ, pin và camera.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <RecommendationSection recommendations={recommendations} loading={false} />
      </main>

      <footer className="bg-gray-800 text-white mt-16 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 PhoneShop - Hệ thống gợi ý sản phẩm thông minh sử dụng thuật toán k-NN
          </p>
        </div>
      </footer>
    </div>
  );
}

export default ProductDetail;

