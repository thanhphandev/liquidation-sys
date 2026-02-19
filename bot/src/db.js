import mongoose from 'mongoose';
import { config } from './config.js';

let isConnected = false;

export async function connectDb() {
    if (isConnected) return;
    await mongoose.connect(config.mongoUri, {
        dbName: 'liquidation',
    });
    isConnected = true;
    console.log('✅ MongoDB connected');
}
