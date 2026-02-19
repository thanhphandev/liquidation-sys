import { requireAdmin } from '../middleware/auth.js';

export function registerHelpHandler(bot) {
    bot.onText(/\/help|❓ Hướng dẫn/, async (msg) => {
        if (!await requireAdmin(bot, msg)) return;

        await bot.sendMessage(msg.chat.id,
            `📖 *HƯỚNG DẪN SỬ DỤNG*\n\n` +

            `*📤 Đăng sản phẩm:*\n` +
            `1\\. Nhấn "📤 Upload sản phẩm"\n` +
            `2\\. Gửi ảnh \\(1\\-5 ảnh\\) — có thể gửi *album nhiều ảnh cùng lúc*\n` +
            `3\\. Nhấn *✅ Xong* → nhập 1 dòng:\n` +
            `\`Tên \\| Giá \\| Số lượng\`\n` +
            `4\\. Chọn danh mục → *Hoàn tất\\!*\n\n` +

            `*📋 Xem sản phẩm mới:*\n` +
            `Nhấn "📋 Sản phẩm mới" hoặc gõ /list\n` +
            `→ Hiển thị 3 SP gần nhất, nhấn *📄 Xem thêm* để xem tiếp\n\n` +

            `*🔍 Tìm kiếm:*\n` +
            `Nhấn "🔍 Tìm kiếm" hoặc /search \\<từ khóa\\>\n` +
            `→ Tìm SP theo tên, hiển thị kết quả dạng card\n\n` +

            `*📊 Thống kê:*\n` +
            `Nhấn "📊 Thống kê" hoặc /stats\n` +
            `→ Tổng SP, giá trị kho, SP ưu tiên, SP sắp hết hàng\n\n` +

            `*✏️ Sửa SP:* Nhấn nút ✏️ dưới ảnh → chọn trường → nhập giá trị mới\n\n` +

            `*⭐ Ưu tiên:* Nhấn nút ⭐ dưới ảnh SP để bật/tắt ưu tiên\n\n` +

            `*🗑️ Xóa SP:*\n` +
            `• Nhấn nút 🗑️ dưới ảnh → xác nhận \\(hiển thị tên SP\\)\n` +
            `• Hoặc: /delete \\<id\\>\n\n` +

            `*⚠️ Cảnh báo hết hàng:* Bot tự động thông báo khi SP còn ≤ 2 cái\n\n` +

            `*💡 Định dạng giá:* 150k, 1\\.5tr, 150000\n\n` +

            `*Ví dụ đầy đủ:*\n` +
            `\`Tủ lạnh Samsung \\| 2tr \\| 1\`\n` +
            `\`Ghế văn phòng \\| 500k \\| 3 \\| 1tr2 \\| Còn mới 95%\`\n\n` +

            `*❌ Hủy bất kỳ lúc nào:* /cancel`,
            { parse_mode: 'MarkdownV2' }
        );
    });
}
