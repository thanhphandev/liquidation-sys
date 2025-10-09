#!/usr/bin/env node
/**
 * Seed Database - Tạo dữ liệu mẫu cho toàn bộ hệ thống
 * 
 * Script này chạy tất cả seeders theo thứ tự đúng
 * Sử dụng: node scripts/seed-database.mjs [--clear]
 */

import { connectDatabase, closeDatabase } from './utils/db-connection.mjs';
import * as logger from './utils/logger.mjs';
import { seedCategories } from './seeders/categories.seeder.mjs';
import { seedProducts } from './seeders/products.seeder.mjs';
import { seedCollaborators } from './seeders/collaborators.seeder.mjs';
import { seedOrders } from './seeders/orders.seeder.mjs';

async function seedDatabase() {
    logger.header('SEED DATABASE - TẠO DỮ LIỆU MẪU');
    
    const clearExisting = process.argv.includes('--clear');
    const orderCount = parseInt(process.argv.find(arg => arg.startsWith('--orders='))?.split('=')[1] || '50');
    
    if (clearExisting) {
        logger.warning('⚠️  CHẾ ĐỘ XÓA DỮ LIỆU CŨ ĐƯỢC BẬT!');
        logger.warning('Tất cả dữ liệu hiện tại sẽ bị xóa.\n');
    }
    
    const startTime = Date.now();
    let db;
    
    try {
        // Kết nối database
        logger.step(1, 'Kết nối tới MongoDB...');
        const connection = await connectDatabase();
        db = connection.db;
        
        // Thống kê
        const stats = {
            categories: 0,
            products: 0,
            collaborators: 0,
            orders: 0
        };
        
        // Seed Categories
        logger.step(2, 'Seed Categories (Danh mục sản phẩm)...');
        const categoryResult = await seedCategories({ clearExisting, db });
        stats.categories = categoryResult.inserted;
        
        // Seed Products
        logger.step(3, 'Seed Products (Sản phẩm)...');
        const productResult = await seedProducts({ clearExisting, db });
        stats.products = productResult.inserted;
        
        // Seed Collaborators
        logger.step(4, 'Seed Collaborators (Cộng tác viên)...');
        const collaboratorResult = await seedCollaborators({ clearExisting, db });
        stats.collaborators = collaboratorResult.inserted;
        
        // Seed Orders
        logger.step(5, 'Seed Orders (Đơn hàng)...');
        const orderResult = await seedOrders({ count: orderCount, clearExisting, db });
        stats.orders = orderResult.inserted;
        
        // Hoàn thành
        const duration = ((Date.now() - startTime) / 1000).toFixed(2);
        
        logger.success(`\n✨ HOÀN THÀNH SEED DATABASE! (${duration}s)\n`);
        
        logger.summary({
            'Categories': stats.categories,
            'Products': stats.products,
            'Collaborators': stats.collaborators,
            'Orders': stats.orders,
            'Thời gian': `${duration}s`
        });
        
        logger.info('\n📝 Bước tiếp theo:');
        logger.info('   1. Tạo tài khoản admin: npm run db:create-admin');
        logger.info('   2. Khởi động server: npm run dev');
        logger.info('   3. Đăng nhập với email admin hoặc collaborator demo\n');
        
    } catch (error) {
        logger.error('\n❌ LỖI KHI SEED DATABASE', error);
        process.exit(1);
    } finally {
        await closeDatabase();
    }
}

// Chạy seeder
seedDatabase();
