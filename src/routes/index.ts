/**
 * Node Module
 */
import { Router } from "express";
const router = Router();

/**
 * Routes
 */
import authRoutes from "../routes/auth.routes";
import transactionRoutes from "../routes/transaction.routes";

/**
 * Root route
 */
router.get('/',(req,res)=>{
    res.status(200).json({
        message: "Hello World, API is live",
        status: "ok",
        version: "1.0.0",
        timestamp: new Date().toISOString(),
        
    });
});

/**
 * Health Check Route
 * Deployed in Railway 
 */

router.get("/health",(req,res)=>{
    res.status(200).json({
        message: "API is live",
        status: "ok",
        version: "1.0.0",
        timestamp: new Date().toISOString(),
    });
});

router.use("/auth",authRoutes);
router.use("/transaction", transactionRoutes);

export default router;