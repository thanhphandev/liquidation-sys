import { MongoClient } from 'mongodb';
import 'dotenv/config';

/**
 * Database connection manager
 * Quản lý kết nối MongoDB cho scripts migration và seeding
 */

let client = null;
let db = null;

/**
 * Kết nối tới MongoDB
 * @returns {Promise<{client: MongoClient, db: Db}>}
 */
export async function connectDatabase() {
    if (client && db) {
        return { client, db };
    }

    const uri = process.env.MONGO_URI;
    
    if (!uri) {
        throw new Error('❌ MONGO_URI không được định nghĩa trong biến môi trường');
    }

    try {
        client = new MongoClient(uri);
        await client.connect();
        db = client.db();
        
        console.log('✅ Kết nối MongoDB thành công');
        return { client, db };
    } catch (error) {
        console.error('❌ Lỗi kết nối MongoDB:', error.message);
        throw error;
    }
}

/**
 * Đóng kết nối MongoDB
 */
export async function closeDatabase() {
    if (client) {
        await client.close();
        client = null;
        db = null;
        console.log('✅ Đã đóng kết nối MongoDB');
    }
}

/**
 * Lấy database instance
 * @returns {Db}
 */
export function getDatabase() {
    if (!db) {
        throw new Error('❌ Database chưa được kết nối. Hãy gọi connectDatabase() trước.');
    }
    return db;
}

/**
 * Kiểm tra collection có tồn tại không
 * @param {string} collectionName 
 * @returns {Promise<boolean>}
 */
export async function collectionExists(collectionName) {
    const database = getDatabase();
    const collections = await database.listCollections({ name: collectionName }).toArray();
    return collections.length > 0;
}

/**
 * Đếm số documents trong collection
 * @param {string} collectionName 
 * @returns {Promise<number>}
 */
export async function countDocuments(collectionName) {
    const database = getDatabase();
    return await database.collection(collectionName).countDocuments();
}
