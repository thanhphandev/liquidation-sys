# 🛒 Hệ Thống Website Bán Đồ Thanh Lý

## 📌 Giới Thiệu
Dự án website bán đồ thanh lý giúp kết nối người bán và người mua, tối ưu hóa quy trình mua bán hàng thanh lý với kiến trúc mở rộng và hiệu suất cao.

## 🚀 Tính Năng
### 🎯 Người Dùng
- Xem danh sách sản phẩm.
- Xem chi tiết sản phẩm, bao gồm hình ảnh và video.
- Cung cấp thông tin liên hệ khi muốn mua hàng.

### 🛠️ Admin
- Đăng tải hình ảnh, thông tin sản phẩm và video.
- Quản lý danh sách sản phẩm.
- Nhận thông tin từ khách hàng và liên hệ tư vấn.

## 🏗️ Công Nghệ Sử Dụng
- **Frontend**: Next.js, TypeScript, Tailwind CSS.
- **Backend**: Node.js, Express.js.
- **Database**: PostgreSQL / MongoDB.
- **Authentication**: JWT / OAuth.
- **Deployment**: Vercel / AWS.

## 📦 Cài Đặt & Chạy Dự Án
### 1️⃣ Clone Repository
```bash
git clone https://github.com/thanhphandev/liquidation.git
cd liquidation
```

### 2️⃣ Cài Đặt Dependencies
```bash
npm install
# hoặc
yarn install
```

### 3️⃣ Cấu Hình Biến Môi Trường
Chạy lệnh sau để tạo file `.env` mới, sau đó điền thông tin còn thiếu vào `.env`
```bash
npm run setup-env
```

Hoặc nếu thư mục dự án đã có sẵn `.env`, chạy lệnh sau để generate jwt-key
```bash
npm run jwt-key 
```

### 4️⃣ Chạy Ứng Dụng
#### 🌍 Chạy Backend
```bash
npm run dev # hoặc yarn dev
```

#### 🖥️ Chạy Frontend
```bash
npm run dev # hoặc yarn dev
```
Mở trình duyệt và truy cập: `http://localhost:3000`

## 📜 License
MIT License

---
📧 **Liên hệ**: Nếu có bất kỳ câu hỏi nào, vui lòng liên hệ qua email: `your-email@example.com`.

