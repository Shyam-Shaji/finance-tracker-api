import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";
import { createAuthLimiter } from "../middlewares/rate-limit.middleware";
import { protect } from "../middlewares/auth.middleware";
import type { Request, Response, NextFunction } from "express";

const router = Router();
const authController = new AuthController();

// Lazy-init: RedisStore is created on first request, after Redis is connected
let _authLimiter: ReturnType<typeof createAuthLimiter> | null = null;
const authRateLimit = (req: Request, res: Response, next: NextFunction) => {
    if (!_authLimiter) _authLimiter = createAuthLimiter();
    return _authLimiter(req, res, next);
};

router.post("/login",  authController.login);
router.post("/register",  authController.register);
router.post("/refresh", authController.refresh);
router.post("/logout", authController.logout);
router.get("/me", protect, authController.getMe);
router.patch("/me", protect, authController.updateMe);

export default router;