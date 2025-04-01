// import TelegramBot from 'node-telegram-bot-api';
// import { loggerConfig } from './config';

// class TelegramLogger {
//   private bot: TelegramBot | null = null;
//   private isEnabled: boolean;
//   private chatId: string;
//   private notifyLevels: string[];

//   constructor() {
//     this.isEnabled = loggerConfig.telegram.enabled;
//     this.chatId = loggerConfig.telegram.chatId;
//     this.notifyLevels = loggerConfig.telegram.notifyLevels;

//     if (this.isEnabled && loggerConfig.telegram.token) {
//       try {
//         this.bot = new TelegramBot(loggerConfig.telegram.token, { polling: false });
//         console.log('Telegram bot initialized successfully');
//       } catch (error) {
//         console.error('Failed to initialize Telegram bot:', error);
//         this.isEnabled = false;
//       }
//     }
//   }

//   // Gửi thông báo đến Telegram
//   async sendMessage(level: string, message: string, metadata?: any): Promise<void> {
//     if (!this.isEnabled || !this.bot || !this.notifyLevels.includes(level)) {
//       return;
//     }

//     try {
//       const emoji = this.getLevelEmoji(level);
//       let formattedMessage = `${emoji} *${level.toUpperCase()}*\n\n${message}`;
      
//       if (metadata) {
//         const metadataStr = JSON.stringify(metadata, null, 2);
//         formattedMessage += `\n\n\`\`\`\n${metadataStr}\n\`\`\``;
//       }

//       await this.bot.sendMessage(this.chatId, formattedMessage, {
//         parse_mode: 'Markdown',
//       });
//     } catch (error) {
//       console.error('Failed to send Telegram notification:', error);
//     }
//   }

//   // Emoji tương ứng với các level log
//   private getLevelEmoji(level: string): string {
//     switch (level.toLowerCase()) {
//       case 'error': return '🚨';
//       case 'warn': return '⚠️';
//       case 'info': return 'ℹ️';
//       case 'debug': return '🔍';
//       default: return '📝';
//     }
//   }
// }

// export const telegramLogger = new TelegramLogger();
