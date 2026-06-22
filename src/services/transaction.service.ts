import { TransactionRepository } from "../repositories/transaction.repository";
import { buildQuery, buildOptions } from "../utils/apiFeatures";

export class TransactionService {
    private repo = new TransactionRepository();

    async createTransaction(data: any, userId: string){
        return this.repo.create({
            ...data,
            userId,
        });
    }

    async getTransactions(query: any, userId: string){
        const filter = buildQuery(query);
        filter.userId = userId;

        const options = buildOptions(query);

        return this.repo.findAll(filter, options);
    }

    async updateTransaction(id: string, data: any, userId: string){
        const tx = await this.repo.findById(id);

        if(!tx) throw new Error("Transaction not found");

        if(tx.userId.toString() !== userId){
            throw new Error("Unauthorized");
        }

        return this.repo.update(id, data);
    }

    async deleteTransaction(id: string, userId: string){
        const tx = await this.repo.findById(id);
        if(!tx) throw new Error("Transaction not found");

        if(tx.userId.toString() !== userId){
            throw new Error("Unauthorized");
        }
        return this.repo.delete(id);
    }
};