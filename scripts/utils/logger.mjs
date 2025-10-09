/**
 * Logger utility for migration scripts
 * Công cụ logging chuyên nghiệp cho migration scripts
 */

const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    dim: '\x1b[2m',
    
    // Foreground colors
    black: '\x1b[30m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    magenta: '\x1b[35m',
    cyan: '\x1b[36m',
    white: '\x1b[37m',
    
    // Background colors
    bgRed: '\x1b[41m',
    bgGreen: '\x1b[42m',
    bgYellow: '\x1b[43m',
    bgBlue: '\x1b[44m',
};

/**
 * Log success message
 * @param {string} message 
 */
export function success(message) {
    console.log(`${colors.green}✅ ${message}${colors.reset}`);
}

/**
 * Log error message
 * @param {string} message 
 * @param {Error} [error] 
 */
export function error(message, error = null) {
    console.error(`${colors.red}❌ ${message}${colors.reset}`);
    if (error) {
        console.error(`${colors.red}   ${error.message}${colors.reset}`);
        if (error.stack) {
            console.error(`${colors.dim}${error.stack}${colors.reset}`);
        }
    }
}

/**
 * Log warning message
 * @param {string} message 
 */
export function warning(message) {
    console.warn(`${colors.yellow}⚠️  ${message}${colors.reset}`);
}

/**
 * Log info message
 * @param {string} message 
 */
export function info(message) {
    console.log(`${colors.blue}ℹ️  ${message}${colors.reset}`);
}

/**
 * Log header message
 * @param {string} message 
 */
export function header(message) {
    console.log(`\n${colors.bright}${colors.cyan}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}`);
    console.log(`${colors.bright}${colors.cyan}  ${message}${colors.reset}`);
    console.log(`${colors.bright}${colors.cyan}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}\n`);
}

/**
 * Log step message
 * @param {number} step 
 * @param {string} message 
 */
export function step(step, message) {
    console.log(`${colors.magenta}[Bước ${step}]${colors.reset} ${message}`);
}

/**
 * Log summary
 * @param {Object} stats 
 */
export function summary(stats) {
    console.log(`\n${colors.bright}${colors.cyan}━━━━ TỔNG KẾT ━━━━${colors.reset}`);
    Object.entries(stats).forEach(([key, value]) => {
        console.log(`  ${colors.bright}${key}:${colors.reset} ${value}`);
    });
    console.log(`${colors.bright}${colors.cyan}━━━━━━━━━━━━━━━━${colors.reset}\n`);
}
