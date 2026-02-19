import { requireAdmin } from '../middleware/auth.js';
import { getStats } from '../api.js';
import { escMd, formatMoney } from '../utils/format.js';

/**
 * Build the stats message text.
 * @param {{ total: number, priorityCount: number, lowStockProducts: Array, totalValue: number }} data
 * @returns {string}
 */
function buildStatsText({ total, priorityCount, lowStockProducts, totalValue }) {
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

    return text;
}

const STATS_KEYBOARD = {
    inline_keyboard: [[
        { text: '🔄 Làm mới', callback_data: 'stats:refresh' },
        { text: '📋 Xem sản phẩm', callback_data: 'cmd:list' },
    ]],
};

export function registerStatsHandler(bot) {
    bot.onText(/\/stats|📊 Thống kê/, async (msg) => {
        if (!await requireAdmin(bot, msg)) return;

        const loadMsg = await bot.sendMessage(msg.chat.id, '⏳ Đang tải thống kê…');

        try {
            const stats = await getStats();
            await bot.editMessageText(buildStatsText(stats), {
                chat_id: msg.chat.id,
                message_id: loadMsg.message_id,
                parse_mode: 'MarkdownV2',
                reply_markup: STATS_KEYBOARD,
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
            const stats = await getStats();

            await bot.editMessageText(buildStatsText(stats), {
                chat_id: chatId,
                message_id: query.message.message_id,
                parse_mode: 'MarkdownV2',
                reply_markup: STATS_KEYBOARD,
            });
        } catch {
            await bot.answerCallbackQuery(query.id, { text: '❌ Lỗi.' });
        }
    });
}
