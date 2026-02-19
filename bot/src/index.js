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

// ─── Bot Instance ─────────────────────────────────────────────
const bot = new TelegramBot(config.botToken, { polling: true });

bot.on('polling_error', (err) => console.error('❌ Polling error:', err.message));
bot.on('error', (err) => console.error('❌ Bot error:', err.message));

// ─── Global Commands ──────────────────────────────────────────
bot.onText(/\/cancel/, async (msg) => {
    clearSession(msg.chat.id);
    await bot.sendMessage(msg.chat.id, '❌ Đã hủy.');
});

// ─── Register Handlers ───────────────────────────────────────
registerStartHandler(bot);
registerHelpHandler(bot);
registerStatsHandler(bot);
registerSearchHandler(bot);
registerUploadHandler(bot);
registerCallbackHandler(bot);
registerEditHandler(bot);
registerProductCallbacks(bot);
registerDeleteHandler(bot);
registerListHandler(bot);

// ─── Graceful Shutdown ────────────────────────────────────────
function shutdown(signal) {
    console.log(`\n🛑 ${signal} received — shutting down…`);
    bot.stopPolling();
    process.exit(0);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

// ─── Ready ────────────────────────────────────────────────────
console.log('🤖 Telegram Bot started');
console.log(`📡 API: ${config.appUrl}`);
console.log(`👥 Admins: ${config.adminIds.join(', ')}`);
console.log('✅ Bot đã sẵn sàng!');
