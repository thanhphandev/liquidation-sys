# Hướng dẫn cài đặt Dependencies cho Scripts

Để sử dụng hệ thống migration và seeding scripts, cần cài thêm một số dependencies:

```bash
npm install dotenv nanoid mongodb
```

## Chi tiết

- **dotenv**: Đọc biến môi trường từ file `.env`
- **nanoid**: Tạo ID ngẫu nhiên ngắn gọn (dùng cho slug unique)
- **mongodb**: MongoDB native driver (dùng cho scripts, khác với mongoose)

## Sau khi cài đặt

Chạy lệnh sau để kiểm tra scripts hoạt động:

```bash
npm run db:create-admin
```

Script sẽ hướng dẫn bạn tạo tài khoản admin đầu tiên.
