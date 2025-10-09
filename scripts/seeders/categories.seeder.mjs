#!/usr/bin/env node
/**
 * Seeder: Categories (Danh mục sản phẩm)
 * 
 * Tạo các danh mục sản phẩm mẫu cho hệ thống thanh lý
 */

import { connectDatabase, closeDatabase } from '../utils/db-connection.mjs';
import * as logger from '../utils/logger.mjs';
import { ObjectId } from 'mongodb';
import slugify from 'slugify';

// Dữ liệu danh mục mẫu
const CATEGORIES = [
    {
        name: 'Nội thất',
        description: 'Bàn ghế, tủ kệ, giường ngủ và các loại nội thất gia đình',
        has_parent: false,
        subcategories: [
            { name: 'Bàn ghế văn phòng', description: 'Bàn làm việc, ghế xoay, bàn họp' },
            { name: 'Tủ kệ', description: 'Tủ quần áo, kệ sách, tủ giày dép' },
            { name: 'Giường ngủ', description: 'Giường đơn, giường đôi, nệm' },
            { name: 'Bàn ghế ăn', description: 'Bộ bàn ăn gia đình, ghế ăn' },
        ]
    },
    {
        name: 'Điện máy',
        description: 'Tủ lạnh, máy giặt, điều hòa và các thiết bị điện tử',
        has_parent: false,
        subcategories: [
            { name: 'Tủ lạnh', description: 'Tủ lạnh các loại' },
            { name: 'Máy giặt', description: 'Máy giặt cửa trước, cửa trên' },
            { name: 'Điều hòa', description: 'Máy lạnh 1 chiều, 2 chiều' },
            { name: 'Tivi', description: 'Smart TV, Android TV các kích cỡ' },
            { name: 'Quạt điện', description: 'Quạt trần, quạt đứng, quạt hơi nước' },
        ]
    },
    {
        name: 'Đồ gia dụng',
        description: 'Bát đĩa, nồi chảo, dụng cụ nhà bếp',
        has_parent: false,
        subcategories: [
            { name: 'Dụng cụ nhà bếp', description: 'Nồi, chảo, dao, thớt' },
            { name: 'Bát đĩa', description: 'Bộ bát đĩa, ly tách' },
            { name: 'Dụng cụ vệ sinh', description: 'Chổi, lau nhà, xô' },
        ]
    },
    {
        name: 'Thiết bị văn phòng',
        description: 'Máy tính, máy in, thiết bị văn phòng',
        has_parent: false,
        subcategories: [
            { name: 'Máy tính', description: 'PC, laptop, màn hình' },
            { name: 'Máy in - Photocopy', description: 'Máy in laser, phun, photocopy' },
            { name: 'Phụ kiện văn phòng', description: 'Bàn phím, chuột, tai nghe' },
        ]
    },
    {
        name: 'Thiết bị quán café - nhà hàng',
        description: 'Máy pha cà phê, bàn ghế quán, tủ trưng bày',
        has_parent: false,
        subcategories: [
            { name: 'Máy pha café', description: 'Máy pha espresso, máy xay' },
            { name: 'Bàn ghế quán', description: 'Bàn ghế gỗ, nhựa, sắt' },
            { name: 'Tủ trưng bày', description: 'Tủ mát, tủ kính' },
            { name: 'Dụng cụ pha chế', description: 'Ly, tách, dụng cụ bar' },
        ]
    },
    {
        name: 'Xe cộ - Phương tiện',
        description: 'Xe máy, xe đạp cũ thanh lý',
        has_parent: false,
        subcategories: [
            { name: 'Xe máy', description: 'Xe số, xe tay ga' },
            { name: 'Xe đạp', description: 'Xe đạp địa hình, đua, điện' },
        ]
    },
    {
        name: 'Đồ khác',
        description: 'Các mặt hàng thanh lý khác',
        has_parent: false,
        subcategories: []
    }
];

/**
 * Tạo slug từ tên
 */
function createSlug(name) {
    return slugify(name, {
        lower: true,
        locale: 'vi',
        strict: true
    });
}

/**
 * Seed categories
 */
export async function seedCategories(options = {}) {
    const { clearExisting = false, db = null } = options;
    
    let database = db;
    let shouldCloseConnection = false;
    
    try {
        if (!database) {
            const connection = await connectDatabase();
            database = connection.db;
            shouldCloseConnection = true;
        }
        
        const categoryCollection = database.collection('categories');
        
        // Xóa dữ liệu cũ nếu được yêu cầu
        if (clearExisting) {
            logger.info('Đang xóa dữ liệu categories cũ...');
            await categoryCollection.deleteMany({});
        }
        
        // Kiểm tra xem đã có dữ liệu chưa
        const existingCount = await categoryCollection.countDocuments();
        if (existingCount > 0 && !clearExisting) {
            logger.warning(`Đã có ${existingCount} categories trong database`);
            return {
                success: true,
                inserted: 0,
                skipped: existingCount
            };
        }
        
        let totalInserted = 0;
        
        // Tạo parent categories và subcategories
        for (const category of CATEGORIES) {
            const parentId = new ObjectId();
            const parentSlug = createSlug(category.name);
            
            // Tạo parent category
            const parentDoc = {
                _id: parentId,
                name: category.name,
                description: category.description || '',
                slug: parentSlug,
                has_parent: false,
                image_url: '',
                createdAt: new Date(),
                updatedAt: new Date()
            };
            
            await categoryCollection.insertOne(parentDoc);
            totalInserted++;
            logger.success(`✓ Tạo category: ${category.name}`);
            
            // Tạo subcategories
            for (const subcat of category.subcategories) {
                const subcatSlug = createSlug(subcat.name);
                
                const subcatDoc = {
                    _id: new ObjectId(),
                    name: subcat.name,
                    description: subcat.description || '',
                    slug: subcatSlug,
                    has_parent: true,
                    parent_id: parentId.toString(),
                    image_url: '',
                    createdAt: new Date(),
                    updatedAt: new Date()
                };
                
                await categoryCollection.insertOne(subcatDoc);
                totalInserted++;
                logger.info(`  ↳ Subcategory: ${subcat.name}`);
            }
        }
        
        return {
            success: true,
            inserted: totalInserted,
            skipped: 0
        };
        
    } catch (error) {
        logger.error('Lỗi khi seed categories', error);
        throw error;
    } finally {
        if (shouldCloseConnection) {
            await closeDatabase();
        }
    }
}

// Chạy seeder nếu được gọi trực tiếp
if (import.meta.url === `file://${process.argv[1]}`) {
    logger.header('SEED CATEGORIES (DANH MỤC SẢN PHẨM)');
    
    seedCategories({ clearExisting: process.argv.includes('--clear') })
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
