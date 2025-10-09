#!/usr/bin/env node
/**
 * Migration: Tạo tài khoản Admin đầu tiên
 * 
 * Script này tạo tài khoản admin ban đầu cho hệ thống
 * Chỉ chạy một lần khi khởi tạo dự án mới
 * 
 * Sử dụng: node scripts/migrations/001-create-first-admin.mjs
 */

import { connectDatabase, closeDatabase, collectionExists } from '../utils/db-connection.mjs';
import { hashPassword, validatePassword } from '../utils/hash-password.mjs';
import * as logger from '../utils/logger.mjs';
import { ObjectId } from 'mongodb';
import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

/**
 * Hỏi câu hỏi và đợi input từ user
 */
function question(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate phone number (Vietnamese format)
 */
function isValidPhone(phone) {
    const phoneRegex = /^(\+84|0)(3|5|7|8|9)([0-9]{8})$/;
    return phoneRegex.test(phone);
}

/**
 * Tạo admin account
 */
async function createFirstAdmin() {
    logger.header('TẠO TÀI KHOẢN ADMIN ĐẦU TIÊN');
    
    let db;
    
    try {
        // Bước 1: Kết nối database
        logger.step(1, 'Đang kết nối tới database...');
        const connection = await connectDatabase();
        db = connection.db;
        
        // Bước 2: Kiểm tra xem đã có admin chưa
        logger.step(2, 'Kiểm tra tài khoản admin hiện có...');
        const userCollection = db.collection('user');
        
        const existingAdmin = await userCollection.findOne({ role: 'admin' });
        
        if (existingAdmin) {
            logger.warning('Hệ thống đã có tài khoản admin!');
            logger.info(`Email: ${existingAdmin.email}`);
            logger.info(`Tên: ${existingAdmin.name}`);
            
            const confirm = await question('\n❓ Bạn có muốn tạo thêm admin mới không? (y/n): ');
            if (confirm.toLowerCase() !== 'y') {
                logger.info('Hủy tạo admin mới');
                return;
            }
        }
        
        // Bước 3: Thu thập thông tin admin
        logger.step(3, 'Nhập thông tin tài khoản admin mới...\n');
        
        // Email
        let email;
        while (true) {
            email = await question('📧 Email: ');
            if (!email) {
                logger.error('Email không được để trống');
                continue;
            }
            if (!isValidEmail(email)) {
                logger.error('Email không hợp lệ');
                continue;
            }
            
            // Kiểm tra email đã tồn tại
            const existingEmail = await userCollection.findOne({ email });
            if (existingEmail) {
                logger.error('Email đã tồn tại trong hệ thống');
                continue;
            }
            
            break;
        }
        
        // Password
        let password;
        while (true) {
            password = await question('🔒 Mật khẩu (tối thiểu 6 ký tự): ');
            const validation = validatePassword(password);
            if (!validation.valid) {
                logger.error(validation.message);
                continue;
            }
            
            const confirmPassword = await question('🔒 Xác nhận mật khẩu: ');
            if (password !== confirmPassword) {
                logger.error('Mật khẩu xác nhận không khớp');
                continue;
            }
            
            break;
        }
        
        // Name
        let name;
        while (true) {
            name = await question('👤 Tên đầy đủ: ');
            if (!name || name.length < 3) {
                logger.error('Tên phải có ít nhất 3 ký tự');
                continue;
            }
            break;
        }
        
        // Phone (optional)
        let phone = null;
        while (true) {
            const phoneInput = await question('📱 Số điện thoại (tùy chọn, Enter để bỏ qua): ');
            if (!phoneInput) {
                break;
            }
            if (!isValidPhone(phoneInput)) {
                logger.error('Số điện thoại không hợp lệ (VD: 0912345678 hoặc +84912345678)');
                continue;
            }
            phone = phoneInput;
            break;
        }
        
        // Bước 4: Xác nhận thông tin
        logger.step(4, 'Xác nhận thông tin...\n');
        logger.info(`Email: ${email}`);
        logger.info(`Tên: ${name}`);
        logger.info(`SĐT: ${phone || 'Không có'}`);
        logger.info(`Vai trò: Admin`);
        
        const finalConfirm = await question('\n✔️  Xác nhận tạo tài khoản? (y/n): ');
        if (finalConfirm.toLowerCase() !== 'y') {
            logger.warning('Đã hủy tạo tài khoản');
            return;
        }
        
        // Bước 5: Hash password
        logger.step(5, 'Đang mã hóa mật khẩu...');
        const hashedPassword = await hashPassword(password);
        
        // Bước 6: Tạo admin document
        logger.step(6, 'Đang tạo tài khoản admin...');
        
        const adminDoc = {
            _id: new ObjectId(),
            email,
            password: hashedPassword,
            name,
            phone,
            role: 'admin',
            banned: false,
            emailVerified: null,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        
        const result = await userCollection.insertOne(adminDoc);
        
        if (result.insertedId) {
            logger.success('Tạo tài khoản admin thành công!');
            logger.summary({
                'ID': result.insertedId.toString(),
                'Email': email,
                'Tên': name,
                'Vai trò': 'admin'
            });
        } else {
            throw new Error('Không thể tạo tài khoản admin');
        }
        
    } catch (error) {
        logger.error('Lỗi khi tạo tài khoản admin', error);
        process.exit(1);
    } finally {
        rl.close();
        await closeDatabase();
    }
}

// Chạy migration
createFirstAdmin();
