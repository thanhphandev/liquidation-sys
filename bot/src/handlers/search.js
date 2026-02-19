import { requireAdmin } from '../middleware/auth.js';
import { searchProducts } from '../api.js';
import { escMd } from '../utils/format.js';
import { sendProductCard } from '../utils/product.js';
import { getSession, setSession, clearSession } from '../utils/state.js';

export function registerSearchHandler(bot) {
    // /search <query> — direct command
    bot.onText(/\/search (.+)/, async (msg, match) => {
        if (!await requireAdmin(bot, msg)) return;
        await doSearch(bot, msg.chat.id, match[1].trim());
    });

    // 🔍 Tìm kiếm button — prompt for query
    bot.onText(/🔍 Tìm kiếm/, async (msg) => {
        if (!await requireAdmin(bot, msg)) return;
        const session = getSession(msg.chat.id) || {};
        setSession(msg.chat.id, { ...session, searchMode: true });
        await bot.sendMessage(msg.chat.id,
            `🔍 *Nhập tên sản phẩm cần tìm:*\n\n_Ví dụ: tủ lạnh, ghế, samsung…_`,
            {
                parse_mode: 'MarkdownV2',
                reply_markup: { inline_keyboard: [[{ text: '❌ Hủy', callback_data: 'search:cancel' }]] },
            }
        );
    });

    // Text input when in searchMode
    bot.on('message', async (msg) => {
        if (!msg.text || msg.text.startsWith('/')) return;
        if (!await requireAdmin(bot, msg)) return;
        const session = getSession(msg.chat.id);
        if (!session?.searchMode) return;

        const { searchMode, ...rest } = session;
        Object.keys(rest).length > 0 ? setSession(msg.chat.id, rest) : clearSession(msg.chat.id);

        await doSearch(bot, msg.chat.id, msg.text.trim());
    });

    // Cancel search
    bot.on('callback_query', async (query) => {
        if (query.data !== 'search:cancel') return;
        const session = getSession(query.message.chat.id);
        if (session) {
            const { searchMode, ...rest } = session;
            Object.keys(rest).length > 0 ? setSession(query.message.chat.id, rest) : clearSession(query.message.chat.id);
        }
        await bot.answerCallbackQuery(query.id);
        await bot.editMessageText('❌ Đã hủy tìm kiếm.', {
            chat_id: query.message.chat.id,
            message_id: query.message.message_id,
        }).catch(() => { });
    });
}

async function doSearch(bot, chatId, query) {
    const loadMsg = await bot.sendMessage(chatId,
        `🔍 Đang tìm *${escMd(query)}*…`,
        { parse_mode: 'MarkdownV2' }
    );

    try {
        const results = await searchProducts(query, 5);
        await bot.deleteMessage(chatId, loadMsg.message_id).catch(() => { });

        if (!results.length) {
            await bot.sendMessage(chatId,
                `🔍 Không tìm thấy sản phẩm nào khớp với *${escMd(query)}*\\.`,
                { parse_mode: 'MarkdownV2' }
            );
            return;
        }

        await bot.sendMessage(chatId,
            `🔍 Tìm thấy *${escMd(String(results.length))}* SP cho _"${escMd(query)}"_:`,
            { parse_mode: 'MarkdownV2' }
        );
        for (const p of results) await sendProductCard(bot, chatId, p);
    } catch (err) {
        console.error('Search error:', err);
        await bot.editMessageText('❌ Lỗi tìm kiếm.', {
            chat_id: chatId, message_id: loadMsg.message_id,
        }).catch(() => bot.sendMessage(chatId, '❌ Lỗi tìm kiếm.'));
    }
}
