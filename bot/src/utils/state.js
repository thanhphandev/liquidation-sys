/**
 * In-memory session state for each user's upload/edit wizard.
 * Keyed by chatId (number).
 *
 * Shape varies by active flow (upload, search, edit), but common fields:
 * - step: current wizard step
 * - draft: upload draft data
 * - editMode / editId / editField: inline edit state
 * - searchMode: search prompt state
 */

/** @type {Map<number, Record<string, any>>} */
const sessions = new Map();

/** Session TTL in milliseconds (30 minutes). */
const SESSION_TTL_MS = 30 * 60 * 1000;

/** @type {Map<number, ReturnType<typeof setTimeout>>} */
const ttlTimers = new Map();

function resetTtl(chatId) {
    const prev = ttlTimers.get(chatId);
    if (prev) clearTimeout(prev);

    ttlTimers.set(
        chatId,
        setTimeout(() => {
            sessions.delete(chatId);
            ttlTimers.delete(chatId);
        }, SESSION_TTL_MS),
    );
}

export function getSession(chatId) {
    return sessions.get(chatId) ?? null;
}

export function setSession(chatId, data) {
    sessions.set(chatId, data);
    resetTtl(chatId);
}

export function updateSession(chatId, patch) {
    const current = sessions.get(chatId) ?? {};
    sessions.set(chatId, { ...current, ...patch });
    resetTtl(chatId);
}

export function clearSession(chatId) {
    sessions.delete(chatId);
    const timer = ttlTimers.get(chatId);
    if (timer) {
        clearTimeout(timer);
        ttlTimers.delete(chatId);
    }
}
