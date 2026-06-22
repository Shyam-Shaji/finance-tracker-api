import { Request, Response } from "express";
import { TransactionService } from "../services/transaction.service";

const service = new TransactionService();

export class TransactionController {
    async create(req: Request, res: Response){
        const userId = (req as any).user.userId;
        const data = await service.createTransaction(req.body, userId);
        res.status(201).json({
            status: "success",
            data,
        });
    }

    async getAll(req: Request, res: Response){
        const userId = (req as any).user.userId;
        const data = await service.getTransactions(
            req.query,
            userId
        );
        res.status(200).json({
            status: "success",
            data,
        });
    }

    async update(req: Request, res: Response){
        const userId = (req as any).user.userId;
        const data = await service.updateTransaction(req.params.id as string, req.body, userId);
        res.status(200).json({
            status: "Success",
            data
        });
    }

    async delete(req: Request, res: Response){
        const userId = (req as any).user.userId;
        await service.deleteTransaction(req.params.id as string, userId);
        res.json({
            message: "Delete successfully",
        });
    }
}