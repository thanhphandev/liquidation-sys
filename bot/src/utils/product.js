/**
 * Shared product display utilities.
 * Single source of truth for card rendering — used by list, search, upload, edit.
 */
import { escMd, formatMoney } from './format.js';
import { config } from '../config.js';

// ─── Time ago ─────────────────────────────────────────────────
export function timeAgo(date) {
    if (!date) return '';
    const diff = Date.now() - new Date(date).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Vừa đăng';
    if (mins < 60) return `${mins} phút trước`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs} giờ trước`;
    return `${Math.floor(hrs / 24)} ngày trước`;
}

// ─── Caption ──────────────────────────────────────────────────
export function buildCaption(p) {
    const discount = p.original_price && p.original_price > p.price
        ? Math.round(((p.original_price - p.price) / p.original_price) * 100) : 0;

    let text = `📦 *${escMd(p.name)}*${p.priority ? ' ⭐' : ''}\n`;
    text += `🆔 \`${p._id}\`\n\n`;
    text += `💰 *${escMd(formatMoney(p.price))}*`;
    if (discount > 0) text += ` \\(\\-${discount}%\\)`;
    text += '\n';
    if (p.original_price) text += `🏷️ ~${escMd(formatMoney(p.original_price))}~\n`;
    text += `📊 Còn: *${escMd(String(p.quantity))}* cái\n`;
    text += `🕐 ${escMd(timeAgo(p.createdAt))}`;
    return text;
}

// ─── Keyboard ─────────────────────────────────────────────────
export function buildProductKeyboard(p) {
    return {
        inline_keyboard: [
            [
                { text: '🗑️ Xóa', callback_data: `prod:del:${p._id}` },
                { text: p.priority ? '⭐ Bỏ ưu tiên' : '⭐ Ưu tiên', callback_data: `prod:priority:${p._id}` },
                { text: '✏️ Sửa', callback_data: `prod:edit:${p._id}` },
            ],
            [{ text: '🌐 Xem trên web', url: `${config.appUrl}/product/${p.slug}` }],
        ],
    };
}

// ─── Send card (photo or text fallback) ───────────────────────
export async function sendProductCard(bot, chatId, product) {
    const caption = buildCaption(product);
    const keyboard = buildProductKeyboard(product);
    if (product.media?.[0]) {
        await bot.sendPhoto(chatId, product.media[0], { caption, parse_mode: 'MarkdownV2', reply_markup: keyboard });
    } else {
        await bot.sendMessage(chatId, caption, { parse_mode: 'MarkdownV2', reply_markup: keyboard });
    }
}
