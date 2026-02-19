import axios from 'axios';
import { requireAdmin } from '../middleware/auth.js';
import { getSession, setSession, updateSession, clearSession } from '../utils/state.js';
import { getCategories, createProduct, uploadImage, listProducts, countProducts } from '../api.js';
import { parsePrice, formatMoney, escMd } from '../utils/format.js';
import { sendProductCard } from '../utils/product.js';
import { sendLowStockWarning } from './edit.js';
import { config } from '../config.js';

const PAGE_SIZE = 3;

// ─── Keyboards ────────────────────────────────────────────────
const PHOTO_KEYBOARD = {
    inline_keyboard: [[
        { text: '✅ Xong — Nhập thông tin', callback_data: 'upload:done_photos' },
        { text: '❌ Hủy', callback_data: 'upload:cancel' },
    ]],
};

function buildCategoryKeyboard(categories) {
    const rows = [];
    for (let i = 0; i < categories.length; i += 2) {
        const row = [{ text: categories[i].name, callback_data: `cat:${categories[i]._id}:${categories[i].name}` }];
        if (categories[i + 1]) {
            row.push({ text: categories[i + 1].name, callback_data: `cat:${categories[i + 1]._id}:${categories[i + 1].name}` });
        }
        rows.push(row);
    }
    rows.push([{ text: '❌ Hủy', callback_data: 'upload:cancel' }]);
    return { inline_keyboard: rows };
}

// ─── Draft Review Helper ──────────────────────────────────────
function buildDraftReview(draft) {
    const discount = draft.original_price && draft.original_price > draft.price
        ? Math.round(((draft.original_price - draft.price) / draft.original_price) * 100) : 0;

    let text = `📋 *XEM TRƯỚC SẢN PHẨM*\n\n`;
    text += `📦 *${escMd(draft.name)}* ${draft.priority ? '⭐' : ''}\n`;
    text += `💰 *${escMd(formatMoney(draft.price))}*`;
    if (discount > 0) text += ` \\(\\-${discount}%\\)`;
    text += '\n';
    if (draft.original_price) text += `🏷️ Giá gốc: ~${escMd(formatMoney(draft.original_price))}~\n`;
    text += `📊 Số lượng: *${draft.quantity}*\n`;
    text += `🗂️ Danh mục: *${escMd(draft.categoryName || 'Chưa chọn')}*\n`;

    if (draft.description) text += `📝 Mô tả: ${escMd(draft.description)}\n`;
    if (draft.dimensions) text += `📏 Kích thước: ${escMd(draft.dimensions)}\n`;
    if (draft.color) text += `🎨 Màu sắc: ${escMd(draft.color)}\n`;
    if (draft.material) text += `🧱 Chất liệu: ${escMd(draft.material)}\n`;
    if (draft.origin) text += `🏭 Xuất xứ: ${escMd(draft.origin)}\n`;
    if (draft.defects && draft.defects.length > 0) text += `⚠️ Khuyết điểm: ${escMd(draft.defects.join(', '))}\n`;
    if (draft.notes) text += `🗒️ Ghi chú: ${escMd(draft.notes)}\n`;

    text += `\n🖼️ *${draft.photos.length} ảnh*`;

    const kb = [
        [
            { text: '📝 Mô tả', callback_data: 'draft:set:description' },
            { text: '🏷️ Giá gốc', callback_data: 'draft:set:original_price' },
        ],
        [
            { text: '📏 Kích thước', callback_data: 'draft:set:dimensions' },
            { text: '🎨 Màu sắc', callback_data: 'draft:set:color' },
        ],
        [
            { text: '🧱 Chất liệu', callback_data: 'draft:set:material' },
            { text: '🏭 Xuất xứ', callback_data: 'draft:set:origin' },
        ],
        [
            { text: '⚠️ Khuyết điểm', callback_data: 'draft:set:defects' },
            { text: '🗒️ Ghi chú', callback_data: 'draft:set:notes' },
        ],
        [
            { text: draft.priority ? '⭐ Bỏ ưu tiên' : '⭐ Ưu tiên', callback_data: 'draft:toggle:priority' },
        ],
        [
            { text: '✅ ĐĂNG BÁN NGAY', callback_data: 'draft:publish' },
            { text: '❌ Hủy', callback_data: 'upload:cancel' },
        ],
    ];

    return { text, reply_markup: { inline_keyboard: kb } };
}

