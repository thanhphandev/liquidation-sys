import { requireAdmin } from '../middleware/auth.js';
import { getStats } from '../api.js';
import { escMd, formatMoney } from '../utils/format.js';

export function registerStatsHandler(bot) {
    bot.onText(/\/stats|📊 Thống kê/, async (msg) => {
        if (!await requireAdmin(bot, msg)) return;

        const loadMsg = await bot.sendMessage(msg.chat.id, '⏳ Đang tải thống kê…');

        try {
            const { total, priorityCount, lowStockProducts, totalValue } = await getStats();

            let text = `📊 *THỐNG KÊ KHO HÀNG*\n`;
            text += `━━━━━━━━━━━━━━━━━━\n\n`;
            text += `📦 Tổng sản phẩm: *${escMd(String(total))}*\n`;
            text += `⭐ Đang ưu tiên: *${escMd(String(priorityCount))}*\n`;
            text += `💰 Tổng giá trị kho: *${escMd(formatMoney(totalValue))}*\n`;

            if (lowStockProducts.length > 0) {
                text += `\n⚠️ *Sắp hết hàng \\(≤ 2 cái\\):*\n`;
                for (const p of lowStockProducts) {
                    const qty = p.quantity === 0 ? '🔴 Hết hàng' : `🟡 Còn ${p.quantity}`;
                    text += `• ${escMd(p.name)} — ${escMd(qty)}\n`;
                }
            } else {
                text += `\n✅ Không có SP nào sắp hết hàng\n`;
            }

            await bot.editMessageText(text, {
                chat_id: msg.chat.id,
                message_id: loadMsg.message_id,
                parse_mode: 'MarkdownV2',
                reply_markup: {
                    inline_keyboard: [[
                        { text: '🔄 Làm mới', callback_data: 'stats:refresh' },
                        { text: '📋 Xem sản phẩm', callback_data: 'cmd:list' },
                    ]],
                },
            });
        } catch (err) {
            console.error('Stats error:', err);
            await bot.editMessageText('❌ Lỗi tải thống kê.', {
                chat_id: msg.chat.id,
                message_id: loadMsg.message_id,
            }).catch(() => { });
        }
    });

    // Refresh callback
    bot.on('callback_query', async (query) => {
        if (query.data !== 'stats:refresh') return;
        const chatId = query.message.chat.id;

        try {
            await bot.answerCallbackQuery(query.id, { text: '🔄 Đang làm mới…' });
            const { total, priorityCount, lowStockProducts, totalValue } = await getStats();

            let text = `📊 *THỐNG KÊ KHO HÀNG*\n`;
            text += `━━━━━━━━━━━━━━━━━━\n\n`;
            text += `📦 Tổng sản phẩm: *${escMd(String(total))}*\n`;
            text += `⭐ Đang ưu tiên: *${escMd(String(priorityCount))}*\n`;
            text += `💰 Tổng giá trị kho: *${escMd(formatMoney(totalValue))}*\n`;

            if (lowStockProducts.length > 0) {
                text += `\n⚠️ *Sắp hết hàng \\(≤ 2 cái\\):*\n`;
                for (const p of lowStockProducts) {
                    const qty = p.quantity === 0 ? '🔴 Hết hàng' : `🟡 Còn ${p.quantity}`;
                    text += `• ${escMd(p.name)} — ${escMd(qty)}\n`;
                }
            } else {
                text += `\n✅ Không có SP nào sắp hết hàng\n`;
            }

            await bot.editMessageText(text, {
                chat_id: chatId,
                message_id: query.message.message_id,
                parse_mode: 'MarkdownV2',
                reply_markup: {
                    inline_keyboard: [[
                        { text: '🔄 Làm mới', callback_data: 'stats:refresh' },
                        { text: '📋 Xem sản phẩm', callback_data: 'cmd:list' },
                    ]],
                },
            });
        } catch (err) {
            await bot.answerCallbackQuery(query.id, { text: '❌ Lỗi.' });
        }
    });
}
