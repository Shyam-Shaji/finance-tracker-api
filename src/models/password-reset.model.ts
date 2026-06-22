import mongoose,{Schema} from "mongoose";

export interface IPasswordReset{
    userId: mongoose.Types.ObjectId;
    token: string;
    expiresAt: Date;
}

const passwordResetSchema = new Schema<IPasswordReset>({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    token: {
        type: String,
        required: true,
    },
    expiresAt: {
        type: Date,
        required: true,
    }
});

export const PasswordReset = mongoose.model(
    'PasswordReset',
    passwordResetSchema,
)