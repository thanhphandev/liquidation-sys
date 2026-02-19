import { config } from '../config.js';

/**
 * Returns true if the given chatId is in the admin list.
 */
export function isAdmin(chatId) {
    return config.adminIds.includes(chatId);
}

/**
 * Middleware: sends an unauthorized message and returns false if not admin.
 */
export async function requireAdmin(bot, msg) {
    if (!isAdmin(msg.chat.id)) {
        await bot.sendMessage(msg.chat.id, '⛔ Bạn không có quyền sử dụng bot này.');
        return false;
    }
    return true;
}
