/**
 * In-memory session state for each user's upload wizard.
 * Keyed by chatId (number).
 *
 * State shape:
 * {
 *   step: 'photos' | 'name' | 'price' | 'original_price' | 'quantity' | 'category' | 'description' | 'confirm',
 *   photos: string[],       // Cloudinary URLs collected so far
 *   name: string,
 *   price: number,
 *   original_price: number | null,
 *   quantity: number,
 *   category: { _id: string, name: string },
 *   description: string | null,
 * }
 */
const sessions = new Map();

export function getSession(chatId) {
    return sessions.get(chatId) || null;
}

export function setSession(chatId, data) {
    sessions.set(chatId, data);
}

export function updateSession(chatId, patch) {
    const current = sessions.get(chatId) || {};
    sessions.set(chatId, { ...current, ...patch });
}

export function clearSession(chatId) {
    sessions.delete(chatId);
}

export function hasSession(chatId) {
    return sessions.has(chatId);
}
