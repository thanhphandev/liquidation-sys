import TelegramBot from 'node-telegram-bot-api';
import { config } from './config.js';
import { registerStartHandler } from './handlers/start.js';
import { registerHelpHandler } from './handlers/help.js';
import { registerUploadHandler, registerCallbackHandler } from './handlers/upload.js';
import { registerDeleteHandler, registerListHandler, registerProductCallbacks } from './handlers/list.js';
import { registerStatsHandler } from './handlers/stats.js';
import { registerSearchHandler } from './handlers/search.js';
import { registerEditHandler } from './handlers/edit.js';
import { clearSession } from './utils/state.js';

console.log('🤖 Khởi động Telegram Bot...');
console.log(`📡 App URL: ${config.appUrl}`);
console.log(`👥 Admin IDs: ${config.adminIds.join(', ')}`);

const bot = new TelegramBot(config.botToken, { polling: true });

bot.on('polling_error', (err) => console.error('❌ Polling error:', err.message));
bot.on('error', (err) => console.error('❌ Bot error:', err.message));

// /cancel — global reset
bot.onText(/\/cancel/, async (msg) => {
    clearSession(msg.chat.id);
    await bot.sendMessage(msg.chat.id, '❌ Đã hủy.');
});

registerStartHandler(bot);
registerHelpHandler(bot);
registerStatsHandler(bot);       // /stats + 📊 Thống kê
registerSearchHandler(bot);      // /search + 🔍 Tìm kiếm
registerUploadHandler(bot);
registerCallbackHandler(bot);    // handles upload:/cat:/cmd: callbacks
registerEditHandler(bot);        // handles prod:edit callbacks
registerProductCallbacks(bot);   // handles prod: callbacks (delete, priority, more)
registerDeleteHandler(bot);      // handles /delete <id> text command
registerListHandler(bot);        // handles /list and 📋 Sản phẩm mới

console.log('✅ Bot đã sẵn sàng! Gửi /start trên Telegram để bắt đầu.');
