#!/usr/bin/env node
/**
 * Seeder: Products (Sản phẩm)
 * 
 * Tạo sản phẩm mẫu cho hệ thống thanh lý
 */

import { connectDatabase, closeDatabase } from '../utils/db-connection.mjs';
import * as logger from '../utils/logger.mjs';
import { ObjectId } from 'mongodb';
import slugify from 'slugify';
import { nanoid } from 'nanoid';

// Dữ liệu sản phẩm mẫu
export const SAMPLE_PRODUCTS = [
  // =========================
  // NỘI THẤT
  // =========================
  {
    name: "Bàn làm việc gỗ công nghiệp",
    description:
      "Bàn làm việc gỗ MDF phủ melamine, kích thước 120x60cm, còn nguyên vẹn, ít trầy xước.",
    price: 450000,
    original_price: 1200000,
    quantity: 3,
    category_slug: "noi-that",
    subcategory: "Bàn ghế văn phòng",
    dimensions: "120cm x 60cm x 75cm",
    material: "Gỗ công nghiệp MDF",
    color: "Nâu vân gỗ",
    origin: "Việt Nam",
    defects: ["Vài vết trầy nhỏ ở mặt bàn", "Một chân bàn hơi lỏng"],
    media: [
      "https://res.cloudinary.com/pharmacydev/image/upload/v1/products/desk1.jpg",
    ],
  },
  {
    name: "Ghế xoay văn phòng lưng lưới",
    description:
      "Ghế xoay văn phòng lưng lưới thoáng khí, có tay vịn điều chỉnh, đã qua sử dụng nhưng còn tốt.",
    price: 350000,
    original_price: 900000,
    quantity: 5,
    category_slug: "noi-that",
    subcategory: "Ghế văn phòng",
    dimensions: "55cm x 55cm x 95-105cm",
    material: "Lưới polyester, khung thép",
    color: "Đen",
    origin: "Trung Quốc",
    defects: ["Lưới hơi bạc màu", "Tay vịn có vết trầy"],
    media: [
      "https://res.cloudinary.com/pharmacydev/image/upload/v1/products/chair1.jpg",
    ],
  },

  // =========================
  // ĐIỆN MÁY
  // =========================
  {
    name: "Tủ lạnh Panasonic 180L",
    description:
      "Tủ lạnh Panasonic inverter 180L tiết kiệm điện, còn chạy tốt sau 2 năm sử dụng.",
    price: 2500000,
    original_price: 6000000,
    quantity: 1,
    category_slug: "dien-may",
    subcategory: "Tủ lạnh",
    color: "Xám bạc",
    origin: "Thái Lan",
    defects: ["Vỏ ngoài có vết trầy", "Seal cửa hơi lỏng"],
    notes: "Bảo hành 3 tháng lỗi linh kiện",
    media: [
      "https://res.cloudinary.com/pharmacydev/image/upload/v1/products/fridge1.jpg",
    ],
  },
  {
    name: "Máy giặt LG 9kg",
    description:
      "Máy giặt LG cửa trước 9kg, nhiều chế độ giặt, thanh lý từ chung cư.",
    price: 3200000,
    original_price: 8500000,
    quantity: 1,
    category_slug: "dien-may",
    subcategory: "Máy giặt",
    color: "Trắng",
    origin: "Hàn Quốc",
    defects: ["Vỏ ngoài có vết xước", "Lồng giặt hơi ố vàng"],
    notes: "Bảo hành 3 tháng lỗi động cơ",
    media: [
      "https://res.cloudinary.com/pharmacydev/image/upload/v1/products/washer1.jpg",
    ],
  },

  // =========================
  // ĐỒ GIA DỤNG
  // =========================
  {
    name: "Bộ nồi chảo chống dính 5 món",
    description:
      "Bộ nồi chảo chống dính cao cấp 5 món gồm 2 nồi, 2 chảo và 1 xửng hấp.",
    price: 350000,
    original_price: 1200000,
    quantity: 4,
    category_slug: "do-gia-dung",
    subcategory: "Dụng cụ nhà bếp",
    material: "Nhôm phủ ceramic",
    color: "Đỏ",
    origin: "Hàn Quốc",
    defects: ["Lớp chống dính bong nhẹ một vài chỗ"],
    media: [
      "https://res.cloudinary.com/pharmacydev/image/upload/v1/products/cookware1.jpg",
    ],
  },

  // =========================
  // THIẾT BỊ VĂN PHÒNG
  // =========================
  {
    name: "Laptop Dell Latitude E7470",
    description:
      "Laptop Dell Latitude E7470 i5-6300U, RAM 8GB, SSD 256GB. Hàng thanh lý văn phòng.",
    price: 5500000,
    original_price: 15000000,
    quantity: 3,
    category_slug: "thiet-bi-van-phong",
    subcategory: "Máy tính xách tay",
    color: "Đen",
    origin: "Mỹ",
    defects: ["Vỏ có vết trầy nhỏ", "Pin chai khoảng 50%"],
    notes: "Kèm sạc, cài sẵn Windows 10",
    media: [
      "https://res.cloudinary.com/pharmacydev/image/upload/v1/products/laptop1.jpg",
    ],
  },
  {
    name: "Máy in HP LaserJet Pro M402n",
    description:
      "Máy in laser đen trắng tốc độ cao, phù hợp văn phòng nhỏ và hộ kinh doanh.",
    price: 2800000,
    original_price: 6500000,
    quantity: 2,
    category_slug: "thiet-bi-van-phong",
    subcategory: "Máy in - Photocopy",
    color: "Trắng xám",
    origin: "Trung Quốc",
    defects: ["Vỏ hơi bạc màu"],
    notes: "Kèm mực in đủ dùng",
    media: [
      "https://res.cloudinary.com/pharmacydev/image/upload/v1/products/printer1.jpg",
    ],
  },

  // =========================
  // THIẾT BỊ QUÁN CAFE - NHÀ HÀNG
  // =========================
  {
    name: "Máy pha cà phê espresso Delonghi",
    description:
      "Máy pha cà phê espresso Delonghi bán tự động, hoạt động ổn định, đã vệ sinh sạch.",
    price: 4500000,
    original_price: 12000000,
    quantity: 1,
    category_slug: "thiet-bi-quan-cafe-nha-hang",
    subcategory: "Máy pha cà phê",
    color: "Inox bạc",
    origin: "Ý",
    defects: ["Vỏ ngoài có vài vết xước nhỏ"],
    media: [
      "https://res.cloudinary.com/pharmacydev/image/upload/v1/products/coffee1.jpg",
    ],
  },

  // =========================
  // XE CỘ - PHƯƠNG TIỆN
  // =========================
  {
    name: "Xe đạp thể thao MTB",
    description:
      "Xe đạp thể thao khung nhôm, 21 tốc độ Shimano, bánh 27.5 inch. Còn mới 85%.",
    price: 1800000,
    original_price: 5500000,
    quantity: 2,
    category_slug: "xe-co-phuong-tien",
    subcategory: "Xe đạp",
    color: "Đen đỏ",
    origin: "Việt Nam",
    defects: ["Sơn tróc nhẹ ở khung"],
    media: [
      "https://res.cloudinary.com/pharmacydev/image/upload/v1/products/bike1.jpg",
    ],
  },

  // =========================
  // ĐỒ KHÁC
  // =========================
  {
    name: "Máy tập cơ bụng đa năng",
    description:
      "Máy tập cơ bụng gập bụng đa năng, có dây kéo tay, phù hợp dùng tại nhà.",
    price: 900000,
    original_price: 2500000,
    quantity: 1,
    category_slug: "do-khac",
    subcategory: "Dụng cụ thể thao",
    color: "Đen - cam",
    origin: "Trung Quốc",
    defects: ["Bọt mút tay cầm hơi mòn"],
    media: [
      "https://res.cloudinary.com/pharmacydev/image/upload/v1/products/abs1.jpg",
    ],
  },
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
 * Seed products
 */
export async function seedProducts(options = {}) {
    const { clearExisting = false, db = null } = options;
    
    let database = db;
    let shouldCloseConnection = false;
    
    try {
        if (!database) {
            const connection = await connectDatabase();
            database = connection.db;
            shouldCloseConnection = true;
        }
        
        const productCollection = database.collection('products');
        const categoryCollection = database.collection('categories');
        
        // Xóa dữ liệu cũ nếu được yêu cầu
        if (clearExisting) {
            logger.info('Đang xóa dữ liệu products cũ...');
            await productCollection.deleteMany({});
        }
        
        // Kiểm tra xem đã có dữ liệu chưa
        const existingCount = await productCollection.countDocuments();
        if (existingCount > 0 && !clearExisting) {
            logger.warning(`Đã có ${existingCount} products trong database`);
            return {
                success: true,
                inserted: 0,
                skipped: existingCount
            };
        }
        
        // Lấy tất cả categories để map
        const categories = await categoryCollection.find({}).toArray();
        const categoryMap = new Map();
        categories.forEach(cat => {
            categoryMap.set(cat.name, cat._id.toString());
        });
        
        let totalInserted = 0;
        
        // Tạo products
        for (const product of SAMPLE_PRODUCTS) {
            const categoryId = categoryMap.get(product.category);
            const subcategoryId = product.subcategory ? 
                categories.find(c => c.name === product.subcategory)?._id?.toString() : null;
            
            if (!categoryId) {
                logger.warning(`Không tìm thấy category: ${product.category}`);
                continue;
            }
            
            let slug = createSlug(product.name);
            
            // Kiểm tra slug trùng
            let existingSlug = await productCollection.findOne({ slug });
            while (existingSlug) {
                const suffix = nanoid(4);
                slug = `${createSlug(product.name)}-${suffix.toLowerCase()}`;
                existingSlug = await productCollection.findOne({ slug });
            }
            
            const productDoc = {
                _id: new ObjectId(),
                name: product.name,
                description: product.description,
                slug,
                price: product.price,
                original_price: product.original_price,
                quantity: product.quantity,
                media: product.media || [],
                category: [categoryId],
                subcategory: subcategoryId,
                priority: false,
                dimensions: product.dimensions || '',
                color: product.color || '',
                origin: product.origin || '',
                material: product.material || '',
                defects: product.defects || [],
                notes: product.notes || '',
                createdAt: new Date(),
                updatedAt: new Date()
            };
            
            await productCollection.insertOne(productDoc);
            totalInserted++;
            logger.success(`✓ Tạo product: ${product.name} (${product.price.toLocaleString('vi-VN')}đ)`);
        }
        
        return {
            success: true,
            inserted: totalInserted,
            skipped: 0
        };
        
    } catch (error) {
        logger.error('Lỗi khi seed products', error);
        throw error;
    } finally {
        if (shouldCloseConnection) {
            await closeDatabase();
        }
    }
}

// Chạy seeder nếu được gọi trực tiếp
if (import.meta.url === `file://${process.argv[1]}`) {
    logger.header('SEED PRODUCTS (SẢN PHẨM)');
    
    seedProducts({ clearExisting: process.argv.includes('--clear') })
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
