import { requireAdmin } from '../middleware/auth.js';
import { listProducts, deleteProduct, togglePriority, getProductById, countProducts } from '../api.js';
import { escMd } from '../utils/format.js';
import { buildProductKeyboard, sendProductCard } from '../utils/product.js';
import { config } from '../config.js';

const PAGE_SIZE = 3;

// ─── Pagination button ────────────────────────────────────────
async function sendMoreButton(bot, chatId, offset, total) {
    const remaining = total - offset;
    if (remaining <= 0) return;
    await bot.sendMessage(chatId,
        `📄 Còn *${escMd(String(remaining))}* sản phẩm nữa\\.`,
        {
            parse_mode: 'MarkdownV2',
            reply_markup: { inline_keyboard: [[{ text: `📄 Xem thêm ${Math.min(PAGE_SIZE, remaining)} SP`, callback_data: `prod:more:${offset}` }]] },
        }
    );
}

// ─── REGISTER LIST HANDLER ────────────────────────────────────
export function registerListHandler(bot) {
    bot.onText(/\/list|📋 Sản phẩm mới/, async (msg) => {
        if (!await requireAdmin(bot, msg)) return;

        const loadMsg = await bot.sendMessage(msg.chat.id, '⏳ Đang tải danh sách…');

        try {
            const [products, total] = await Promise.all([
                listProducts(PAGE_SIZE, 0),
                countProducts(),
            ]);
            await bot.deleteMessage(msg.chat.id, loadMsg.message_id).catch(() => { });

            if (!products.length) {
                await bot.sendMessage(msg.chat.id,
                    '📭 *Chưa có sản phẩm nào\\.*\n\nNhấn *📤 Upload sản phẩm* để bắt đầu\\!',
                    { parse_mode: 'MarkdownV2' }
                );
                return;
            }

            await bot.sendMessage(msg.chat.id,
                `📋 *${escMd(String(products.length))}/${escMd(String(total))} sản phẩm mới nhất:*`,
                { parse_mode: 'MarkdownV2' }
            );
            for (const p of products) await sendProductCard(bot, msg.chat.id, p);
            await sendMoreButton(bot, msg.chat.id, PAGE_SIZE, total);
        } catch (err) {
            console.error('List error:', err);
            await bot.editMessageText('❌ Lỗi tải danh sách.', {
                chat_id: msg.chat.id,
                message_id: loadMsg.message_id,
            }).catch(() => bot.sendMessage(msg.chat.id, '❌ Lỗi tải danh sách.'));
        }
    });
}

// ─── REGISTER DELETE HANDLER (text command) ───────────────────
export function registerDeleteHandler(bot) {
    bot.onText(/\/delete (.+)/, async (msg, match) => {
        if (!await requireAdmin(bot, msg)) return;
        const id = match[1].trim();

        let productName = id;
        try { productName = (await getProductById(id)).name; } catch { }

        await bot.sendMessage(msg.chat.id,
            `⚠️ Xóa sản phẩm?\n\n📦 *${escMd(productName)}*\n🆔 \`${escMd(id)}\``,
            {
                parse_mode: 'MarkdownV2',
                reply_markup: {
                    inline_keyboard: [[
                        { text: '✅ Xóa', callback_data: `prod:del_confirm:${id}` },
                        { text: '❌ Hủy', callback_data: 'prod:del_cancel' },
                    ]]
                },
            }
        );
    });
}

// ─── REGISTER PRODUCT CALLBACK HANDLER ───────────────────────
export function registerProductCallbacks(bot) {
    bot.on('callback_query', async (query) => {
        const chatId = query.message.chat.id;
        const data = query.data;

        if (!data.startsWith('prod:')) return;
        if (data.startsWith('prod:edit')) return; // handled by edit.js

        if (!config.adminIds.includes(chatId)) {
            await bot.answerCallbackQuery(query.id, { text: '⛔ Không có quyền.' });
            return;
        }

        // ── Pagination ─────────────────────────────────────────
        if (data.startsWith('prod:more:')) {
            const offset = parseInt(data.replace('prod:more:', ''), 10);
            await bot.answerCallbackQuery(query.id, { text: '⏳ Đang tải…' });
            await bot.editMessageReplyMarkup({ inline_keyboard: [] }, {
                chat_id: chatId, message_id: query.message.message_id,
            }).catch(() => { });

            try {
                const [products, total] = await Promise.all([
                    listProducts(PAGE_SIZE, offset),
                    countProducts(),
                ]);
                for (const p of products) await sendProductCard(bot, chatId, p);
                await sendMoreButton(bot, chatId, offset + products.length, total);
            } catch {
                await bot.sendMessage(chatId, '❌ Lỗi tải thêm sản phẩm.');
            }
            return;
        }

        // ── Delete: confirm with product name ──────────────────
        if (data.startsWith('prod:del:') && !data.startsWith('prod:del_confirm:')) {
            const id = data.replace('prod:del:', '');
            await bot.answerCallbackQuery(query.id);

            let productName = id;
            try { productName = (await getProductById(id)).name; } catch { }

            await bot.sendMessage(chatId,
                `⚠️ Xác nhận xóa?\n\n📦 *${escMd(productName)}*\n🆔 \`${id}\``,
                {
                    parse_mode: 'MarkdownV2',
                    reply_markup: {
                        inline_keyboard: [[
                            { text: '✅ Xóa ngay', callback_data: `prod:del_confirm:${id}` },
                            { text: '❌ Hủy', callback_data: 'prod:del_cancel' },
                        ]]
                    },
                }
            );
            return;
        }

        // ── Delete: confirmed ──────────────────────────────────
        if (data.startsWith('prod:del_confirm:')) {
            const id = data.replace('prod:del_confirm:', '');
            try {
                await deleteProduct(id);
                await bot.answerCallbackQuery(query.id, { text: '✅ Đã xóa!' });
                await bot.editMessageText('✅ Sản phẩm đã được xóa.', {
                    chat_id: chatId, message_id: query.message.message_id,
                });
            } catch (err) {
                await bot.answerCallbackQuery(query.id, { text: '❌ Xóa thất bại.' });
                await bot.editMessageText(`❌ Lỗi: ${err.message}`, {
                    chat_id: chatId, message_id: query.message.message_id,
                });
            }
            return;
        }

        // ── Delete: cancel ─────────────────────────────────────
        if (data === 'prod:del_cancel') {
            await bot.answerCallbackQuery(query.id);
            await bot.editMessageText('❌ Đã hủy xóa.', {
                chat_id: chatId, message_id: query.message.message_id,
            });
            return;
        }

        // ── Toggle priority ────────────────────────────────────
        if (data.startsWith('prod:priority:')) {
            const id = data.replace('prod:priority:', '');
            try {
                const [result, product] = await Promise.all([togglePriority(id), getProductById(id)]);
                const label = result.priority ? '⭐ Đã bật ưu tiên!' : '✅ Đã bỏ ưu tiên.';
                await bot.answerCallbackQuery(query.id, { text: label });
                // Reflect new priority state in keyboard
                const updatedProduct = { ...product, priority: result.priority };
                await bot.editMessageReplyMarkup(buildProductKeyboard(updatedProduct), {
                    chat_id: chatId, message_id: query.message.message_id,
                }).catch(() => { });
            } catch (err) {
                await bot.answerCallbackQuery(query.id, { text: `❌ ${err.message}` });
            }
            return;
        }
    });
}
