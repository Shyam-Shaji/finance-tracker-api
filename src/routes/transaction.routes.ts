import { Router } from "express";
import { protect } from "../middlewares/auth.middleware";
import { TransactionController } from "../controllers/transaction.controller";

const router = Router();
const transactionController = new TransactionController();

router.post('/', protect, transactionController.create.bind(transactionController));
router.put('/:id', protect, transactionController.update.bind(transactionController));
router.delete('/:id', protect, transactionController.delete.bind(transactionController));
router.get('/', protect, transactionController.getAll.bind(transactionController));

export default router;
