import { Link } from 'react-router-dom';

function RecommendationSection({ recommendations, loading }) {
  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!recommendations || recommendations.length === 0) {
    return null;
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price);
  };

  return (
    <div className="mt-12">
      <div className="flex items-center mb-6">
        <div className="h-1 w-12 bg-primary-500 rounded"></div>
        <h2 className="text-2xl font-bold text-gray-800 ml-4">
          Sản phẩm gợi ý cho bạn
        </h2>
        <div className="flex-1 h-1 bg-gray-200 rounded ml-4"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map((product) => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 hover:border-primary-300"
          >
            <h3 className="text-lg font-bold text-gray-800 mb-2">{product.name}</h3>
            <p className="text-sm text-gray-500 mb-3">{product.brand}</p>
            <div className="space-y-1 mb-3 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>RAM:</span>
                <span className="font-semibold">{product.ramGb} GB</span>
              </div>
              <div className="flex justify-between">
                <span>Bộ nhớ:</span>
                <span className="font-semibold">{product.storageGb} GB</span>
              </div>
              <div className="flex justify-between">
                <span>Pin:</span>
                <span className="font-semibold">{product.batteryMah} mAh</span>
              </div>
            </div>
            <div className="pt-3 border-t border-gray-200">
              <p className="text-primary-600 font-bold text-lg">{formatPrice(product.price)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default RecommendationSection;

