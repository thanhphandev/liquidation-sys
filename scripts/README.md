# Scripts - Migration & Seeding

Hệ thống scripts chuyên nghiệp để quản lý database migrations và seeding cho dự án Liquidation System.

## 📁 Cấu trúc thư mục

```
scripts/
├── migrations/          # Database migrations
│   └── 001-create-first-admin.mjs
├── seeders/            # Database seeders
│   ├── categories.seeder.mjs
│   ├── products.seeder.mjs
│   ├── collaborators.seeder.mjs
│   └── orders.seeder.mjs
├── utils/              # Utility functions
│   ├── db-connection.mjs
│   ├── logger.mjs
│   └── hash-password.mjs
├── seed-database.mjs   # Seed toàn bộ database
└── README.md           # Tài liệu này
```

## 🚀 Sử dụng nhanh

### Khởi tạo dự án mới

```bash
# 1. Cài đặt dependencies
npm install

# 2. Tạo file .env và generate secrets
npm run setup-env

# 3. Tạo tài khoản admin đầu tiên
npm run db:create-admin

# 4. Seed dữ liệu mẫu (categories, products, collaborators, orders)
npm run db:seed
```

### Làm sạch và seed lại toàn bộ

```bash
# Xóa dữ liệu cũ và tạo mới
npm run db:seed -- --clear

# Seed với số lượng orders tùy chỉnh
npm run db:seed -- --clear --orders=100
```

## 📝 Chi tiết các Scripts

### 1. Migrations

#### Tạo Admin đầu tiên
```bash
npm run db:create-admin
```

Script này sẽ:
- ✅ Kiểm tra xem đã có admin chưa
- ✅ Thu thập thông tin admin (email, password, tên, số điện thoại)
- ✅ Validate dữ liệu đầu vào
- ✅ Hash password an toàn với Argon2
- ✅ Tạo tài khoản admin trong database

**Chạy trực tiếp:**
```bash
node scripts/migrations/001-create-first-admin.mjs
```

### 2. Seeders

#### Seed Categories (Danh mục)
```bash
npm run db:seed:categories
```

Tạo các danh mục:
- Nội thất (4 subcategories)
- Điện máy (5 subcategories)
- Đồ gia dụng (3 subcategories)
- Thiết bị văn phòng (3 subcategories)
- Thiết bị quán café - nhà hàng (4 subcategories)
- Xe cộ - Phương tiện (2 subcategories)
- Đồ khác

**Options:**
```bash
# Xóa categories cũ trước khi seed
npm run db:seed:categories -- --clear
```

#### Seed Products (Sản phẩm)
```bash
npm run db:seed:products
```

Tạo ~15 sản phẩm mẫu với đầy đủ thông tin:
- Tên, mô tả, giá gốc, giá thanh lý
- Hình ảnh (placeholder URLs)
- Danh mục, kích thước, chất liệu
- Khuyết điểm, ghi chú

**Options:**
```bash
# Xóa products cũ trước khi seed
npm run db:seed:products -- --clear
```

#### Seed Collaborators (Cộng tác viên)
```bash
npm run db:seed:collaborators
```

Tạo 5 tài khoản collaborator demo:
- User account với role = 'collaborator'
- Collaborator profile với referral code
- Thông tin ngân hàng
- Mật khẩu mặc định: `123456`

**Collaborators demo:**
- `minhtuan@example.com` - CTV-MINHTUAN (5%)
- `thuhuong@example.com` - CTV-THUHUONG (5%)
- `vanhai@example.com` - CTV-VANHAI (5%)
- `thilan@example.com` - CTV-THILAN (7%)
- `ducanh@example.com` - CTV-DUCANH (5%)

**Options:**
```bash
# Xóa collaborators cũ trước khi seed
npm run db:seed:collaborators -- --clear
```

#### Seed Orders (Đơn hàng)
```bash
npm run db:seed:orders
```

Tạo 50 đơn hàng mẫu (mặc định) với:
- Thông tin khách hàng ngẫu nhiên
- 1-3 sản phẩm mỗi đơn
- Địa chỉ ở các tỉnh miền Tây
- Trạng thái: pending/completed/cancelled
- 70% đơn có referral code

**Options:**
```bash
# Xóa orders cũ và tạo 100 đơn mới
npm run db:seed:orders -- --clear --count=100
```

### 3. Seed toàn bộ Database

```bash
npm run db:seed
```