// ─── Smart Parsing Helper ─────────────────────────────────────
function parseProductLine(text) {
    // Format: Name | Price | Quantity | OriginalPrice | Description
    const parts = text.split('|').map((s) => s.trim());
    const result = {};

    if (parts.length >= 1) result.name = parts[0];
    if (parts.length >= 2) {
        const p = parsePrice(parts[1]);
        if (p && p > 0) result.price = p;
    }
    if (parts.length >= 3) {
        const q = parseInt(parts[2], 10);
        if (!isNaN(q) && q > 0) result.quantity = q;
    }
    if (parts.length >= 4) {
        const op = parsePrice(parts[3]);
        if (op && op > 0) result.original_price = op;
    }
    if (parts.length >= 5) result.description = parts[4];

    return result;
}

// ─── Upload Logic ─────────────────────────────────────────────
async function uploadOnePhoto(bot, fileId) {
    const link = await bot.getFileLink(fileId);
    const res = await axios.get(link, { responseType: 'arraybuffer' });
    return uploadImage(Buffer.from(res.data));
}

function startUploadSession(chatId) {
    clearSession(chatId);
    setSession(chatId, {
        step: 'photos',
        draft: {
            photos: [],
            name: '',
            price: 0,
            quantity: 1,
            priority: false,
        },
        mediaGroupSeen: new Set(),
    });
}

async function sendPhotoPrompt(bot, chatId) {
    await bot.sendMessage(chatId,
        `📸 *Bước 1: Gửi ảnh sản phẩm* \\(tối đa 5 ảnh\\)\n\n` +
        `💡 *Mẹo:* Gửi ảnh kèm caption để tự điền tên\\!\n` +
        `Hoặc nhấn *✅ Xong* sau khi gửi ảnh\\.`,
        { parse_mode: 'MarkdownV2', reply_markup: PHOTO_KEYBOARD }
    );
}

