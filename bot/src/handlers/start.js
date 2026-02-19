import { requireAdmin } from '../middleware/auth.js';
import { clearSession } from '../utils/state.js';

export function registerStartHandler(bot) {
    bot.onText(/\/start/, async (msg) => {
        if (!await requireAdmin(bot, msg)) return;
        clearSession(msg.chat.id);

        await bot.sendMessage(msg.chat.id,
            `👋 Xin chào *${escName(msg.from.first_name)}*\\!\n\n` +
            `🛒 Bot quản lý sản phẩm *Thanh Lý Long Xuyên*\n\n` +
            `_Chọn thao tác bên dưới:_`,
            {
                parse_mode: 'MarkdownV2',
                reply_markup: {
                    keyboard: [
                        [{ text: '📤 Upload sản phẩm' }, { text: '📋 Sản phẩm mới' }],
                        [{ text: '🔍 Tìm kiếm' }, { text: '📊 Thống kê' }],
                        [{ text: '❓ Hướng dẫn' }],
                    ],
                    resize_keyboard: true,
                    persistent: true,
                },
            }
        );
    });
}

function escName(name) {
    return (name || 'Admin').replace(/[_*[\]()~`>#+=|{}.!\\\-]/g, '\\$&');
}
