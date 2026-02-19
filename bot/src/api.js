import axios from 'axios';
import { v2 as cloudinary } from 'cloudinary';
import { config } from './config.js';

// Configure Cloudinary
cloudinary.config({
    cloud_name: config.cloudinary.cloudName,
    api_key: config.cloudinary.apiKey,
    api_secret: config.cloudinary.apiSecret,
    secure: true,
});

const apiClient = axios.create({
    baseURL: `${config.appUrl}/api/bot`,
    headers: {
        'x-bot-api-key': config.apiKey,
        'Content-Type': 'application/json',
    },
});

// Helper to handle API errors
const handleApiError = (error, context) => {
    const msg = error?.response?.data?.message || error.message;
    console.error(`❌ API Error [${context}]:`, msg);
    throw new Error(msg || 'Lỗi kết nối API');
};

// ─── Categories ───────────────────────────────────────────────
export async function getCategories() {
    try {
        const response = await apiClient.get('/categories');
        return response.data.data;
    } catch (error) {
        handleApiError(error, 'getCategories');
    }
}

// ─── Products ─────────────────────────────────────────────────
export async function createProduct(data) {
    try {
        const response = await apiClient.post('/products', data);
        return {
            success: true,
            data: response.data.data
        };
    } catch (error) {
        handleApiError(error, 'createProduct');
    }
}

export async function listProducts(limit = 3, skip = 0) {
    try {
        // Calculate page from skip + limit
        // skip 0, limit 3 => page 1
        // skip 3, limit 3 => page 2
        const page = Math.floor(skip / limit) + 1;
        const response = await apiClient.get('/products', {
            params: { limit, page, sort: '-createdAt' }
        });
        return response.data.data;
    } catch (error) {
        handleApiError(error, 'listProducts');
    }
}

export async function countProducts() {
    try {
        const response = await apiClient.get('/stats');
        // The API returns data.total or data.products
        return response.data.data.products || 0;
    } catch (error) {
        handleApiError(error, 'countProducts');
    }
}

export async function searchProducts(query, limit = 5) {
    try {
        const response = await apiClient.get('/products', {
            params: { search: query, limit }
        });
        return response.data.data;
    } catch (error) {
        handleApiError(error, 'searchProducts');
    }
}

export async function getStats() {
    try {
        const response = await apiClient.get('/stats');
        return response.data.data; // { total, priorityCount, lowStockProducts, totalValue }
    } catch (error) {
        handleApiError(error, 'getStats');
    }
}

export async function getProductById(id) {
    try {
        const response = await apiClient.get(`/products/${id}`);
        return response.data.data;
    } catch (error) {
        handleApiError(error, 'getProductById');
    }
}

export async function togglePriority(id) {
    try {
        // First get product to know current priority
        const product = await getProductById(id);
        const newPriority = !product.priority;

        const response = await apiClient.put(`/products/${id}`, { priority: newPriority });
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
        const response = await apiClient.put(`/products/${id}`, fields);
        return { success: true, data: response.data.data };
    } catch (error) {
        handleApiError(error, 'updateProduct');
    }
}

// ─── Upload to Cloudinary ─────────────────────────────────────
export async function uploadImage(buffer, filename = 'image.jpg') {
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
                }
            )
            .end(buffer);
    });
}
