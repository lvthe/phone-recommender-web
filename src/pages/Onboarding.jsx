import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { userService } from '../services/api';

function Onboarding() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  
  const [priceRange, setPriceRange] = useState('');
  const [purposes, setPurposes] = useState([]);
  const [os, setOs] = useState('ANY');
  const [preferredBrands, setPreferredBrands] = useState([]);
  const [priorities, setPriorities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const priceRanges = [
    { value: 'LT_5', label: 'Dưới 5 triệu', icon: '💰' },
    { value: '5_10', label: '5 - 10 triệu', icon: '💵' },
    { value: '10_20', label: '10 - 20 triệu', icon: '💸' },
    { value: 'GT_20', label: 'Trên 20 triệu', icon: '💎' },
  ];

  const purposeOptions = [
    { value: 'CHUP_ANH', label: 'Chụp ảnh', icon: '📷' },
    { value: 'GAME', label: 'Chơi game', icon: '🎮' },
    { value: 'PIN_TRAU', label: 'Pin trâu', icon: '🔋' },
    { value: 'NHO_GON', label: 'Nhỏ gọn', icon: '📱' },
    { value: 'CONG_VIEC', label: 'Công việc', icon: '💼' },
  ];

  const osOptions = [
    { value: 'ANY', label: 'Không quan trọng', icon: '🔀' },
    { value: 'IOS', label: 'iOS (iPhone)', icon: '🍎' },
    { value: 'ANDROID', label: 'Android', icon: '🤖' },
  ];

  const brandOptions = ['Apple', 'Samsung', 'Xiaomi', 'OPPO', 'realme', 'Vivo', 'POCO'];

  const priorityOptions = [
    { value: 'CAMERA', label: 'Camera', icon: '📷' },
    { value: 'GAMING', label: 'Gaming', icon: '🎮' },
    { value: 'BATTERY', label: 'Pin', icon: '🔋' },
    { value: 'COMPACT', label: 'Nhỏ gọn', icon: '📱' },
    { value: 'WORK', label: 'Công việc', icon: '💼' },
    { value: 'PRICE', label: 'Giá cả', icon: '💰' },
    { value: 'BRAND', label: 'Thương hiệu', icon: '🏷️' },
  ];

  const togglePurpose = (purpose) => {
    setPurposes((prev) =>
      prev.includes(purpose) ? prev.filter((p) => p !== purpose) : [...prev, purpose]
    );
  };

  const toggleBrand = (brand) => {
    setPreferredBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const togglePriority = (priority) => {
    setPriorities((prev) => {
      if (prev.includes(priority)) {
        return prev.filter((p) => p !== priority);
      } else if (prev.length < 2) {
        return [...prev, priority];
      } else {
        // Thay thế priority đầu tiên
        return [prev[1], priority];
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const onboardingData = {
        priceRange: priceRange || null,
        purposes,
        os,
        preferredBrands,
        priorities,
      };

      const result = await userService.onboarding(onboardingData);
      updateUser(result.user);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Chào mừng {user?.name}! 👋
            </h1>
            <p className="text-gray-600">
              Hãy cho chúng tôi biết sở thích của bạn để chúng tôi có thể gợi ý sản phẩm phù hợp nhất
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            {/* Khoảng giá */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-4">
                Khoảng giá bạn muốn mua
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {priceRanges.map((range) => (
                  <button
                    key={range.value}
                    type="button"
                    onClick={() => setPriceRange(range.value)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      priceRange === range.value
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <div className="text-2xl mb-2">{range.icon}</div>
                    <div className="font-medium text-sm">{range.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Mục đích sử dụng */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-4">
                Mục đích sử dụng (có thể chọn nhiều)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {purposeOptions.map((purpose) => (
                  <button
                    key={purpose.value}
                    type="button"
                    onClick={() => togglePurpose(purpose.value)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      purposes.includes(purpose.value)
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <div className="text-2xl mb-2">{purpose.icon}</div>
                    <div className="font-medium text-sm">{purpose.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Hệ điều hành */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-4">
                Hệ điều hành ưa thích
              </label>
              <div className="grid grid-cols-3 gap-4">
                {osOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setOs(option.value)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      os === option.value
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <div className="text-2xl mb-2">{option.icon}</div>
                    <div className="font-medium text-sm">{option.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Thương hiệu ưa thích */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-4">
                Thương hiệu ưa thích (có thể chọn nhiều)
              </label>
              <div className="flex flex-wrap gap-3">
                {brandOptions.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => toggleBrand(brand)}
                    className={`px-4 py-2 rounded-full border-2 transition-all ${
                      preferredBrands.includes(brand)
                        ? 'border-primary-500 bg-primary-50 text-primary-700 font-semibold'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>

            {/* Ưu tiên */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-4">
                Ưu tiên của bạn (chọn tối đa 2)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {priorityOptions.map((priority) => (
                  <button
                    key={priority.value}
                    type="button"
                    onClick={() => togglePriority(priority.value)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      priorities.includes(priority.value)
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <div className="text-2xl mb-2">{priority.icon}</div>
                    <div className="font-medium text-sm">{priority.label}</div>
                  </button>
                ))}
              </div>
              {priorities.length > 0 && (
                <p className="mt-2 text-sm text-gray-500">
                  Đã chọn: {priorities.length}/2
                </p>
              )}
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={handleSkip}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Bỏ qua
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Đang lưu...' : 'Hoàn tất'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Onboarding;

