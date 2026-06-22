// src/middlewares/limiterInit.ts
import { createAuthLimiter } from "./rate-limit.middleware";
import type { Request, Response, NextFunction } from "express";

/**
 * Holders for the instantiated limiters. They are null until `initLimiters` is called.
 */
let authLimiter: ((req: Request, res: Response, next: NextFunction) => any) | null = null;

/** Initialize all rate limiters after Redis is connected. */
export const initLimiters = () => {
  // Instantiate the auth limiter once. This should be called during server startup
  // after the Redis client is successfully connected.
  authLimiter = createAuthLimiter();
};

/** Retrieve the auth limiter (must be initialized first). */
export const getAuthLimiter = () => {
  if (!authLimiter) {
    throw new Error("Auth limiter not initialized. Call initLimiters() after Redis connects.");
  }
  return authLimiter;
};