// ─── MAIN UPLOAD HANDLER ──────────────────────────────────────
export function registerUploadHandler(bot) {

    // /upload or keyboard button → start
    bot.onText(/\/upload|📤 Upload sản phẩm/, async (msg) => {
        if (!await requireAdmin(bot, msg)) return;
        startUploadSession(msg.chat.id);
        await sendPhotoPrompt(bot, msg.chat.id);
    });

    // ─── Receive photos ───────────────────────────────────────
    bot.on('photo', async (msg) => {
        if (!await requireAdmin(bot, msg)) return;
        let session = getSession(msg.chat.id);

        // Auto-start upload if no active session
        if (!session || !session.step || session.step !== 'photos') {
            startUploadSession(msg.chat.id);
            session = getSession(msg.chat.id);
        }

        if (session.step !== 'photos') return;

        if (session.draft.photos.length >= 5) {
            await bot.sendMessage(msg.chat.id,
                '⚠️ Đã đủ 5 ảnh\\. Nhấn *✅ Xong* để tiếp tục\\.',
                { parse_mode: 'MarkdownV2', reply_markup: PHOTO_KEYBOARD }
            );
            return;
        }

        // Capture caption as smart input (Name | Price | ...)
        if (msg.caption) {
            const info = parseProductLine(msg.caption);
            if (info.name) session.draft.name = info.name;
            if (info.price) session.draft.price = info.price;
            if (info.quantity) session.draft.quantity = info.quantity;
            if (info.original_price) session.draft.original_price = info.original_price;
            if (info.description) session.draft.description = info.description;
        }

        const mediaGroupId = msg.media_group_id;
        const best = msg.photo[msg.photo.length - 1];

        if (mediaGroupId) {
            const seen = session.mediaGroupSeen || new Set();
            if (seen.has(best.file_id)) return;
            seen.add(best.file_id);
            updateSession(msg.chat.id, { mediaGroupSeen: seen });
        }

        try {
            const url = await uploadOnePhoto(bot, best.file_id);
            const s = getSession(msg.chat.id);
            if (!s || s.draft.photos.length >= 5) return;

            const newPhotos = [...s.draft.photos, url];
            s.draft.photos = newPhotos;
            // Persist draft updates (including caption parsing results)
            updateSession(msg.chat.id, { draft: s.draft });

            if (!mediaGroupId) {
                await bot.sendMessage(msg.chat.id,
                    `✅ Ảnh *${newPhotos.length}/5* đã upload`,
                    { parse_mode: 'MarkdownV2', reply_markup: PHOTO_KEYBOARD }
                );
            } else {
                clearTimeout(s._groupTimer);
                const timer = setTimeout(async () => {
                    const latest = getSession(msg.chat.id);
                    if (!latest || latest.step !== 'photos') return;
                    await bot.sendMessage(msg.chat.id,
                        `✅ *${latest.draft.photos.length}/5 ảnh* đã upload thành công\\!`,
                        { parse_mode: 'MarkdownV2', reply_markup: PHOTO_KEYBOARD }
                    );
                }, 1500);
                updateSession(msg.chat.id, { _groupTimer: timer });
            }
        } catch {
            await bot.sendMessage(msg.chat.id, '❌ Upload ảnh thất bại, thử lại.');
        }
    });

    // ─── Text input handler ────────────────────────────────────
    bot.on('message', async (msg) => {
        if (!msg.text || msg.text.startsWith('/')) return;
        if (!await requireAdmin(bot, msg)) return;

        const session = getSession(msg.chat.id);
        if (!session) return;

        // 1. Name Step (Smart Input)
        if (session.step === 'name') {
            const info = parseProductLine(msg.text);

            if (!info.name || info.name.length < 2) {
                await bot.sendMessage(msg.chat.id, '⚠️ Tên quá ngắn, nhập lại:');
                return;
            }

            session.draft.name = info.name;
            if (info.price) session.draft.price = info.price;
            if (info.quantity) session.draft.quantity = info.quantity;

            // Determine next step based on what's missing
            if (!session.draft.price) {
                updateSession(msg.chat.id, { draft: session.draft, step: 'price' });
                await bot.sendMessage(msg.chat.id, '✅ Đã lưu tên\\.\n\n💰 *Bước 3: Nhập Giá bán*\n_Ví dụ: 100k, 1\\.5tr, 200000_', { parse_mode: 'MarkdownV2' }); // Fixed escaping
            } else if (!session.draft.quantity && session.draft.quantity !== 0) { // Careful with 0
                updateSession(msg.chat.id, { draft: session.draft, step: 'quantity' });
                await bot.sendMessage(msg.chat.id, '✅ Đã lưu Tên & Giá\\.\n\n📊 *Bước 4: Nhập Số lượng*\n_Nhập số nguyên, mặc định là 1_', { parse_mode: 'MarkdownV2' });
            } else {
                // All done, go to category
                updateSession(msg.chat.id, { draft: session.draft, step: 'category' });
                await promptCategory(bot, msg.chat.id, session.draft.quantity);
            }
            return;
        }

        // 2. Price Step (can also parse price | qty)
        if (session.step === 'price') {
            const parts = msg.text.split('|');
            const price = parsePrice(parts[0]);
            if (!price || price <= 0) {
                await bot.sendMessage(msg.chat.id, '⚠️ Giá không hợp lệ\\. Thử lại \\(vd: 50k, 1tr\\):', { parse_mode: 'MarkdownV2' });
                return;
            }
            session.draft.price = price;

            // Check if qty provided in parts[1]
            if (parts[1]) {
                const q = parseInt(parts[1].trim(), 10);
                if (!isNaN(q) && q > 0) session.draft.quantity = q;
            }

            if (!session.draft.quantity) {
                updateSession(msg.chat.id, { draft: session.draft, step: 'quantity' });
                await bot.sendMessage(msg.chat.id, '✅ Đã lưu Giá\\.\n\n📊 *Bước 4: Nhập Số lượng*', { parse_mode: 'MarkdownV2' });
            } else {
                updateSession(msg.chat.id, { draft: session.draft, step: 'category' });
                await promptCategory(bot, msg.chat.id, session.draft.quantity);
            }
            return;
        }

        // 3. Quantity Step
        if (session.step === 'quantity') {
            const qty = parseInt(msg.text.trim(), 10);
            if (isNaN(qty) || qty <= 0) {
                await bot.sendMessage(msg.chat.id, '⚠️ Số lượng không hợp lệ\\. Vui lòng nhập lại:', { parse_mode: 'MarkdownV2' });
                return;
            }
            session.draft.quantity = qty;
            updateSession(msg.chat.id, { draft: session.draft, step: 'category' });
            await promptCategory(bot, msg.chat.id, qty);
            return;
        }

        // 4. Editing Draft Fields (unchanged mostly)
        if (session.step.startsWith('edit_')) {
            const field = session.step.replace('edit_', '');
            let value = msg.text.trim();

            if (field === 'original_price') {
                const price = parsePrice(value);
                if (!price || price <= 0) {
                    await bot.sendMessage(msg.chat.id, '⚠️ Giá không hợp lệ. Thử lại:');
                    return;
                }
                value = price;
            }

            if (field === 'defects') value = [value];

            session.draft[field] = value;
            session.step = 'review';
            updateSession(msg.chat.id, { draft: session.draft, step: 'review' });

            const review = buildDraftReview(session.draft);
            await bot.sendMessage(msg.chat.id, review.text, { parse_mode: 'MarkdownV2', reply_markup: review.reply_markup });
        }
    });
}

