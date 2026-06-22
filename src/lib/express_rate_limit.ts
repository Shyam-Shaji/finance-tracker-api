import {rateLimit} from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";
import redisClient from "../config/redis";

/**
 * Factory function — must be called AFTER redisClient is connected.
 * Instantiating RedisStore before the client is open causes ClientClosedError.
 */
export const createGlobalLimiter = () =>
    rateLimit({
        windowMs: 60000,
        limit: 60,
        standardHeaders: "draft-8",
        legacyHeaders: false,
        message: {
            error: "You have sent too many requests in a given amount of time. Please try again later",
        },
        store: new RedisStore({
            sendCommand: (...args: string[]) => redisClient.sendCommand(args),
            prefix: "rl:global:",
        }),
    });