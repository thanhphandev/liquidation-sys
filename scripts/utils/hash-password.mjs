import { hash } from '@node-rs/argon2';

/**
 * Hash mật khẩu sử dụng Argon2
 * Sử dụng cùng config với auth.action.ts
 * @param {string} password - Mật khẩu cần hash
 * @returns {Promise<string>} - Mật khẩu đã hash
 */
export async function hashPassword(password) {
    return await hash(password, {
        memoryCost: 65536,
        timeCost: 3,
        outputLen: 32,
        parallelism: 1,
    });
}

/**
 * Validate password strength
 * @param {string} password 
 * @returns {{valid: boolean, message: string}}
 */
export function validatePassword(password) {
    if (!password || password.length < 6) {
        return {
            valid: false,
            message: 'Mật khẩu phải có ít nhất 6 ký tự'
        };
    }
    
    return { valid: true, message: 'OK' };
}
