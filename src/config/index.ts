/**
 * Node Module
 */
import * as dotenv from 'dotenv';

dotenv.config();

const config = {
    PORT: process.env.PORT || 8000,
    NODE_ENV: process.env.NODE_ENV || 'development',
    WHITELIST_ORIGINS: process.env.WHITELIST_ORIGINS?.split(',') || ['http://localhost:5173/', 'http://localhost:8000/'],
    DB_URL: process.env.DB_URL,
    JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET,
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
    JWT_RESET_SECRET: process.env.JWT_RESET_SECRET,
    ACCESS_TOKEN_EXPIRES: process.env.ACCESS_TOKEN_EXPIRES,
    REFRESH_TOKEN_EXPIRES: process.env.REFRESH_TOKEN_EXPIRES,
    REDIS_URL: process.env.REDIS_URL,
}

export default config;
