import { requireAdmin } from '../middleware/auth.js';
import { getProductById, updateProduct } from '../api.js';
import { escMd, formatMoney, parsePrice } from '../utils/format.js';
import { buildProductKeyboard } from '../utils/product.js';
import { getSession, updateSession, clearSession } from '../utils/state.js';
import { config } from '../config.js';

// ─── Low-stock warning helper (reusable) ──────────────────────
export async function sendLowStockWarning(bot, chatId, product) {
    if (product.quantity <= 2) {
        const icon = product.quantity === 0 ? '🔴' : '🟡';
        const msg = product.quantity === 0
            ? `đã *HẾT HÀNG*`
            : `chỉ còn *${product.quantity} cái*`;
        await bot.sendMessage(chatId,
            `${icon} ⚠️ *CẢNH BÁO:* _${escMd(product.name)}_ ${msg}\\!\n\nHãy cập nhật số lượng hoặc ẩn sản phẩm\\.`,
            { parse_mode: 'MarkdownV2' }
        );
    }
}

export function registerEditHandler(bot) {
    bot.on('callback_query', async (query) => {
        const chatId = query.message.chat.id;
        const data = query.data;

        if (!data.startsWith('prod:edit')) return;

        if (!config.adminIds.includes(chatId)) {
            await bot.answerCallbackQuery(query.id, { text: '⛔ Không có quyền.' });
            return;
        }

        // ── Show field picker ──────────────────────────────────
        if (data.startsWith('prod:edit:') && !data.includes(':field:')) {
            const id = data.replace('prod:edit:', '');
            await bot.answerCallbackQuery(query.id);

            let product;
            try {
                product = await getProductById(id);
            } catch {
                await bot.answerCallbackQuery(query.id, { text: '❌ Không tìm thấy SP.' });
                return;
            }

            await bot.sendMessage(chatId,
                `✏️ *Sửa: ${escMd(product.name)}*\n\nChọn trường cần chỉnh sửa:`,
                {
                    parse_mode: 'MarkdownV2',
                    reply_markup: {
                        inline_keyboard: [
                            [
                                { text: `💰 Giá (${formatMoney(product.price)})`, callback_data: `prod:edit:field:${id}:price` },
                                { text: `📊 Số lượng (${product.quantity})`, callback_data: `prod:edit:field:${id}:quantity` },
                            ],
                            [
                                { text: '📝 Mô tả', callback_data: `prod:edit:field:${id}:description` },
                            ],
                            [
                                { text: '❌ Hủy', callback_data: 'prod:edit:cancel' },
                            ],
                        ],
                    },
                }
            );
            return;
        }

        // ── Field selected → prompt for new value ──────────────
        if (data.startsWith('prod:edit:field:')) {
            await bot.answerCallbackQuery(query.id);
            // format: prod:edit:field:<id>:<field>
            const parts = data.split(':');
            // parts: ['prod','edit','field','<id>','<field>']
            const id = parts[3];
            const field = parts[4];

            const fieldLabels = {
                price: '💰 Giá mới \\(vd: 500k, 1\\.5tr\\)',
                quantity: '📊 Số lượng mới \\(số nguyên\\)',
                description: '📝 Mô tả mới',
            };

            updateSession(chatId, { editMode: true, editId: id, editField: field });

            await bot.sendMessage(chatId,
                `✏️ Nhập *${fieldLabels[field] || escMd(field)}*:`,
                {
                    parse_mode: 'MarkdownV2',
                    reply_markup: {
                        inline_keyboard: [[
                            { text: '❌ Hủy', callback_data: 'prod:edit:cancel' },
                        ]],
                    },
                }
            );
            return;
        }

        // ── Cancel edit ────────────────────────────────────────
        if (data === 'prod:edit:cancel') {
            await bot.answerCallbackQuery(query.id);
            const session = getSession(chatId);
            if (session) {
                const { editMode, editId, editField, ...rest } = session;
                if (Object.keys(rest).length > 0) updateSession(chatId, { editMode: false, editId: null, editField: null });
                else clearSession(chatId);
            }
            await bot.editMessageText('❌ Đã hủy chỉnh sửa.', {
                chat_id: chatId,
                message_id: query.message.message_id,
            }).catch(() => { });
            return;
        }
    });

    // ── Text input for edit ────────────────────────────────────
    bot.on('message', async (msg) => {
        if (!msg.text || msg.text.startsWith('/')) return;
        if (!await requireAdmin(bot, msg)) return;
        const session = getSession(msg.chat.id);
        if (!session?.editMode) return;

        const { editId, editField } = session;
        // Clear edit mode
        const { editMode, editId: _id, editField: _f, ...rest } = session;
        if (Object.keys(rest).length > 0) updateSession(msg.chat.id, { editMode: false, editId: null, editField: null });
        else clearSession(msg.chat.id);

        let value;
        if (editField === 'price') {
            value = parsePrice(msg.text);
            if (!value || value <= 0) {
                await bot.sendMessage(msg.chat.id, '⚠️ Giá không hợp lệ\\. Thử lại\\.', { parse_mode: 'MarkdownV2' });
                return;
            }
        } else if (editField === 'quantity') {
            value = parseInt(msg.text.trim(), 10);
            if (isNaN(value) || value < 0) {
                await bot.sendMessage(msg.chat.id, '⚠️ Số lượng không hợp lệ\\. Thử lại\\.', { parse_mode: 'MarkdownV2' });
                return;
            }
        } else {
            value = msg.text.trim();
        }

        try {
            const result = await updateProduct(editId, { [editField]: value });
            const p = result.data;

            const fieldDisplay = {
                price: `💰 Giá: *${escMd(formatMoney(p.price))}*`,
                quantity: `📊 Số lượng: *${escMd(String(p.quantity))}*`,
                description: `📝 Mô tả: ${escMd(p.description || '(trống)')}`,
            };

            const buttons = [
                [{ text: '✏️ Sửa tiếp', callback_data: `prod:edit:${editId}` }]
            ];

            if (!config.appUrl.includes('localhost') && !config.appUrl.includes('127.0.0.1')) {
                buttons[0].push({ text: '🌐 Xem trên web', url: `${config.appUrl}/product/${p.slug}` });
            }

            await bot.sendMessage(msg.chat.id,
                `✅ *Đã cập nhật\\!*\n\n📦 ${escMd(p.name)}\n${fieldDisplay[editField] || ''}`,
                {
                    parse_mode: 'MarkdownV2',
                    reply_markup: {
                        inline_keyboard: buttons,
                    },
                }
            );

            // Low stock warning
            await sendLowStockWarning(bot, msg.chat.id, p);
        } catch (err) {
            await bot.sendMessage(msg.chat.id, `❌ Lỗi cập nhật: ${escMd(err.message)}`, { parse_mode: 'MarkdownV2' });
        }
    });
}