// ─── HELPER: Prompt Category ──────────────────────────────────
async function promptCategory(bot, chatId, qty) {
    try {
        const cats = await getCategories();
        await bot.sendMessage(chatId,
            `✅ Số lượng: *${qty}*\n\n🗂️ *Bước 5: Chọn Danh mục*`,
            { parse_mode: 'MarkdownV2', reply_markup: buildCategoryKeyboard(cats) }
        );
    } catch {
        await bot.sendMessage(chatId, '❌ Lỗi tải danh mục (API Error).');
    }
}

// ─── CALLBACK HANDLER ─────────────────────────────────────────
export function registerCallbackHandler(bot) {
    bot.on('callback_query', async (query) => {
        const chatId = query.message.chat.id;
        const data = query.data;

        if (!data.startsWith('upload:') && !data.startsWith('cat:') && !data.startsWith('draft:') && !data.startsWith('cmd:')) return;

        if (!config.adminIds.includes(chatId)) {
            await bot.answerCallbackQuery(query.id, { text: '⛔ Không có quyền.' });
            return;
        }

        // ── Cancel ────────────────────────────────────────────
        if (data === 'upload:cancel') {
            clearSession(chatId);
            await bot.sendMessage(chatId, '❌ Đã hủy.');
            await bot.answerCallbackQuery(query.id);
            try { await bot.deleteMessage(chatId, query.message.message_id); } catch { }
            return;
        }

        // ── Done photos → Check Smart Input or Ask Name ───────
        if (data === 'upload:done_photos') {
            const session = getSession(chatId);
            if (!session?.draft?.photos?.length) {
                await bot.answerCallbackQuery(query.id, { text: '⚠️ Hãy gửi ít nhất 1 ảnh!', show_alert: true });
                return;
            }
            if (session._groupTimer) clearTimeout(session._groupTimer);

            updateSession(chatId, { step: 'name', _groupTimer: null });
            await bot.answerCallbackQuery(query.id);

            // If smart caption already filled name, skip to price/qty check logic
            if (session.draft.name) {
                if (!session.draft.price) {
                    updateSession(chatId, { step: 'price' });
                    await bot.sendMessage(chatId,
                        `✅ Ảnh OK\nĐã nhận diện tên: *${escMd(session.draft.name)}*\n\n💰 *Bước 3: Nhập Giá bán*`,
                        { parse_mode: 'MarkdownV2' });
                    return;
                }
                // Name and Price existing, check qty
                if (!session.draft.quantity) {
                    updateSession(chatId, { step: 'quantity' });
                    await bot.sendMessage(chatId,
                        `✅ Tên: *${escMd(session.draft.name)}*\n💰 Giá: *${escMd(formatMoney(session.draft.price))}*\n\n📊 *Bước 4: Nhập Số lượng*`,
                        { parse_mode: 'MarkdownV2' });
                    return;
                }
                // All 3 exist -> Category
                updateSession(chatId, { step: 'category' });
                await promptCategory(bot, chatId, session.draft.quantity);
                return;
            }

            // Normal flow
            await bot.sendMessage(chatId,
                `✅ *${session.draft.photos.length} ảnh* đã nhận\\.\n\n📝 *Bước 2: Nhập Tên sản phẩm*\n💡 _Mẹo: Nhập luôn "Tên \\| Giá \\| SL" để xong ngay\\!_`,
                { parse_mode: 'MarkdownV2' }
            );
            return;
        }

        // ── Category selected → Show Review ───────────────────
        if (data.startsWith('cat:')) {
            const parts = data.split(':');
            const catId = parts[1];
            const catName = parts.slice(2).join(':');

            const session = getSession(chatId);
            if (!session || session.step !== 'category') return;

            session.draft.category = [catId];
            session.draft.categoryName = catName;
            session.step = 'review';
            updateSession(chatId, { draft: session.draft, step: 'review' });

            await bot.answerCallbackQuery(query.id);
            try { await bot.deleteMessage(chatId, query.message.message_id); } catch { }

            const review = buildDraftReview(session.draft);
            await bot.sendMessage(chatId, review.text, { parse_mode: 'MarkdownV2', reply_markup: review.reply_markup });
            return;
        }

        // ── Draft Field Editing ───────────────────────────────
        if (data.startsWith('draft:set:')) {
            const field = data.replace('draft:set:', '');
            const session = getSession(chatId);
            if (!session) return;

            session.step = `edit_${field}`;
            updateSession(chatId, { step: session.step });
            await bot.answerCallbackQuery(query.id);

            const prompts = {
                description: '📝 Nhập Mô tả sản phẩm:',
                original_price: '🏷️ Nhập Giá gốc (vd: 2tr):',
                dimensions: '📏 Nhập Kích thước (vd: 1m2 x 2m):',
                color: '🎨 Nhập Màu sắc:',
                material: '🧱 Nhập Chất liệu:',
                origin: '🏭 Nhập Xuất xứ:',
                defects: '⚠️ Nhập Khuyết điểm (nếu có):',
                notes: '🗒️ Nhập Ghi chú nội bộ:',
            };
            await bot.sendMessage(chatId, prompts[field] || `👉 Nhập giá trị cho ${field}:`);
            return;
        }

        // ── Toggle Priority ───────────────────────────────────
        if (data === 'draft:toggle:priority') {
            const session = getSession(chatId);
            if (!session) return;

            session.draft.priority = !session.draft.priority;
            updateSession(chatId, { draft: session.draft });

            const review = buildDraftReview(session.draft);
            await bot.editMessageText(review.text, {
                chat_id: chatId,
                message_id: query.message.message_id,
                parse_mode: 'MarkdownV2',
                reply_markup: review.reply_markup
            });
            await bot.answerCallbackQuery(query.id, { text: session.draft.priority ? '⭐ Đã ưu tiên' : '⚪ Đã bỏ ưu tiên' });
            return;
        }

        // ── Publish Draft ─────────────────────────────────────
        if (data === 'draft:publish') {
            const session = getSession(chatId);
            if (!session) return;

            await bot.answerCallbackQuery(query.id);
            await bot.editMessageReplyMarkup({ inline_keyboard: [] }, {
                chat_id: chatId, message_id: query.message.message_id,
            }).catch(() => { });

            const loadMsg = await bot.sendMessage(chatId, '⏳ Đang đăng sản phẩm…');

            try {
                const result = await createProduct({
                    ...session.draft,
                    media: session.draft.photos,
                });

                clearSession(chatId);

                const discount = session.draft.original_price && session.draft.original_price > session.draft.price
                    ? Math.round(((session.draft.original_price - session.draft.price) / session.draft.original_price) * 100) : 0;

                let text = `🎉 *ĐĂNG THÀNH CÔNG\\!*\n\n`;
                text += `📦 *${escMd(result.data.name)}*\n`;
                text += `🆔 \`${result.data._id}\`\n`;
                text += `💰 ${escMd(formatMoney(result.data.price))}`;
                if (discount > 0) text += ` \\(\\-${discount}%\\)`;
                text += `\n🗂️ ${escMd(session.draft.categoryName || '')}\n`;

                if (!config.appUrl.includes('localhost') && !config.appUrl.includes('127.0.0.1')) {
                    text += `\n🔗 [Xem trên web](${config.appUrl}/product/${result.data.slug})`;
                }

                await bot.editMessageText(text, {
                    chat_id: chatId,
                    message_id: loadMsg.message_id,
                    parse_mode: 'MarkdownV2',
                    reply_markup: {
                        inline_keyboard: [[
                            { text: '📤 Đăng tiếp', callback_data: 'cmd:upload' },
                            { text: '📋 Xem danh sách', callback_data: 'cmd:list' },
                        ]],
                    },
                });
                await sendLowStockWarning(bot, chatId, { name: session.draft.name, quantity: session.draft.quantity });
            } catch (err) {
                console.error('Create error:', err);
                await bot.editMessageText(`❌ Lỗi: ${escMd(err.message || 'Không xác định')}`,
                    { chat_id: chatId, message_id: loadMsg.message_id, parse_mode: 'MarkdownV2' });
            }
            return;
        }

        // ── Quick restart upload ───────────────────────────────
        if (data === 'cmd:upload') {
            startUploadSession(chatId);
            await sendPhotoPrompt(bot, chatId);
            return;
        }

        // ── Show list ──────────────────────────────────────────
        if (data === 'cmd:list') {
            // (Simplified - delegates to list handler essentially via logic, but here we just call standard list)
            try {
                const [products, total] = await Promise.all([
                    listProducts(PAGE_SIZE, 0),
                    countProducts(),
                ]);
                if (!products.length) {
                    await bot.sendMessage(chatId, '📭 *Chưa có sản phẩm nào\\.*', { parse_mode: 'MarkdownV2' });
                    return;
                }
                await bot.sendMessage(chatId, `📋 *${escMd(String(products.length))}/${escMd(String(total))} sản phẩm mới nhất:*`, { parse_mode: 'MarkdownV2' });
                for (const p of products) await sendProductCard(bot, chatId, p);
            } catch (err) {
                await bot.sendMessage(chatId, '❌ Lỗi tải danh sách.');
            }
            return;
        }
    });
}
