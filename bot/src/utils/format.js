/**
 * Format a number as Vietnamese currency (VNĐ).
 * e.g. 150000 → "150.000 ₫"
 */
export function formatMoney(amount) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        maximumFractionDigits: 0,
    }).format(amount);
}

/**
 * Parse a price string like "150k", "1.5tr", "150000" → number
 */
export function parsePrice(input) {
    const str = input.trim().toLowerCase().replace(/\./g, '').replace(/,/g, '');
    if (str.endsWith('tr')) {
        return Math.round(parseFloat(str) * 1_000_000);
    }
    if (str.endsWith('k')) {
        return Math.round(parseFloat(str) * 1_000);
    }
    const num = parseFloat(str);
    return isNaN(num) ? null : Math.round(num);
}

/**
 * Escape special characters for Telegram MarkdownV2.
 */
export function escMd(text) {
    return String(text).replace(/[_*[\]()~`>#+\-=|{}.!\\]/g, '\\$&');
}

/**
 * Build a product summary string for Telegram (MarkdownV2).
 */
export function buildProductSummary(data, appUrl) {
    const discount = data.original_price && data.original_price > data.price
        ? Math.round(((data.original_price - data.price) / data.original_price) * 100)
        : 0;

    let text = `📦 *${escMd(data.name)}*\n\n`;
    text += `💰 Giá bán: *${escMd(formatMoney(data.price))}*\n`;
    if (data.original_price) {
        text += `🏷️ Giá gốc: ~${escMd(formatMoney(data.original_price))}~`;
        if (discount > 0) text += ` \\(\\-${discount}%\\)`;
        text += '\n';
    }
    text += `📊 Số lượng: *${escMd(String(data.quantity))}*\n`;
    text += `🗂️ Danh mục: *${escMd(data.categoryName)}*\n`;
    if (data.description) {
        text += `📝 Mô tả: ${escMd(data.description)}\n`;
    }
    if (appUrl && data.slug) {
        text += `\n🔗 [Xem sản phẩm](${appUrl}/product/${data.slug})`;
    }
    return text;
}
