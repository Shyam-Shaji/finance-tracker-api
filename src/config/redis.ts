import { createClient } from "redis";
import config from "./index";

const redisClient = createClient({
    url: config.REDIS_URL,
});

redisClient.on("error", (err) => console.log("Redis Client Error", err));

export const connectRedis = async () => {
    try {
        await redisClient.connect();
        console.log("Redis connected successfully");
    } catch (err) {
        console.error("Redis connection failed", err);
    }
};

export const disconnectRedis = async () => {
    try {
        await redisClient.disconnect();
        console.log("Redis disconnected successfully");
    } catch (err) {
        console.error("Redis disconnection failed", err);
    }
};

export default redisClient;
