import { Transaction, ITransaction } from "../models/transaction.model";

export class TransactionRepository {
    async create(data: Partial<ITransaction>){
        return Transaction.create(data);
    }

    async findById(id: string){
        return Transaction.findById(id);
    }

    async update(id: string, data: Partial<ITransaction>){
        return Transaction.findByIdAndUpdate(id, data, {new: true});
    }

    async delete(id: string){
        return Transaction.findByIdAndDelete(id);
    }

    async findAll(filter: any, options: any) {
        const query = Transaction.find(filter);

        if(options.sort){
            query.sort(options.sort);
        }

        if(options.skip) query.skip(options.skip);
        if(options.limit) query.limit(options.limit);

        return query;
    }
};