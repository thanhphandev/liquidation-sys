#!/usr/bin/env node
/**
 * Seeder: Collaborators (Cộng tác viên)
 * 
 * Tạo cộng tác viên mẫu cho hệ thống
 */

import { connectDatabase, closeDatabase } from '../utils/db-connection.mjs';
import { hashPassword } from '../utils/hash-password.mjs';
import * as logger from '../utils/logger.mjs';
import { ObjectId } from 'mongodb';

// Dữ liệu cộng tác viên mẫu
const SAMPLE_COLLABORATORS = [
    {
        name: 'Nguyễn Minh Tuấn',
        email: 'minhtuan@example.com',
        phone: '0901234567',
        referralCode: 'CTV-MINHTUAN',
        commissionRate: 5, // 5%
        bankInfo: {
            accountNumber: '1234567890',
            bankName: 'Vietcombank',
            accountHolder: 'NGUYEN MINH TUAN'
        }
    },
    {
        name: 'Trần Thu Hương',
        email: 'thuhuong@example.com',
        phone: '0912345678',
        referralCode: 'CTV-THUHUONG',
        commissionRate: 5,
        bankInfo: {
            accountNumber: '9876543210',
            bankName: 'Techcombank',
            accountHolder: 'TRAN THU HUONG'
        }
    },
    {
        name: 'Lê Văn Hải',
        email: 'vanhai@example.com',
        phone: '0923456789',
        referralCode: 'CTV-VANHAI',
        commissionRate: 5,
        bankInfo: {
            accountNumber: '5555666677',
            bankName: 'ACB',
            accountHolder: 'LE VAN HAI'
        }
    },
    {
        name: 'Phạm Thị Lan',
        email: 'thilan@example.com',
        phone: '0934567890',
        referralCode: 'CTV-THILAN',
        commissionRate: 7, // 7% - CTV cấp cao
        bankInfo: {
            accountNumber: '8888999900',
            bankName: 'VPBank',
            accountHolder: 'PHAM THI LAN'
        }
    },
    {
        name: 'Hoàng Đức Anh',
        email: 'ducanh@example.com',
        phone: '0945678901',
        referralCode: 'CTV-DUCANH',
        commissionRate: 5,
        bankInfo: {
            accountNumber: '1111222233',
            bankName: 'MBBank',
            accountHolder: 'HOANG DUC ANH'
        }
    }
];

const DEFAULT_PASSWORD = '123456'; // Mật khẩu mặc định cho tài khoản demo

/**
 * Seed collaborators
 */
export async function seedCollaborators(options = {}) {
    const { clearExisting = false, db = null } = options;
    
    let database = db;
    let shouldCloseConnection = false;
    
    try {
        if (!database) {
            const connection = await connectDatabase();
            database = connection.db;
            shouldCloseConnection = true;
        }
        
        const userCollection = database.collection('user');
        const collaboratorCollection = database.collection('collaborators');
        
        // Xóa dữ liệu cũ nếu được yêu cầu
        if (clearExisting) {
            logger.info('Đang xóa dữ liệu collaborators cũ...');
            const collabUsers = await userCollection.find({ role: 'collaborator' }).toArray();
            const collabUserIds = collabUsers.map(u => u._id);
            
            await collaboratorCollection.deleteMany({});
            await userCollection.deleteMany({ role: 'collaborator' });
        }
        
        // Kiểm tra xem đã có dữ liệu chưa
        const existingCount = await collaboratorCollection.countDocuments();
        if (existingCount > 0 && !clearExisting) {
            logger.warning(`Đã có ${existingCount} collaborators trong database`);
            return {
                success: true,
                inserted: 0,
                skipped: existingCount
            };
        }
        
        logger.info('Đang hash mật khẩu...');
        const hashedPassword = await hashPassword(DEFAULT_PASSWORD);
        
        let totalInserted = 0;
        
        // Tạo collaborators
        for (const collab of SAMPLE_COLLABORATORS) {
            // Tạo user account
            const userId = new ObjectId();
            const userDoc = {
                _id: userId,
                email: collab.email,
                password: hashedPassword,
                name: collab.name,
                phone: collab.phone,
                role: 'collaborator',
                banned: false,
                emailVerified: null,
                createdAt: new Date(),
                updatedAt: new Date()
            };
            
            await userCollection.insertOne(userDoc);
            
            // Tạo collaborator profile
            const collaboratorDoc = {
                _id: new ObjectId(),
                userId: userId,
                referralCode: collab.referralCode,
                commissionRate: collab.commissionRate,
                balance: 0,
                totalReferrals: 0,
                commissionHistory: [],
                withdrawalHistory: [],
                bankInfo: collab.bankInfo,
                createdAt: new Date(),
                updatedAt: new Date()
            };
            
            await collaboratorCollection.insertOne(collaboratorDoc);
            totalInserted++;
            
            logger.success(`✓ Tạo collaborator: ${collab.name} (${collab.referralCode}) - ${collab.commissionRate}%`);
        }
        
        logger.info(`\n📧 Thông tin đăng nhập demo:`);
        logger.info(`   Email bất kỳ ở trên`);
        logger.info(`   Mật khẩu: ${DEFAULT_PASSWORD}`);
        
        return {
            success: true,
            inserted: totalInserted,
            skipped: 0
        };
        
    } catch (error) {
        logger.error('Lỗi khi seed collaborators', error);
        throw error;
    } finally {
        if (shouldCloseConnection) {
            await closeDatabase();
        }
    }
}

// Chạy seeder nếu được gọi trực tiếp
if (import.meta.url === `file://${process.argv[1]}`) {
    logger.header('SEED COLLABORATORS (CỘNG TÁC VIÊN)');
    
    seedCollaborators({ clearExisting: process.argv.includes('--clear') })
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
