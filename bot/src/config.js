import 'dotenv/config';

const REQUIRED_ENV = [
    'TELEGRAM_BOT_TOKEN',
    'TELEGRAM_ADMIN_IDS',
    'NEXT_APP_URL',
    'BOT_API_KEY',
    'CLOUDINARY_CLOUD_NAME',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_API_SECRET',
];

const missing = REQUIRED_ENV.filter((key) => !process.env[key]);
if (missing.length > 0) {
    console.error(`❌ Missing required env vars: ${missing.join(', ')}`);
    process.exit(1);
}

export const config = Object.freeze({
    botToken: process.env.TELEGRAM_BOT_TOKEN,
    adminIds: process.env.TELEGRAM_ADMIN_IDS.split(',').map((id) => parseInt(id.trim(), 10)),
    appUrl: process.env.NEXT_APP_URL.replace(/\/$/, ''),
    apiKey: process.env.BOT_API_KEY,
    cloudinary: Object.freeze({
        cloudName: process.env.CLOUDINARY_CLOUD_NAME,
        apiKey: process.env.CLOUDINARY_API_KEY,
        apiSecret: process.env.CLOUDINARY_API_SECRET,
    }),
});
