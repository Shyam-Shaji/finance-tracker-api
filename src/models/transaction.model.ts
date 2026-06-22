import mongoose, {Schema, Document} from "mongoose";

export interface ITransaction extends Document {
    userId: mongoose.Types.ObjectId;
    date: Date;
    description: string;
    category: string;
    amount: number;
    type: 'income' | 'expense';
}

const TransactionSchema = new Schema<ITransaction>(
    {
        userId:{
            type: Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        date:{
            type: Date,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        category: {
            type: String,
            required: true,
        },
        amount: {
            type: Number,
            required: true,
        },
        type: {
            type: String,
            enum: ["income", "expense"],
            required: true,
        }
    },
    {
        timestamps: true,
    }
);

export const Transaction = mongoose.model<ITransaction>(
    'Transaction',
     TransactionSchema
);