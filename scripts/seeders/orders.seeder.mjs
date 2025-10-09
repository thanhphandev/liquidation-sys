#!/usr/bin/env node
/**
 * Seeder: Orders (Đơn hàng)
 * 
 * Tạo đơn hàng mẫu cho hệ thống
 */

import { connectDatabase, closeDatabase } from '../utils/db-connection.mjs';
import * as logger from '../utils/logger.mjs';
import { ObjectId } from 'mongodb';

// Dữ liệu tỉnh thành
const PROVINCES = [
    {
        name: 'An Giang', districts: [
            'Thành phố Long Xuyên', 'Thành phố Châu Đốc', 'Huyện An Phú',
            'Huyện Phú Tân', 'Huyện Châu Phú', 'Huyện Tịnh Biên'
        ]
    },
    {
        name: 'Cần Thơ', districts: [
            'Quận Ninh Kiều', 'Quận Ô Môn', 'Quận Bình Thủy',
            'Quận Cái Răng', 'Quận Thốt Nốt'
        ]
    },
    {
        name: 'Kiên Giang', districts: [
            'Thành phố Rạch Giá', 'Thành phố Hà Tiên', 'Huyện Kiên Lương',
            'Huyện Hòn Đất', 'Huyện Tân Hiệp'
        ]
    },
    {
        name: 'Đồng Tháp', districts: [
            'Thành phố Cao Lãnh', 'Thành phố Sa Đéc', 'Huyện Tân Hồng',
            'Huyện Hồng Ngự', 'Huyện Tam Nông'
        ]
    }
];

const ORDER_STATUSES = ['pending', 'completed', 'cancelled'];

const CUSTOMER_NAMES = [
    'Nguyễn Văn An', 'Trần Thị Bình', 'Lê Hoàng Cường', 'Phạm Thu Dung',
    'Võ Minh Đức', 'Đặng Thanh Hà', 'Hoàng Văn Hùng', 'Bùi Thị Lan',
    'Đinh Quang Minh', 'Ngô Thu Nga', 'Mai Văn Phong', 'Lý Thị Quỳnh',
    'Phan Đức Thắng', 'Trương Thị Tuyết', 'Đỗ Văn Vũ'
];

/**
 * Random helper functions
 */
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function randomDate(start, end) {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function generatePhone() {
    const prefixes = ['090', '091', '093', '097', '098', '086', '088', '089'];
    const prefix = randomItem(prefixes);
    const numbers = Math.floor(Math.random() * 10000000).toString().padStart(7, '0');
    return prefix + numbers;
}

function generateEmail(name) {
    const normalized = name.toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/[^a-z]/g, '');
    const domains = ['gmail.com', 'yahoo.com', 'outlook.com'];
    return `${normalized}${randomInt(1, 999)}@${randomItem(domains)}`;
}

/**
 * Seed orders
 */
export async function seedOrders(options = {}) {
    const { count = 50, clearExisting = false, db = null } = options;
    
    let database = db;
    let shouldCloseConnection = false;
    
    try {
        if (!database) {
            const connection = await connectDatabase();
            database = connection.db;
            shouldCloseConnection = true;
        }
        
        const orderCollection = database.collection('orders');
        const productCollection = database.collection('products');
        const collaboratorCollection = database.collection('collaborators');
        
        // Xóa dữ liệu cũ nếu được yêu cầu
        if (clearExisting) {
            logger.info('Đang xóa dữ liệu orders cũ...');
            await orderCollection.deleteMany({});
        }
        
        // Kiểm tra xem đã có dữ liệu chưa
        const existingCount = await orderCollection.countDocuments();
        if (existingCount > 0 && !clearExisting) {
            logger.warning(`Đã có ${existingCount} orders trong database`);
            return {
                success: true,
                inserted: 0,
                skipped: existingCount
            };
        }
        
        // Lấy danh sách products
        const products = await productCollection.find({ quantity: { $gt: 0 } }).toArray();
        if (products.length === 0) {
            logger.warning('Không có products trong database. Hãy seed products trước.');
            return { success: false, inserted: 0, skipped: 0 };
        }
        
        // Lấy danh sách collaborators
        const collaborators = await collaboratorCollection.find({}).toArray();
        const referralCodes = collaborators.map(c => c.referralCode);
        
        let totalInserted = 0;
        const startDate = new Date(2024, 9, 1); // 1/10/2024
        const endDate = new Date(); // Hôm nay
        
        // Tạo orders
        for (let i = 0; i < count; i++) {
            const province = randomItem(PROVINCES);
            const district = randomItem(province.districts);
            const customerName = randomItem(CUSTOMER_NAMES);
            const status = randomItem(ORDER_STATUSES);
            
            // Random 1-3 sản phẩm trong đơn hàng
            const numItems = randomInt(1, 3);
            const orderItems = [];
            let totalPrice = 0;
            
            for (let j = 0; j < numItems; j++) {
                const product = randomItem(products);
                const quantity = randomInt(1, 3);
                const itemPrice = product.price * quantity;
                totalPrice += itemPrice;
                
                orderItems.push({
                    _id: product._id.toString(),
                    name: product.name,
                    slug: product.slug,
                    price: product.price,
                    quantity,
                    image: product.media && product.media.length > 0 ? product.media[0] : ''
                });
            }
            
            // 70% đơn hàng có referral code
            const hasReferral = Math.random() < 0.7 && referralCodes.length > 0;
            const referralCode = hasReferral ? randomItem(referralCodes) : null;
            
            const createdAt = randomDate(startDate, endDate);
            
            const orderDoc = {
                _id: new ObjectId(),
                orderId: `ORD${String(i + 1).padStart(6, '0')}`,
                name: customerName,
                phone: generatePhone(),
                email: Math.random() < 0.7 ? generateEmail(customerName) : null,
                province: province.name,
                district,
                address: `Số ${randomInt(1, 500)}, Đường ${randomInt(1, 50)}`,
                items: orderItems,
                totalPrice,
                status,
                referralCode,
                note: Math.random() < 0.3 ? 'Giao hàng giờ hành chính' : '',
                ipAddress: `${randomInt(1, 255)}.${randomInt(1, 255)}.${randomInt(1, 255)}.${randomInt(1, 255)}`,
                fingerprint: null,
                createdAt,
                updatedAt: createdAt
            };
            
            await orderCollection.insertOne(orderDoc);
            totalInserted++;
            
            if ((i + 1) % 10 === 0) {
                logger.info(`Đã tạo ${i + 1}/${count} orders...`);
            }
        }
        
        logger.success(`✓ Hoàn thành tạo ${totalInserted} orders`);
        
        return {
            success: true,
            inserted: totalInserted,
            skipped: 0
        };
        
    } catch (error) {
        logger.error('Lỗi khi seed orders', error);
        throw error;
    } finally {
        if (shouldCloseConnection) {
            await closeDatabase();
        }
    }
}

// Chạy seeder nếu được gọi trực tiếp
if (import.meta.url === `file://${process.argv[1]}`) {
    logger.header('SEED ORDERS (ĐơN HÀNG)');
    
    const countArg = process.argv.find(arg => arg.startsWith('--count='));
    const count = countArg ? parseInt(countArg.split('=')[1]) : 50;
    
    seedOrders({ 
        count, 
        clearExisting: process.argv.includes('--clear') 
    })
        .then(result => {
            logger.summary({
                'Đã tạo': result.inserted,
                'Bỏ qua': result.skipped
            });
            process.exit(0);
        })
        .catch(error => {
            logger.error('Seed thất bại', error);
            process.exit(1);
        });
}
