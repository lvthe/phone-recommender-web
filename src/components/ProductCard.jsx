import { Link } from 'react-router-dom';

function ProductCard({ product }) {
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

  return (
    <Link
      to={`/product/${product.id}`}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-800 group-hover:text-primary-600 transition-colors">
              {product.name}
            </h3>
            <p className="text-sm text-gray-500 mt-1">{product.brand}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryBadgeColor(product.category)}`}>
            {product.category}
          </span>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <span className="font-semibold w-24">Giá:</span>
            <span className="text-primary-600 font-bold">{formatPrice(product.price)}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <span className="font-semibold w-24">RAM:</span>
            <span>{product.ramGb} GB</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <span className="font-semibold w-24">Bộ nhớ:</span>
            <span>{product.storageGb} GB</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <span className="font-semibold w-24">Pin:</span>
            <span>{product.batteryMah} mAh</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <span className="font-semibold w-24">Camera:</span>
            <span>{product.cameraMp} MP</span>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <span className="text-primary-600 font-semibold text-sm group-hover:underline">
            Xem chi tiết →
          </span>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;

