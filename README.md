# PhoneShop - Website Kinh Doanh Điện Thoại với Hệ Thống Gợi Ý Thông Minh

## Giới thiệu

PhoneShop là một website kinh doanh điện thoại được xây dựng với React và tích hợp hệ thống gợi ý sản phẩm thông minh sử dụng thuật toán **k-NN (k-Nearest Neighbors)**. Hệ thống bao gồm đầy đủ tính năng đăng ký, đăng nhập và onboarding để cá nhân hóa trải nghiệm người dùng.

## Công nghệ sử dụng

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **State Management**: React Context API
- **Backend API**: Node.js + Express (trong folder `phone-recommender-api`)

## Thuật toán gợi ý

Hệ thống sử dụng **k-NN (k-Nearest Neighbors)** với:
- **Khoảng cách**: Euclidean Distance
- **Chuẩn hóa**: Min-Max Normalization
- **Đặc tính**: Giá, RAM, Bộ nhớ, Pin, Camera

## Tính năng

### 🔐 Authentication
- ✅ Đăng ký tài khoản mới
- ✅ Đăng nhập/Đăng xuất
- ✅ Quản lý session với JWT token
- ✅ Protected routes

### 🎯 Onboarding
- ✅ Chọn khoảng giá mong muốn
- ✅ Chọn mục đích sử dụng (chụp ảnh, gaming, pin trâu, nhỏ gọn, công việc)
- ✅ Chọn hệ điều hành ưa thích (iOS, Android, hoặc không quan trọng)
- ✅ Chọn thương hiệu ưa thích
- ✅ Chọn ưu tiên (tối đa 2): Camera, Gaming, Pin, Nhỏ gọn, Công việc, Giá cả, Thương hiệu

### 🛍️ Sản phẩm
- ✅ Hiển thị danh sách sản phẩm với card đẹp mắt
- ✅ Tìm kiếm sản phẩm theo tên, thương hiệu, danh mục
- ✅ Xem chi tiết sản phẩm
- ✅ Hệ thống gợi ý sản phẩm tương tự tự động (k-NN)
- ✅ Giao diện responsive, hiện đại

## Cài đặt

1. Cài đặt dependencies:
```bash
cd PhonesShop
npm install
```

2. Chạy backend (nếu chưa chạy):
```bash
cd ../phone-recommender-api
npm install
npm run dev
```

3. Chạy frontend:
```bash
cd PhonesShop
npm run dev
```

4. Truy cập: http://localhost:3000

## Cấu trúc thư mục

```
PhonesShop/
├── src/
│   ├── components/          # Các component tái sử dụng
│   │   ├── Header.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductList.jsx
│   │   ├── RecommendationSection.jsx
│   │   └── ProtectedRoute.jsx
│   ├── contexts/            # React Context
│   │   └── AuthContext.jsx
│   ├── pages/              # Các trang chính
│   │   ├── Home.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Onboarding.jsx
│   ├── services/          # API services
│   │   └── api.js
│   ├── App.jsx            # Component chính
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── package.json
└── vite.config.js
```

## API Endpoints

### Authentication
- `POST /auth/register` - Đăng ký tài khoản mới
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "name": "Nguyễn Văn A"
  }
  ```

- `POST /auth/login` - Đăng nhập
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```

### User
- `POST /user/onboarding` - Cập nhật thông tin onboarding (cần Bearer token)
  ```json
  {
    "priceRange": "5_10",
    "purposes": ["CHUP_ANH", "GAME"],
    "os": "ANDROID",
    "preferredBrands": ["Samsung", "Xiaomi"],
    "priorities": ["CAMERA", "GAMING"]
  }
  ```

### Products
- `GET /products` - Lấy danh sách tất cả sản phẩm
- `GET /products/:id?k=3` - Lấy thông tin sản phẩm và gợi ý

## Flow người dùng

1. **Đăng ký**: User đăng ký tài khoản mới
2. **Onboarding**: Sau khi đăng ký, user được chuyển đến trang onboarding để chọn sở thích
3. **Trang chủ**: Sau khi hoàn tất onboarding, user có thể xem danh sách sản phẩm
4. **Chi tiết sản phẩm**: Click vào sản phẩm để xem chi tiết và gợi ý
5. **Đăng nhập lại**: User có thể đăng nhập lại, nếu chưa onboarding sẽ được chuyển đến onboarding

## Lưu ý

- Đảm bảo backend API đang chạy tại `http://localhost:8080` hoặc cấu hình `VITE_API_URL` trong file `.env`
- Token được lưu trong `localStorage` và tự động được thêm vào headers khi gọi API
- Onboarding là tùy chọn, user có thể bỏ qua

## Tài liệu tham khảo

Xem file `THUAT_TOAN_GỢI_Y.md` trong thư mục gốc để hiểu rõ hơn về thuật toán k-NN được sử dụng.
