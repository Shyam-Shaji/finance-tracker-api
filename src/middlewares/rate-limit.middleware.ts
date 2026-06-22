import rateLimit from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";
import redisClient from "../config/redis";

/**
 * Factory function — must be called AFTER redisClient is connected.
 */
export const createAuthLimiter = () =>
    rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 5,
        message: "Too many requests",
        store: new RedisStore({
            sendCommand: (...args: string[]) => redisClient.sendCommand(args),
            prefix: "rl:auth:",
        }),
    });