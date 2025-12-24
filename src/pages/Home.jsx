import { useState, useEffect } from 'react';
import { productService } from '../services/api';
import ProductList from '../components/ProductList';
import Header from '../components/Header';

function Home() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredProducts(products);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = products.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.brand.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query)
      );
      setFilteredProducts(filtered);
    }
  }, [searchQuery, products]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await productService.getAllProducts();
      setProducts(data);
      setFilteredProducts(data);
    } catch (err) {
      setError(err.message || 'Không thể tải danh sách sản phẩm');
      console.error('Error loading products:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Cửa hàng điện thoại thông minh
          </h1>
          <p className="text-gray-600">
            Khám phá các sản phẩm điện thoại tốt nhất với hệ thống gợi ý thông minh
          </p>
        </div>

        {searchQuery && (
          <div className="mb-6">
            <p className="text-gray-600">
              Tìm thấy <span className="font-bold text-primary-600">{filteredProducts.length}</span> sản phẩm
            </p>
          </div>
        )}

        <ProductList products={filteredProducts} loading={loading} error={error} />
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

export default Home;

