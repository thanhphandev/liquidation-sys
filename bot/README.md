# 🤖 Telegram Product Upload Bot

Bot Telegram để đăng sản phẩm lên **Thanh Lý Long Xuyên** mà không cần vào web admin.

## Cài đặt

### 1. Lấy Bot Token
1. Mở Telegram, tìm `@BotFather`
2. Gửi `/newbot` và làm theo hướng dẫn
3. Copy **Bot Token**

### 2. Lấy Telegram Admin ID
1. Tìm `@userinfobot` trên Telegram
2. Gửi bất kỳ tin nhắn nào
3. Copy **Id** (số nguyên)

### 3. Tạo file `.env`
```bash
cd bot
cp .env.example .env
```

Điền vào `.env`:
```
TELEGRAM_BOT_TOKEN=1234567890:ABCdef...
TELEGRAM_ADMIN_IDS=123456789
NEXT_APP_URL=https://thanhlylongxuyen.com
BOT_API_KEY=your_secret_key_here
```

> **Lưu ý:** `BOT_API_KEY` phải khớp với giá trị `BOT_API_KEY` trong file `.env` của Next.js app.

### 4. Thêm `BOT_API_KEY` vào Next.js
Mở `e:\liquidation-sys\.env` và thêm:
```
BOT_API_KEY=your_secret_key_here
```

### 5. Cài dependencies và chạy
```bash
cd bot
npm install
npm start
```

## Lệnh Bot

| Lệnh | Chức năng |
|------|-----------|
| `/start` | Khởi động, hiện menu |
| `/upload` | Đăng sản phẩm mới (wizard) |
| `/list` | Xem 10 sản phẩm gần nhất |
| `/delete <id>` | Xóa sản phẩm theo ID |
| `/help` | Hướng dẫn chi tiết |
| `/cancel` | Hủy thao tác hiện tại |

## Luồng Upload Sản Phẩm

```
/upload
  → Gửi ảnh (1-5 ảnh)
  → Nhấn "✅ Xong ảnh"
  → Nhập tên sản phẩm
  → Nhập giá bán (150k, 1.5tr, 150000)
  → Nhập giá gốc (hoặc bỏ qua)
  → Nhập số lượng
  → Chọn danh mục (inline keyboard)
  → Nhập mô tả (hoặc bỏ qua)
  → Xác nhận → ✅ Đăng lên web!
```

## Chạy Production (PM2)

```bash
npm install -g pm2
pm2 start bot/src/index.js --name "tllx-bot"
pm2 save
pm2 startup
```