Chạy tất cả seeders theo thứ tự:
1. Categories
2. Products (phụ thuộc Categories)
3. Collaborators
4. Orders (phụ thuộc Products & Collaborators)

**Options:**
```bash
# Xóa tất cả dữ liệu cũ và seed lại
npm run db:seed -- --clear

# Tùy chỉnh số lượng orders
npm run db:seed -- --clear --orders=200
```

## 🛠️ Utility Functions

### db-connection.mjs
Quản lý kết nối MongoDB:
- `connectDatabase()` - Kết nối tới MongoDB
- `closeDatabase()` - Đóng kết nối
- `getDatabase()` - Lấy database instance
- `collectionExists(name)` - Kiểm tra collection tồn tại
- `countDocuments(name)` - Đếm documents trong collection

### logger.mjs
Logging với màu sắc:
- `logger.success(msg)` - Log thành công (xanh)
- `logger.error(msg, err)` - Log lỗi (đỏ)
- `logger.warning(msg)` - Log cảnh báo (vàng)
- `logger.info(msg)` - Log thông tin (xanh dương)
- `logger.header(msg)` - Log tiêu đề
- `logger.step(num, msg)` - Log từng bước
- `logger.summary(stats)` - Log tổng kết

### hash-password.mjs
Xử lý password:
- `hashPassword(password)` - Hash password với Argon2
- `validatePassword(password)` - Validate độ mạnh password

## 📋 NPM Scripts trong package.json

```json
{
  "scripts": {
    "db:create-admin": "node scripts/migrations/001-create-first-admin.mjs",
    "db:seed": "node scripts/seed-database.mjs",
    "db:seed:categories": "node scripts/seeders/categories.seeder.mjs",
    "db:seed:products": "node scripts/seeders/products.seeder.mjs",
    "db:seed:collaborators": "node scripts/seeders/collaborators.seeder.mjs",
    "db:seed:orders": "node scripts/seeders/orders.seeder.mjs"
  }
}
```

## ⚠️ Lưu ý quan trọng

### 1. Biến môi trường
Đảm bảo file `.env` có biến `MONGO_URI`:
```env
MONGO_URI=mongodb://localhost:27017/liquidation
# hoặc MongoDB Atlas
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/liquidation
```

### 2. Thứ tự chạy seeders
**BẮT BUỘC** chạy theo thứ tự:
1. Categories trước
2. Products (cần Categories)
3. Collaborators
4. Orders (cần Products & Collaborators)

Script `seed-database.mjs` đã tự động xử lý thứ tự này.

### 3. Xóa dữ liệu cũ
Flag `--clear` sẽ **XÓA TOÀN BỘ** dữ liệu cũ. Chỉ dùng trong môi trường development!

### 4. Mật khẩu demo
- Admin: Bạn tự đặt khi chạy migration
- Collaborators: `123456` (đã hash an toàn)

### 5. Hình ảnh placeholder
Products sử dụng URLs placeholder từ Cloudinary. Trong production, cần upload hình ảnh thật.

## 🔍 Troubleshooting

### Lỗi kết nối MongoDB
```bash
❌ MONGO_URI không được định nghĩa trong biến môi trường
```
**Giải pháp:** Kiểm tra file `.env` có biến `MONGO_URI`

### Lỗi không tìm thấy categories khi seed products
```bash
⚠️ Không tìm thấy category: Nội thất
```
**Giải pháp:** Chạy `npm run db:seed:categories` trước

### Lỗi slug trùng lặp
Scripts tự động xử lý bằng cách thêm suffix ngẫu nhiên (nanoid).

## 📚 Tài liệu tham khảo

- [MongoDB Node.js Driver](https://www.mongodb.com/docs/drivers/node/)
- [Argon2 Password Hashing](https://github.com/ranisalt/node-argon2)
- [Slugify](https://github.com/simov/slugify)
- [Nanoid](https://github.com/ai/nanoid)

## 🤝 Đóng góp

Khi thêm seeder mới:
1. Tạo file trong `scripts/seeders/`
2. Export hàm async với options `{ clearExisting, db }`
3. Sử dụng logger utilities
4. Thêm vào `seed-database.mjs`
5. Thêm npm script vào `package.json`
6. Cập nhật README này

---

💡 **Tips:** Chạy `npm run db:seed -- --clear` mỗi khi cần reset database về trạng thái demo ban đầu.
