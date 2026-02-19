import { config } from '../config.js';

/**
 * Middleware: sends an unauthorized message and returns false if not admin.
 * @param {import('node-telegram-bot-api')} bot
 * @param {import('node-telegram-bot-api').Message} msg
 * @returns {Promise<boolean>}
 */
export async function requireAdmin(bot, msg) {
    if (!config.adminIds.includes(msg.chat.id)) {
        await bot.sendMessage(msg.chat.id, '⛔ Bạn không có quyền sử dụng bot này.');
        return false;
    }
    return true;
}
