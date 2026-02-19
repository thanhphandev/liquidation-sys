import axios from 'axios';
import { v2 as cloudinary } from 'cloudinary';
import { config } from './config.js';

// ─── Cloudinary ───────────────────────────────────────────────
cloudinary.config({
    cloud_name: config.cloudinary.cloudName,
    api_key: config.cloudinary.apiKey,
    api_secret: config.cloudinary.apiSecret,
    secure: true,
});

// ─── API Client ───────────────────────────────────────────────
const apiClient = axios.create({
    baseURL: `${config.appUrl}/api/bot`,
    timeout: 15_000,
    headers: {
        'x-bot-api-key': config.apiKey,
        'Content-Type': 'application/json',
    },
});

/**
 * Extract a human-readable error message and rethrow.
 * @param {unknown} error
 * @param {string} context
 * @returns {never}
 */
function handleApiError(error, context) {
    const msg = error?.response?.data?.message || error.message;
    console.error(`❌ API Error [${context}]:`, msg);
    throw new Error(msg || 'Lỗi kết nối API');
}

// ─── Categories ───────────────────────────────────────────────

export async function getCategories() {
    try {
        const { data } = await apiClient.get('/categories');
        return data.data;
    } catch (error) {
        handleApiError(error, 'getCategories');
    }
}

// ─── Products ─────────────────────────────────────────────────

export async function createProduct(payload) {
    try {
        const { data } = await apiClient.post('/products', payload);
        return { success: true, data: data.data };
    } catch (error) {
        handleApiError(error, 'createProduct');
    }
}

export async function listProducts(limit = 3, skip = 0) {
    try {
        const page = Math.floor(skip / limit) + 1;
        const { data } = await apiClient.get('/products', {
            params: { limit, page, sort: '-createdAt' },
        });
        return data.data;
    } catch (error) {
        handleApiError(error, 'listProducts');
    }
}

export async function countProducts() {
    try {
        const { data } = await apiClient.get('/stats');
        return data.data.products ?? 0;
    } catch (error) {
        handleApiError(error, 'countProducts');
    }
}

export async function searchProducts(query, limit = 5) {
    try {
        const { data } = await apiClient.get('/products', {
            params: { search: query, limit },
        });
        return data.data;
    } catch (error) {
        handleApiError(error, 'searchProducts');
    }
}

export async function getStats() {
    try {
        const { data } = await apiClient.get('/stats');
        return data.data;
    } catch (error) {
        handleApiError(error, 'getStats');
    }
}

export async function getProductById(id) {
    try {
        const { data } = await apiClient.get(`/products/${id}`);
        return data.data;
    } catch (error) {
        handleApiError(error, 'getProductById');
    }
}

export async function togglePriority(id) {
    try {
        const product = await getProductById(id);
        const newPriority = !product.priority;
        await apiClient.put(`/products/${id}`, { priority: newPriority });
        return { success: true, priority: newPriority };
    } catch (error) {
        handleApiError(error, 'togglePriority');
    }
}

export async function deleteProduct(id) {
    try {
        await apiClient.delete(`/products/${id}`);
        return { success: true };
    } catch (error) {
        handleApiError(error, 'deleteProduct');
    }
}

export async function updateProduct(id, fields) {
    try {
        const { data } = await apiClient.put(`/products/${id}`, fields);
        return { success: true, data: data.data };
    } catch (error) {
        handleApiError(error, 'updateProduct');
    }
}

// ─── Image Upload (Cloudinary) ────────────────────────────────

/**
 * Upload an image buffer to Cloudinary.
 * @param {Buffer} buffer
 * @returns {Promise<string>} Cloudinary secure URL
 */
export function uploadImage(buffer) {
    return new Promise((resolve, reject) => {
        cloudinary.uploader
            .upload_stream(
                {
                    resource_type: 'image',
                    upload_preset: 'liquidation',
                    folder: 'bot-uploads',
                    transformation: [
                        { width: 1200, height: 1200, crop: 'limit' },
                        { quality: 'auto:good' },
                    ],
                },
                (error, result) => {
                    if (error) return reject(error);
                    resolve(result.secure_url);
                },
            )
            .end(buffer);
    });
}
